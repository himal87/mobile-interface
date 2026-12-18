# Online Games

A browser-based games collection hosted at **https://mobile.himalkoirala.com.np**.

## Main files

- `index.html` — homepage, game collection, game launchers, multiplayer interfaces and Community UI.
- `three-cup-shuffle.html` — standalone Three-Cup Shuffle game embedded by the homepage.
- `rift-runner.html` — original three-stage canvas platform adventure embedded by the homepage.
- `upload.html` — account sign-in, HTML game publishing, private library, preview and deletion.
- `supabase-config.js` — Supabase project URL and public publishable key.
- `upload-setup.sql` — private user game library and Storage bucket.
- `community-games-setup.sql` — public player-submitted game listings and Storage bucket.
- `community-social-setup.sql` — community posts, comments and game reviews.
- `UPLOAD_SETUP.md` — complete Supabase setup and deployment instructions.
- `CONTACT_SETUP.md` — deployment, private email routing and testing for the public contact form.
- `supabase/functions/contact-message/index.ts` — server-side contact form endpoint.
- `supabase/migrations/20261216191500_add_private_contact_messages.sql` — private contact message storage.

## Supabase setup

Follow [UPLOAD_SETUP.md](UPLOAD_SETUP.md). All three SQL files must be run in the documented order. Configure the Supabase project URL and publishable key in `supabase-config.js`.

Only a public publishable key belongs in browser code. Never commit a Supabase secret or `service_role` key.

## Current features

- Sixteen built-in browser games, including Rift Runner's three-stage platform adventure.
- Search, category filters and expandable game collection.
- Featured and popular game sections.
- Local game play and supported private multiplayer room flows.
- Three-Cup Shuffle with one-ball and two-ball modes.
- Community game publishing and public game listings.
- Community posts, comments, ratings and reviews.
- A private contact form for visitor questions, privacy requests and content reports. The recipient address is kept in server-side Supabase secrets.
- Email/password account sign-in and optional Google sign-in.

## Deployment

The repository is configured for the test subdomain `mobile.himalkoirala.com.np` using the root `CNAME` file. The homepage entry point is `index.html`.


## Public information and search indexing

- `privacy.html` — privacy notice for account, upload, community and enquiry data.
- `terms.html` — terms for use, public community contributions and game submissions.
- `game-guides.html` — original guides for all 16 built-in games plus guides loaded automatically for approved community uploads.
- `sitemap.xml` and `robots.txt` — public-page discovery for search crawlers.
- `ADSENSE_SETUP.md` — manual AdSense preparation, policy and launch checklist.

The upload/account utility page is marked `noindex,follow`. It is not included in the sitemap. Public user-submitted content still requires active review and moderation before ads should be displayed alongside it.


## Uploaded-game guides

New uploads collect an objective, controls and gameplay instructions, with optional tips. After moderator approval, the uploaded game and its guide appear automatically in the homepage collection and `game-guides.html`. The page loads approved guide records directly from Supabase; individual uploads do not require a code edit or website redeployment. Apply `supabase/migrations/20261216201500_add_uploaded_game_guide_details.sql` with the other migrations.

## Community moderation

- `moderation.html` is the no-index moderator dashboard.
- `supabase/migrations/20261216174500_add_community_moderation.sql` adds pre-publication review, report handling, moderator-only approval and private-first uploaded-game publishing.
- `MODERATION_SETUP.md` explains the one-time moderator allow-list setup and verification.
- New public contributions stay hidden until approved. The site owner must review reports and queues regularly.


## Search discovery (SEO)

- `robots.txt` allows public crawling and points crawlers to `sitemap.xml`.
- `sitemap.xml` lists indexable public pages. Upload and moderation utilities remain excluded.
- `games-like-poki.html` is an independent browser-game platform comparison.
- Public pages use canonical URLs and page-specific descriptions and social-sharing metadata.
