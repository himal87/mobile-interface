# AdSense readiness and launch checklist

This repository prepares public information and a stronger content structure. It does not create an AdSense account, verify website ownership in Google's dashboard, guarantee approval or install an unverified publisher ID.

## Changes in this branch

- `/privacy.html`: privacy notice describing account, community, upload, enquiry, browser storage and third-party processing in the current code.
- `/terms.html`: terms for site use, public user contributions and HTML game submissions.
- `/game-guides.html`: original instructions, objectives, controls and practical tips for all 13 built-in games.
- Homepage navigation and footer links, canonical metadata, an updated game count and links to every game guide.
- Root `robots.txt` and `sitemap.xml`.
- The upload/account utility is marked `noindex,follow`, excluded from the sitemap and linked to the policy pages. The public upload feature is retained.
- A private contact form is available for general questions, privacy requests and content reports. No mailbox address is displayed in public page content.

## Manual steps still required

1. **Review and personalise the policies.** Confirm the named operator/contact details and that every description matches the services enabled in Supabase. Obtain qualified local legal review for the jurisdictions in which you operate. These pages are a starting point, not a legal compliance certification.
2. **Verify the production Supabase project.** Confirm the project URL, email confirmation, password recovery, Google OAuth (only if intended), authentication redirect URLs, Row Level Security policies and Storage bucket permissions. Review the SQL scripts against the live database before running them; do not blindly overwrite production data.
3. **Test account and upload journeys.** Test sign-up, email confirmation, sign-in, password reset, publish, public playback, preview and delete with test accounts. Confirm private files are readable only by their owner and public community-game files are intentionally public.
4. **Moderate public submissions before monetising them.** The current community tables permit public reads and authenticated member contributions. A report-by-email link is provided, but this repository does not implement an admin moderation queue, automated review, pre-publication approval or a complete takedown workflow. The site owner remains responsible for reviewing posts, comments, ratings, reviews and uploaded HTML. Do not place ads on pages or areas containing unreviewed user-generated content. Consider disabling public submissions or keeping ads away from those areas until reliable moderation and response procedures are operating.
5. **Maintain original content.** Keep the guides accurate whenever controls or rules change. Add genuine information about new games and features. Do not create thin near-duplicate pages to increase page count. Ensure the site is complete, useful, navigable and not under construction.
6. **Apply through AdSense.** Create or sign in at https://adsense.google.com/start/ and add `https://himalkoirala.com.np` under Sites. Follow the exact verification instructions shown in your account. Google may provide a script, meta tag or another verification method. Add only code generated for your own account.
7. **Install publisher code only after Google provides it.** Do not invent or copy another publisher's ID. After approval and when AdSense provides the publisher ID, follow the account's instructions to add the AdSense script. This branch deliberately contains no fabricated publisher ID or unapproved ad script.
8. **Create ads.txt from your own account record.** When AdSense provides the authorised seller record, create a root-level `ads.txt` file with the exact record shown in your account. A typical Google record has this structure, but replace the placeholder with your actual ID:
   ```
   google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0
   ```
   Publish it at `https://himalkoirala.com.np/ads.txt` and verify it is publicly accessible. Do not publish the placeholder above as a real record.
9. **Choose placements carefully.** Do not assume Auto ads are appropriate across every page. Start with placements on original game-guide content that has been reviewed. Exclude upload and account pages, community contribution areas and any page containing material that has not been reviewed for policy compliance. Ads must not obscure game controls, imitate buttons or cause accidental clicks.
10. **Review consent requirements.** If you serve personalised ads to users in the European Economic Area, the United Kingdom or Switzerland, check Google's current requirement to use a Google-certified consent management platform integrated with the IAB Transparency and Consent Framework. Configure consent choices before serving those ads in the relevant regions.
11. **Protect traffic quality.** Never click your own ads, ask visitors to click ads, buy artificial traffic or place ads where users could mistake them for game controls. Monitor AdSense policy alerts and traffic reports.
12. **Resubmit only after manual checks pass.** Check mobile and desktop layouts, navigation, policy pages, sitemap, game functionality, account workflows, public submissions, report handling and HTTPS. Google makes the final eligibility and approval decision.

## Google documentation

- AdSense site eligibility and content: https://support.google.com/adsense/answer/9724
- Useful, original content and navigation: https://support.google.com/adsense/answer/7299563
- Insufficient content and unfinished sites: https://support.google.com/adsense/answer/81904
- Publisher policies: https://support.google.com/adsense/answer/10008391
- User-generated content responsibilities: https://support.google.com/adsense/answer/1355699
- Privacy disclosures for Google advertising: https://support.google.com/adsense/answer/1348695 and https://support.google.com/adsense/answer/10502938
- Certified CMP requirement for relevant regions: https://support.google.com/adsense/answer/13554116
- ads.txt setup: https://support.google.com/adsense/answer/12171244

## Approval is not guaranteed

A published Privacy Policy, Terms page, sitemap or guide page is not an approval guarantee. Approval depends on the live site, the quality and originality of its content, user experience and policy compliance at Google's review time. The public user-generated content system remains a material risk until an effective moderation process is implemented and used.


## Supabase moderation and security audit (read-only inspection, 16 December 2026)

The connected production project is `online-games` (project ref `rqxpbhnwgvkvggnlvdxx`, region `ap-southeast-1`). This inspection did not change production settings or data.

Findings:
- Existing community post, comment, review and uploaded-game RLS policies allowed public reads without approval. The new migration in this PR replaces those reads with approved-only visibility and creates a moderator review queue.
- Supabase Security Advisor reported **Leaked Password Protection Disabled**. Enable it in Supabase Auth settings before public registration.
- Security/performance checks reported nine RLS initialisation-plan performance warnings. Re-run the advisor after applying the migration and address any remaining warnings.
- `advertising_enquiries` has RLS enabled and no direct client policies. Keep it inaccessible to browser roles; the advertising enquiry Edge Function should remain the intended write path. Never add public SELECT access to enquiry records.
- One active Edge Function, `advertising-enquiry`, was found with JWT verification disabled. This is safe only if the function validates inputs and implements its own abuse controls. Inspect and test rate limiting, CORS, validation and email delivery.
- Authentication provider settings, email templates, SMTP delivery, redirect allow-lists and account recovery were not verified. Check them in Supabase Dashboard.

### One-time moderator activation

1. Apply `supabase/migrations/20261216174500_add_community_moderation.sql` to the production Supabase project after reviewing it.
2. Sign in to the website using the owner account that will moderate content.
3. In Supabase Dashboard → Authentication → Users, copy that account's UUID.
4. In Supabase SQL Editor, run this with the real UUID:
   ```sql
   insert into private.moderation_admins (user_id)
   values ('YOUR_AUTH_USER_UUID')
   on conflict (user_id) do nothing;
   ```
5. Open `https://himalkoirala.com.np/moderation.html` and sign in with that account. The page checks moderator status through a database function. Never put a service-role key in browser code.
6. Test a pending post, comment, review and game with a separate ordinary account. Confirm pending content is invisible publicly, then approve it and verify it appears.

### Production Auth and storage checklist

- [ ] Enable leaked-password protection.
- [ ] Confirm email confirmation and test the email link.
- [ ] Set the production site URL and exact redirect allow-list for `https://himalkoirala.com.np/**`.
- [ ] Test password reset and recovery links on the production domain.
- [ ] Configure Google OAuth only if the site will offer Google sign-in; verify client ID, secret and callback URL.
- [ ] Enable CAPTCHA or suitable rate limits for sign-up, sign-in, password reset and public forms where supported.
- [ ] Confirm no service-role/secret key is exposed in browser files.
- [ ] Keep `user-games` private. Only moderators can copy reviewed uploads to `community-games`.
- [ ] Keep `advertising_enquiries` private.
- [ ] Re-run Supabase Security Advisor after the migration.

The migration and moderation page are included in this PR only. They are not deployed or applied to the live Supabase project by opening this PR. The live backend changes only when the migration is deliberately applied.
