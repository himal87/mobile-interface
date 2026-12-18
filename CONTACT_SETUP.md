# Private website contact form

The homepage contact card and footer open a form that collects a visitor's first name, last name, reply email, topic and message. The browser sends these details to the `contact-message` Supabase Edge Function. The form's destination mailbox is held in Supabase Edge Function secrets and is not included in the form request or displayed as page text. The homepage also has a separate “Open Email App” option; a direct `mailto:` link necessarily contains its destination in the link target and can be inspected by visitors.

## Files

- `supabase/migrations/20261216191500_add_private_contact_messages.sql` creates `public.contact_messages`.
- `supabase/functions/contact-message/index.ts` validates, rate-limits, stores and emails each message.
- `index.html` contains the modal and its browser-side submission handler.
- `privacy.html` describes the information collected and how it is used.

The contact table has Row Level Security enabled and all access revoked from `anon` and `authenticated`. Only the server-side Edge Function uses the service-role credential. The endpoint accepts requests only from the production website origins, checks a honeypot field and limits an IP address to five messages per hour. The stored IP value is a one-way hash. The private contact form is the option that avoids placing the destination mailbox in the browser; the direct email-app link is provided as a separate convenience.

## Production deployment

Run these commands from the repository root after linking the correct Supabase project:

```bash
supabase link --project-ref rqxpbhnwgvkvggnlvdxx
supabase db push
supabase functions deploy --no-verify-jwt contact-message
```

The contact form is a public website form, so the Edge Function is deployed with JWT verification disabled. The function still checks the request origin, validates every field, uses a private server-side key for database access and applies rate limits. Never put the service-role key in website files.

## Email delivery secrets

In Supabase Dashboard → Edge Functions → Secrets, configure:

- `CONTACT_NOTIFICATION_EMAIL`: the private inbox that receives contact messages. Keep this value out of GitHub and browser code.
- `RESEND_API_KEY`: the Resend API key used for sending.
- `RESEND_FROM_EMAIL`: an approved sender using a domain verified in Resend, for example `Himal Arcade <no-reply@your-verified-domain.example>`.

The function falls back to the existing `ADVERTISING_NOTIFICATION_EMAIL` secret if `CONTACT_NOTIFICATION_EMAIL` is not set. It falls back to Resend's test sender only when `RESEND_FROM_EMAIL` is not set; use a verified sender for production delivery.

If the recipient or Resend key is missing, the message is still stored privately, but the form will say that email notification is not configured. A successful browser response is not a guarantee that the destination mailbox has received the message; check the contact row's `email_status` and Resend delivery logs during testing.

## Test before launch

1. Submit a contact message from the production domain and confirm the success message appears.
2. Confirm a row is created in `public.contact_messages` and the recipient mailbox receives the notification.
3. Reply to the notification and confirm the reply-to address is the visitor's submitted email.
4. Try an invalid email, an empty required field, an overlong message and the hidden honeypot.
5. Confirm that a sixth message from the same IP within an hour is rejected.
6. Confirm an anonymous browser cannot select, insert, update or delete rows in `contact_messages`.

The visitor's email, name and message are personal information. Retain and access them only as needed to respond and operate the service.
