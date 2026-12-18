import { createClient } from "npm:@supabase/supabase-js@2";

const allowedOrigins = new Set([
  "https://himalkoirala.com.np",
  "https://www.himalkoirala.com.np",
]);
const allowedTopics = new Set([
  "General question",
  "Website feedback",
  "Technical issue",
  "Privacy request",
  "Content report",
  "Business or partnership",
  "Other",
]);

function isValidEmail(value: string) {
  if (value.length < 6 || value.length > 160 || /\\s/.test(value)) return false;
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
    headers.set("Access-Control-Allow-Methods", "POST, OPTIONS");
    headers.set("Access-Control-Allow-Headers", "apikey, content-type, x-client-info, authorization");
  }
  return new Response(JSON.stringify(body), { status, headers });
}

async function sha256(value: string) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[ch] || ch));
}

async function sendContactEmail(apiKey: string, recipient: string, from: string, item: {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  topic: string;
  message: string;
  created_at: string;
}) {
  const html =
    "<h2>New website contact message</h2>" +
    "<table cellpadding=\"8\" cellspacing=\"0\" border=\"1\" style=\"border-collapse:collapse\">" +
    "<tr><th align=\"left\">Name</th><td>" + escapeHtml(item.first_name + " " + item.last_name) + "</td></tr>" +
    "<tr><th align=\"left\">Reply email</th><td>" + escapeHtml(item.email) + "</td></tr>" +
    "<tr><th align=\"left\">Topic</th><td>" + escapeHtml(item.topic) + "</td></tr>" +
    "<tr><th align=\"left\">Message</th><td>" + escapeHtml(item.message).replace(/\\n/g, "<br>") + "</td></tr>" +
    "<tr><th align=\"left\">Received</th><td>" + escapeHtml(item.created_at) + "</td></tr>" +
    "<tr><th align=\"left\">Reference</th><td>" + escapeHtml(item.id) + "</td></tr>" +
    "</table>";
  const result = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      "Authorization": "Bearer " + apiKey,
      "Content-Type": "application/json",
      "Idempotency-Key": "himal-arcade-contact-" + item.id,
    },
    body: JSON.stringify({
      from,
      to: [recipient],
      subject: "[Website contact] " + item.topic,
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

Deno.serve(async (req: Request) => {
  const origin = req.headers.get("origin");
  if (req.method === "OPTIONS") {
    if (!origin || !allowedOrigins.has(origin)) return new Response(null, { status: 403 });
    return response({ ok: true }, 200, origin);
  }
  if (req.method !== "POST") return response({ ok: false, message: "Method not allowed." }, 405, origin);
  if (!origin || !allowedOrigins.has(origin)) {
    return response({ ok: false, message: "This website is not allowed to submit this form." }, 403, origin);
  }

  try {
    const contentLength = Number(req.headers.get("content-length") || "0");
    if (contentLength > 10000) {
      return response({ ok: false, message: "The submitted message is too large." }, 413, origin);
    }
    const body = await req.json();
    if (typeof body.website === "string" && body.website.trim()) {
      return response({ ok: true, emailSent: false, message: "Thank you. Your message has been received." }, 202, origin);
    }

    const firstName = String(body.first_name || "").trim();
    const lastName = String(body.last_name || "").trim();
    const email = String(body.email || "").trim().toLowerCase();
    const topic = String(body.topic || "").trim();
    const message = String(body.message || "").trim();

    if (firstName.length < 1 || firstName.length > 60 ||
        lastName.length < 1 || lastName.length > 60 ||
        !isValidEmail(email) || !allowedTopics.has(topic) ||
        message.length < 10 || message.length > 4000) {
      return response({
        ok: false,
        message: "Please complete your first name, last name, valid email address, topic and message.",
      }, 400, origin);
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const secretMap = JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") || "{}");
    const secretKey = secretMap.default || Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!supabaseUrl || !secretKey) {
      console.error("Missing server-side Supabase credentials.");
      return response({ ok: false, message: "The contact service is not configured. Please try again later." }, 503, origin);
    }

    const admin = createClient(supabaseUrl, secretKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    });
    // Cloudflare overwrites CF-Connecting-IP at its edge; do not trust a
    // caller-supplied X-Forwarded-For value when the edge header is present.
    const clientIp = req.headers.get("cf-connecting-ip") ||
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    const ipHash = await sha256(clientIp + "|himal-arcade-contact");
    const since = new Date(Date.now() - 60 * 60 * 1000).toISOString();
    const { count, error: countError } = await admin.from("contact_messages")
      .select("id", { count: "exact", head: true })
      .eq("ip_hash", ipHash).gte("created_at", since);
    if (countError) {
      console.error("Contact rate-limit lookup failed:", countError.message);
      return response({ ok: false, message: "The contact service is temporarily unavailable. Please try again." }, 503, origin);
    }
    if ((count || 0) >= 5) {
      return response({ ok: false, message: "Too many messages from this connection. Please try again later." }, 429, origin);
    }

    const { data: saved, error: insertError } = await admin.from("contact_messages")
      .insert({
        first_name: firstName,
        last_name: lastName,
        email,
        topic,
        message,
        ip_hash: ipHash,
        email_status: "pending",
      })
      .select("id,first_name,last_name,email,topic,message,created_at").single();
    if (insertError || !saved) {
      console.error("Contact message could not be stored:", insertError?.message || "No row returned");
      return response({ ok: false, message: "We could not save your message. Please try again." }, 503, origin);
    }

    const recipient = Deno.env.get("CONTACT_NOTIFICATION_EMAIL") ||
      Deno.env.get("ADVERTISING_NOTIFICATION_EMAIL");
    const resendKey = Deno.env.get("RESEND_API_KEY");
    const from = Deno.env.get("RESEND_FROM_EMAIL") || "Himal Arcade <onboarding@resend.dev>";
    if (!recipient || !isValidEmail(recipient) || !resendKey) {
      await admin.from("contact_messages").update({
        email_status: "failed",
        email_error: "Contact recipient or Resend credentials are not configured.",
      }).eq("id", saved.id);
      return response({
        ok: true,
        saved: true,
        emailSent: false,
        message: "Your message was saved, but email notification is not configured yet.",
      }, 202, origin);
    }

    try {
      await sendContactEmail(resendKey, recipient, from, saved);
      await admin.from("contact_messages").update({
        email_status: "sent",
        email_error: null,
      }).eq("id", saved.id);
      return response({
        ok: true,
        saved: true,
        emailSent: true,
        message: "Your message has been sent. Thank you for contacting us.",
      }, 202, origin);
    } catch (mailError) {
      const reason = (mailError instanceof Error ? mailError.message : "Email delivery failed.").slice(0, 240);
      await admin.from("contact_messages").update({
        email_status: "failed",
        email_error: reason,
      }).eq("id", saved.id);
      console.error("Contact email delivery failed:", reason);
      return response({
        ok: true,
        saved: true,
        emailSent: false,
        message: "Your message was saved, but the email notification could not be confirmed. Please try again later if you do not receive a reply.",
      }, 202, origin);
    }
  } catch (error) {
    console.error("Contact message request failed:", error instanceof Error ? error.message : "Unknown error");
    return response({ ok: false, message: "Something went wrong while sending your message. Please try again." }, 500, origin);
  }
});
