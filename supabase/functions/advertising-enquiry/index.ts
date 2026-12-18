import { createClient } from "npm:@supabase/supabase-js@2";

const allowedOrigins = new Set([
  "https://himalkoirala.com.np",
  "https://www.himalkoirala.com.np",
]);

function isValidEmail(value: string) {
  if (value.length < 6 || value.length > 160 || /\s/.test(value)) return false;
  const at = value.lastIndexOf("@");
  if (at < 1 || at > 64 || value.indexOf("@") !== at) return false;
  const local = value.slice(0, at);
  const domain = value.slice(at + 1);
  if (local.startsWith(".") || local.endsWith(".") || local.includes("..") ||
      !/^[A-Z0-9.!#$%&'*+/=?^_\x60{|}~-]+$/i.test(local) || domain.length > 253) return false;
  const labels = domain.split(".");
  return labels.length >= 2 && labels[labels.length - 1].length >= 2 &&
    labels.every((label) => label.length <= 63 &&
      /^[A-Z0-9](?:[A-Z0-9-]*[A-Z0-9])?$/i.test(label));
}

function response(body: unknown, status: number, origin: string | null) {
  const headers = new Headers({
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "Vary": "Origin",
  });
  if (origin && allowedOrigins.has(origin)) {
    headers.set("Access-Control-Allow-Origin", origin);
    headers.set("Access-Control-Allow-Methods", "POST, OPTIONS, GET");
    headers.set("Access-Control-Allow-Headers", "apikey, content-type, x-client-info, authorization");
  }
  return new Response(JSON.stringify(body), { status, headers });
}

async function sha256(value: string) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

async function sendEmail(apiKey: string, recipient: string, item: {
  id: string; name: string; country: string; phone: string | null; email: string; created_at: string;
}) {
  const html = `
    <h2>New advertising enquiry — Himal Arcade</h2>
    <table cellpadding="8" cellspacing="0" border="1" style="border-collapse:collapse">
      <tr><th align="left">Name</th><td>${escapeHtml(item.name)}</td></tr>
      <tr><th align="left">Country</th><td>${escapeHtml(item.country)}</td></tr>
      <tr><th align="left">Mobile</th><td>${escapeHtml(item.phone || "Not provided")}</td></tr>
      <tr><th align="left">Email</th><td>${escapeHtml(item.email)}</td></tr>
      <tr><th align="left">Received</th><td>${escapeHtml(item.created_at)}</td></tr>
      <tr><th align="left">Reference</th><td>${escapeHtml(item.id)}</td></tr>
    </table>`;
  const result = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      "Authorization": "Bearer " + apiKey,
      "Content-Type": "application/json",
      "Idempotency-Key": "himal-arcade-ad-" + item.id,
    },
    body: JSON.stringify({
      from: "Himal Arcade <onboarding@resend.dev>",
      to: [recipient],
      subject: "New advertising enquiry — Himal Arcade",
      html,
      reply_to: item.email,
    }),
    signal: AbortSignal.timeout(10000),
  });
  const data = await result.json().catch(() => ({}));
  if (!result.ok || !data.id) {
    throw new Error(String(data.message || data.error || ("Resend HTTP " + result.status)).slice(0, 240));
  }
  return String(data.id);
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[ch] || ch));
}

Deno.serve(async (req: Request) => {
  const origin = req.headers.get("origin");
  if (req.method === "OPTIONS") {
    if (!origin || !allowedOrigins.has(origin)) return new Response(null, { status: 403 });
    return response({ ok: true }, 200, origin);
  }
  if (req.method === "GET") return response({ ok: true, service: "advertising-enquiry" }, 200, origin);
  if (req.method !== "POST") return response({ ok: false, message: "Method not allowed." }, 405, origin);
  if (!origin || !allowedOrigins.has(origin)) return response({ ok: false, message: "This website is not allowed to submit this form." }, 403, origin);

  try {
    const contentLength = Number(req.headers.get("content-length") || "0");
    if (contentLength > 8000) return response({ ok: false, message: "The submitted form is too large." }, 413, origin);
    const body = await req.json();
    if (typeof body.website === "string" && body.website.trim()) {
      return response({ ok: true, emailSent: false, message: "Thank you. Your enquiry has been received." }, 202, origin);
    }

    const name = String(body.name || "").trim();
    const country = String(body.country || "").trim();
    const phone = String(body.phone || "").trim();
    const email = String(body.email || "").trim().toLowerCase();
    if (name.length < 1 || name.length > 100 || country.length < 1 || country.length > 80 ||
        (phone.length < 3 || phone.length > 32) ||
        !isValidEmail(email) || body.consent !== true) {
      return response({ ok: false, message: "Please provide your full name, country, mobile number, a valid email address, and confirm the consent box." }, 400, origin);
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const secretMap = JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") || "{}");
    const secretKey = secretMap.default || Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!supabaseUrl || !secretKey) {
      console.error("Missing server-side Supabase credentials.");
      return response({ ok: false, message: "The enquiry service is not configured. Please try again later." }, 503, origin);
    }

    const admin = createClient(supabaseUrl, secretKey, { auth: { autoRefreshToken: false, persistSession: false } });
    // Cloudflare overwrites CF-Connecting-IP at its edge. Prefer it over the
    // client-supplied X-Forwarded-For header so callers cannot trivially spoof
    // the per-IP submission limit by sending their own X-Forwarded-For value.
    const forwarded = req.headers.get("cf-connecting-ip") || req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    const ipHash = await sha256(forwarded + "|himal-arcade-advertising");
    const since = new Date(Date.now() - 60 * 60 * 1000).toISOString();
    const { count, error: countError } = await admin.from("advertising_enquiries")
      .select("id", { count: "exact", head: true }).eq("ip_hash", ipHash).gte("created_at", since);
    if (countError) {
      console.error("Rate-limit lookup failed:", countError.message);
      return response({ ok: false, message: "The enquiry service is temporarily unavailable. Please try again." }, 503, origin);
    }
    if ((count || 0) >= 5) return response({ ok: false, message: "Too many submissions from this connection. Please try again later." }, 429, origin);

    const { data: saved, error: insertError } = await admin.from("advertising_enquiries")
      .insert({ name, country, phone, email, consent: true, ip_hash: ipHash, email_status: "pending" })
      .select("id,name,country,phone,email,created_at").single();
    if (insertError || !saved) {
      console.error("Enquiry could not be saved:", insertError?.message || "No row returned");
      return response({ ok: false, message: "We could not save your enquiry. Please try again." }, 503, origin);
    }

    const notificationRecipient = Deno.env.get("ADVERTISING_NOTIFICATION_EMAIL");
    if (!notificationRecipient || !isValidEmail(notificationRecipient)) {
      await admin.from("advertising_enquiries").update({
        email_status: "failed",
        email_error: "ADVERTISING_NOTIFICATION_EMAIL is missing or invalid in Edge Function secrets.",
      }).eq("id", saved.id);
      return response({
        ok: true, saved: true, emailSent: false,
        message: "Your enquiry was saved, but email notification delivery is not configured yet.",
      }, 202, origin);
    }

    const resendKey = Deno.env.get("RESEND_API_KEY");
    if (!resendKey) {
      await admin.from("advertising_enquiries").update({
        email_status: "failed", email_error: "RESEND_API_KEY is not configured in Supabase Edge Function secrets.",
      }).eq("id", saved.id);
      return response({
        ok: true, saved: true, emailSent: false,
        message: "Your enquiry has been saved, but email delivery is not configured yet.",
      }, 202, origin);
    }

    // Retry previously saved failures as well as sending this new enquiry.
    const { data: retryItems } = await admin.from("advertising_enquiries")
      .select("id,name,country,phone,email,created_at")
      .eq("email_status", "failed").order("created_at", { ascending: true }).limit(10);
    const items = [...(retryItems || []).filter((item) => item.id !== saved.id), saved];
    let currentSent = false;
    let lastError = "";
    for (const item of items) {
      try {
        await sendEmail(resendKey, notificationRecipient, item);
        await admin.from("advertising_enquiries").update({ email_status: "sent", email_error: null }).eq("id", item.id);
        if (item.id === saved.id) currentSent = true;
      } catch (mailError) {
        lastError = (mailError instanceof Error ? mailError.message : "Email delivery failed.").slice(0, 240);
        await admin.from("advertising_enquiries").update({ email_status: "failed", email_error: lastError }).eq("id", item.id);
        console.error("Resend delivery failed for enquiry", item.id, lastError);
      }
    }

    return response({
      ok: true, saved: true, emailSent: currentSent,
      message: currentSent
        ? "Your enquiry notification was accepted."
        : "Your enquiry was saved, but email notification was not confirmed. Your enquiry remains stored for follow-up.",
    }, 202, origin);
  } catch (error) {
    console.error("Advertising enquiry request failed:", error instanceof Error ? error.message : "Unknown error");
    return response({ ok: false, message: "Something went wrong while submitting your enquiry. Please try again." }, 500, origin);
  }
});