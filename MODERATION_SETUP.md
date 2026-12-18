# Community moderation setup

## Workflow

- Posts, comments and game reviews from ordinary members are stored as `pending` until a moderator approves them. Content authored by a registered moderator is published as `approved` immediately.
- Uploaded HTML games are stored in the private `user-games` bucket first. They are copied to the public `community-games` bucket only after moderator approval.
- Visitors can read only approved community content.
- Contributors can see their own pending submissions but cannot approve them.
- Contributors cannot edit or replace a game after submission. Only moderator accounts can update an existing community-game record; built-in games are updated through the site's source code.
- Moderators can approve, reject or remove posts, comments, reviews and games.
- Visitors can report public posts, comments, reviews and games. Reports are visible only to moderators.
- Moderator authority is held in the non-public `private.moderation_admins` table. Browser users cannot grant themselves moderator access.
- Verified moderators receive a gold ★ MODERATOR badge above their author name on community posts, comments and game reviews.

## Activate the owner moderator

1. Review and apply `supabase/migrations/20261216174500_add_community_moderation.sql` to the production Supabase project.
2. Apply `supabase/migrations/20261217041040_add_public_moderator_badge_lookup.sql` after the moderation migration. It enables public badge verification for author IDs already shown in community content.
3. Apply `supabase/migrations/20261217041133_harden_public_moderator_badge_lookup.sql`. The exposed RPC runs as `SECURITY INVOKER`; its narrowly scoped privileged lookup stays in the non-exposed `private` schema.
4. Apply `supabase/migrations/20261217043127_publish_moderator_authored_content.sql`, then `supabase/migrations/20261217043319_optimize_moderator_policy_auth_initplans.sql`. Registered moderators' own posts, comments and reviews publish immediately; ordinary members still enter the approval queue. Existing pending moderator-authored posts, comments and reviews are approved by this migration. Uploaded HTML games still require approval.
5. Apply `supabase/migrations/20261217044229_add_public_community_likes.sql`, then `supabase/migrations/20261217044254_move_community_likes_aggregate_to_private.sql`. These create separate, account-scoped like records for approved posts and game reviews. Like counts are returned without exposing the identities of people who liked an item. Finally apply `supabase/migrations/20261217044644_secure_and_index_community_likes.sql` to revoke direct reads of individual liker rows and add indexes for account cleanup.
6. The homepage displays a short preview and links to `community.html` in a new tab. That page lists all approved posts, comments and game reviews. Likes are available for posts and reviews only; comments do not have like controls.
7. Sign in to the website with the owner account.
8. Copy the owner user's UUID from Supabase Dashboard → Authentication → Users.
9. Run in Supabase SQL Editor, replacing the placeholder:
   ```sql
   insert into private.moderation_admins (user_id)
   values ('YOUR_AUTH_USER_UUID')
   on conflict (user_id) do nothing;
   ```
10. Deploy the GitHub branch after merging the PR, then open `https://himalkoirala.com.np/moderation.html`.
11. Sign in. The page verifies permission through `is_current_user_moderator()`.
12. Test with a separate ordinary account before reopening public submissions.

## Set or recover the moderator password

The moderator page supports its own password setup/reset flow. This is separate from visitor registration on `upload.html`.

1. In Supabase Dashboard → Authentication → URL Configuration, keep the Site URL as `https://himalkoirala.com.np`.
2. Add this exact URL to the Redirect URLs allow list:
   `https://himalkoirala.com.np/moderation.html`
3. Deploy the website change that adds the **FORGOT / SET PASSWORD** control to `moderation.html`.
4. Open `https://himalkoirala.com.np/moderation.html`, enter the moderator email, and select **FORGOT / SET PASSWORD**.
5. Open the password-recovery email and follow its link. The moderator page will show the new-password form.
6. Set and confirm a password. The page then checks `is_current_user_moderator()` and opens the dashboard only if that account is authorised.
7. For later sign-ins, use the same moderator email and the password you set.

Do not use visitor sign-up on `upload.html` to create moderator access. Moderator permissions remain controlled only by `private.moderation_admins`.

## Safety checks

- Never expose a Supabase service-role or secret key in a browser file.
- Keep `user-games` private.
- Do not insert unreviewed HTML into the public bucket.
- Review the Supabase Security Advisor after the migration.
- Review reports and pending queues regularly; the dashboard must be actively operated.
- Review uploaded HTML source before approval. Moderation approval is not a guarantee that every script is harmless.
