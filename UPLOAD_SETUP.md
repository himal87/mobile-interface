# Online Games — Supabase setup

The website uses Supabase for account sign-in, private game storage, public community-game listings, community discussions, comments and game reviews.

The browser uses only the project's public publishable key. Never put a Supabase `service_role` key or any secret key in this repository.

## 1. Create a Supabase project

Create a project at https://supabase.com/dashboard.

## 2. Run all three database setup files

Open **SQL Editor → New query**. Run these repository files in this order, executing each file completely:

1. `upload-setup.sql` — creates the private `user_games` table and private `user-games` Storage bucket.
2. `community-games-setup.sql` — creates the public `community_games` table and public `community-games` Storage bucket used to publish player-submitted games.
3. `community-social-setup.sql` — creates community posts, comments and game-review tables, with row-level security policies.

Running only the first file is not sufficient for public game publishing or the Community section.

## 3. Connect the website

In Supabase, open **Project Settings → API** and copy the **Project URL** and **Publishable key**.

Edit `supabase-config.js` in this repository:

```js
window.ONLINE_GAMES_SUPABASE = {
  url: "https://YOUR_PROJECT_REF.supabase.co",
  publishableKey: "YOUR_SUPABASE_PUBLISHABLE_KEY"
};
```

Replace the example values with the project's real URL and public publishable key. A publishable key is intended for browser use. Do not use a secret or `service_role` key.

## 4. Configure authentication

The current `upload.html` implementation supports **email address and password** authentication, password recovery by email, and optional Google sign-in. It does not currently implement phone-number sign-in or SMS/OTP verification.

In **Authentication → Sign In / Providers**:

- Enable Email.
- Configure email confirmation and the email templates as required for your project.
- To enable Google sign-in, enable Google and provide the Google OAuth Web Client ID and Client Secret.

For Google sign-in, add `https://himalkoirala.com.np` to the Google OAuth client's authorized JavaScript origins. Add the callback URL displayed in the Supabase Google provider settings to its authorized redirect URIs.

In Supabase **Authentication → URL Configuration**, set the Site URL to:

`https://himalkoirala.com.np`

Add this redirect URL to the allow list:

`https://himalkoirala.com.np/upload.html`

Google provider guide: https://supabase.com/docs/guides/auth/social-sign-in/auth-google

## 5. Deploy and test

After the configuration file and website changes are deployed, open:

https://himalkoirala.com.np/upload.html

Test email signup, email confirmation, sign-in, password recovery, upload, preview and delete. Test Google sign-in only after configuring the Google provider.

The upload page accepts one self-contained `.html` or `.htm` file up to 5 MB. Each upload is stored in the user's private library and separately published in the public `community-games` bucket so it can appear in All Games. The preview uses a sandboxed iframe.

## Important

The SQL files configure the database and storage policies, but they do not configure email delivery, Google OAuth credentials or project URL settings. Those settings must be completed in the Supabase dashboard. The site-owner game cards are part of `index.html`; player-submitted games are loaded from `community_games`.


## Public submissions, privacy and content review

The public upload flow stores a private library copy and publishes a second copy in the public `community-games` bucket. The upload page accepts one HTML/HTM file up to 5 MB. A visitor's public copy can be played by anyone who visits the All Games collection. The private library is not a promise that the public copy is private.

The homepage Community section displays public member posts, questions, comments and game reviews. Review `community-social-setup.sql` and `community-games-setup.sql` against the live database. The existing SQL defines public reads and authenticated member submissions; it does not provide a complete moderator queue, pre-publication approval or a dedicated report-management dashboard.

Before enabling advertising, establish and operate a moderation process. Review reports, inspect uploaded HTML before allowing it to remain public, remove content that violates law or publisher policy, restrict repeat offenders and keep ads away from unreviewed user-generated content. The site includes a private contact form for content reports and privacy requests. Configure and test it using `CONTACT_SETUP.md`; the destination mailbox is stored only in Supabase Edge Function secrets, not in public website files.

Read `privacy.html` and `terms.html` before deployment. Update them whenever collection, storage, authentication, upload visibility, third-party providers or advertising integrations change.

## Production test checklist

- [ ] Confirm the production Supabase project URL and public publishable key in `supabase-config.js`. Never put a secret/service-role key in browser code.
- [ ] Confirm email sign-up, confirmation, sign-in and password recovery on the production domain.
- [ ] Confirm Google OAuth only if you intend to offer it.
- [ ] Verify private library records and private file objects cannot be read by another account or anonymous visitor.
- [ ] Verify public community-game rows/files are intentionally public, and deleting an upload removes both the public listing/file and private copy.
- [ ] Test community post, comment and review read/write/delete rules with anonymous and authenticated sessions.
- [ ] Test the advertising enquiry form, notification email, Resend delivery and rate limiting.
- [ ] Review every user-generated page before placing advertisements on it.


## Private contact form

Follow `CONTACT_SETUP.md` to apply the private contact-message migration, deploy the `contact-message` Edge Function and configure its private Resend notification secrets. The public form does not display or embed the destination mailbox. Do not place a private recipient address or a service-role key in browser code.

## Automatic game guides and the upload contract

### Built-in game changes must update their guide

All built-in playable game implementations currently live in `index.html`. Whenever a code change changes how a built-in game starts, moves, scores, wins or loses, or changes its controls or gameplay steps, update that game's matching entry in `game-catalogue.js` in the same code change. Keep the existing catalogue key so the guide keeps the same identity and URL. Update the relevant `help`, `keys` and `guide` fields, especially `objective`, `howToPlay` and `tips`.

This is enforced by the Game Guides GitHub Actions workflow: a change to `index.html` without a corresponding change to `game-catalogue.js` fails validation. The validator also requires complete guide metadata for every built-in game. Both the homepage and Game Guides page reload the current catalogue with a cache-busting URL, then render the guide from that data. After the app update is deployed, reloading the page shows the updated controls and instructions, and the existing guide is replaced in place rather than duplicated.

The system does not reverse-engineer arbitrary JavaScript to guess what a gameplay change means. The matching guide text must be updated by the person making the gameplay change; CI makes that paired update mandatory so it cannot be silently missed.

The **Game Guides** page generates built-in guide articles from the shared `game-catalogue.js` registry. The homepage **Game guides and instructions** section also generates its built-in text links from that same registry, so adding a built-in game and its catalogue entry creates its guide article and homepage shortcut without separately editing the link list. The homepage and Game Guides page also load approved community games from the shared Supabase `community_games` table in pages of 200. For every approved upload, the homepage automatically adds a named link to the same community guide article generated on the Game Guides page. Pending, rejected and removed uploads stay hidden. After moderator approval, the links and article appear on the next page load; no per-upload HTML edit or redeployment is required.

The homepage guide shortcuts are displayed as individually spaced tiles. The homepage initially shows six game names; **More** reveals every available built-in and approved community game, and **Show fewer** collapses the list back to six. On the dedicated Game Guides page, the built-in and community index lists initially show up to 16 names each, with their own **More** and **Show fewer** controls. The guide articles themselves remain available on the page, and every shortcut retains its existing destination and stable game identity.

### Current website upload form

The current `upload.html` form accepts one self-contained `.html` or `.htm` game file up to 5 MB. It stores the private source file in the `user-games` Storage bucket, creates a matching `community_games` record and includes the guide fields below:

- **Objective** — what the player is trying to achieve.
- **Controls** — keyboard, mouse and touch controls supported by the game.
- **How to play** — how to start, play and complete or win a round.
- **Tips** — optional strategies and common mistakes to avoid.

The moderator reviews the file and guide details. Approval copies the HTML file from the private `user-games` bucket into the public `community-games` bucket and changes the database row to `moderation_status='approved'`. The homepage and Game Guides page then load it automatically. Pending, rejected and removed games remain hidden.

### Other trusted upload methods

A future upload page, import script or trusted integration can use the same automatic pipeline without editing `game-guides.html`, but it must follow the **private-first moderation contract**:

1. Store a browser-playable HTML/HTM game in the private `user-games` Storage bucket. Use a storage path whose first folder is the submitting user's Auth UUID, such as `USER_UUID/game-file.html`.
2. Insert a matching row in `public.community_games` with `user_id`, `title`, `description`, `storage_path`, `original_file_name` and `file_size`. The `storage_path` must exactly match the object stored in `user-games`; maximum file size is 5 MB.
3. Leave the row pending moderation. The moderator page reads the private source file from `user-games`, copies it to the public `community-games` bucket, and only then changes the row to approved.
4. Include `guide_objective`, `guide_controls`, `guide_instructions` and optional `guide_tips` when detailed instructions are available. These text fields are optional at the database level; if omitted, the guide page shows clearly labelled fallback text directing players to the game's on-screen instructions. Maximum lengths are 500, 400, 2,000 and 1,000 characters respectively.

Every approved row in `community_games` is rendered as a guide, including records created by another trusted integration, provided the corresponding public HTML object exists in `community-games`. A storage file without a matching approved database row is not discoverable by either page. A row pointing to a missing private source file cannot be approved through the current moderator workflow.

**This is not universal file-format ingestion.** The current website form and playback path support self-contained HTML/HTM games only. ZIP archives, executables, Unity/WebGL bundles, APKs, external links, unrelated storage buckets, or files uploaded outside the shared private-first `user-games` + `community_games` + public `community-games` contract are not automatically playable or listed as guides. Those formats and paths need a compatible importer and playback method first. The guide page does not reverse-engineer arbitrary game code to invent detailed game-specific instructions.

The original guide columns and trigger are already present in the production database. This PR adds the forward migration `supabase/migrations/20261217000000_allow_optional_community_game_guide_text.sql`, which changes the trigger to enforce maximum field lengths while allowing a trusted ingestion method to omit guide prose. The website's own upload form continues to require guide details.

After the PR is merged, apply this forward migration using the project's established Supabase migration deployment process. First inspect the migration history:

```bash
supabase link --project-ref rqxpbhnwgvkvggnlvdxx
supabase migration list
```

**Do not run `supabase db push` until the local and remote migration histories have been reconciled.** The connected production project has historical migration versions that are not all represented by files in this repository's current `supabase/migrations` folder. A push against a mismatched history can fail or apply an unintended sequence. Reconcile the history first; do not mark migrations as reverted or applied blindly.

After the forward migration is applied, verify the live trigger definition:

```sql
select pg_get_functiondef('private.validate_community_game_guide()'::regprocedure);
```

The function should enforce only the maximum lengths for the four guide fields. It must not reject empty objective, controls or instructions fields. Merging the GitHub PR does not by itself apply this database migration.

Older uploads created before guide fields were added remain in the collection. Their missing guide fields are identified with fallback text; the system does not invent game-specific instructions for an existing game.

## Moderation workflow

New posts, comments, reviews and user-submitted games are pending by default. The migration `supabase/migrations/20261216154939_add_community_moderation.sql` adds status fields, report storage, moderator-only policies and private-first upload handling. Only approved content is publicly visible.

### Activate the moderator account

After applying the migration, sign in to the site with the owner account, copy its UUID from Supabase Dashboard → Authentication → Users, then run:

```sql
insert into private.moderation_admins (user_id)
values ('YOUR_AUTH_USER_UUID')
on conflict (user_id) do nothing;
```

Open `/moderation.html`, sign in with that account and review the pending queues. Never expose a service-role key in browser code. A game upload stays in private `user-games` storage until approval; approval copies it into the public `community-games` bucket.

### Required pre-launch tests

- [ ] Anonymous visitor cannot read pending posts, comments, reviews or game listings.
- [ ] Contributor can see their own pending content but cannot approve it.
- [ ] Ordinary authenticated account cannot call moderator actions or change moderation status.
- [ ] Moderator can approve, reject and remove each content type.
- [ ] Approved games are copied to public storage only after approval.
- [ ] Reports can be submitted and only moderators can read or resolve them.
- [ ] User can delete their own pending or approved upload without affecting another user's files.
- [ ] Re-run Supabase Security Advisor and resolve remaining critical findings.

## Shared win/loss animations and ratings for uploaded games

The upload page automatically adds the site's result bridge to each newly submitted HTML game before it is saved to the private bucket. The moderation page then copies that same prepared file into the public bucket when the game is approved. The game itself stays inside its isolated iframe; the website draws the shared result animation and reveals the same rating interface used by built-in games.

Call the bridge from the actual win/loss condition in the uploaded game's own code:

```js
// When the player wins:
window.himalArcade.win();

// When the player loses:
window.himalArcade.lose();

// When a new round or match begins:
window.himalArcade.reset();
```

The bridge also provides `window.himalArcade.result('win')`, `window.himalArcade.result('lose')`, and `window.himalArcade.resetResult()`. The website initializes the iframe with a per-launch session token and accepts result/reset messages only from that active iframe session. Result animations and rating form styling are supplied by the website, not by the uploaded game's CSS.

The bridge is installed automatically, but it cannot infer a win or loss from arbitrary game code. Each game must call the appropriate method at its real end-of-round condition. Games uploaded before this integration was deployed do not contain the injected bridge; re-upload those games to equip them automatically, or update their source to use the same reporting contract.



## Update permissions for visitor-uploaded games

A visitor can submit a game, preview their private copy, and delete their own submission. The upload page does not provide an edit or replacement-file control after submission. Contributors cannot change the saved game record or replace its uploaded HTML.

Only accounts listed in `private.moderation_admins` can update an existing `community_games` record. The moderator-only update policy is enforced by Supabase row-level security, not just by hiding a browser button. Moderators should update the existing row rather than insert a second one; keeping the same `community_games.id` preserves the guide URL `uploaded-game-<id>`. A moderator controls whether a changed upload remains approved or is returned to the pending queue.

Apply `supabase/migrations/20261217010000_restrict_uploaded_game_updates_to_moderators.sql` after the community-moderation migration. It removes contributor update access to their private library records, removes any old owner-update policies, and grants community-game updates only through the moderator allow-list. It does not grant contributors permission to approve or edit their own submissions.

Built-in games are different: update their source and help text in the site's main code, keeping the existing key in `game-catalogue.js`. The guide renderer updates the matching built-in guide in place. Built-in code changes do not enter the visitor-upload approval queue and do not create another guide unless a genuinely new catalogue key is introduced.
