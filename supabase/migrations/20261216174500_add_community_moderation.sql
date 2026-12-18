-- AdSense-readiness moderation workflow.
-- Apply this migration to Supabase only after reviewing it.
-- New community submissions remain pending until a moderator approves them.

create schema if not exists private;
revoke all on schema private from public;
grant usage on schema private to anon, authenticated;

create table if not exists private.moderation_admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table private.moderation_admins enable row level security;
revoke all on private.moderation_admins from public, anon, authenticated;

create or replace function private.is_moderator()
returns boolean language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from private.moderation_admins m
    where m.user_id = (select auth.uid())
  );
$$;
revoke all on function private.is_moderator() from public;
grant execute on function private.is_moderator() to anon, authenticated;

create or replace function public.is_current_user_moderator()
returns boolean language sql stable set search_path = ''
as $$ select private.is_moderator(); $$;
revoke all on function public.is_current_user_moderator() from public, anon;
grant execute on function public.is_current_user_moderator() to authenticated;

alter table public.community_posts
  add column if not exists moderation_status text not null default 'pending',
  add column if not exists moderation_reason text,
  add column if not exists moderated_at timestamptz,
  add column if not exists moderated_by uuid references auth.users(id);
alter table public.community_comments
  add column if not exists moderation_status text not null default 'pending',
  add column if not exists moderation_reason text,
  add column if not exists moderated_at timestamptz,
  add column if not exists moderated_by uuid references auth.users(id);
alter table public.game_reviews
  add column if not exists moderation_status text not null default 'pending',
  add column if not exists moderation_reason text,
  add column if not exists moderated_at timestamptz,
  add column if not exists moderated_by uuid references auth.users(id);
alter table public.community_games
  add column if not exists moderation_status text not null default 'pending',
  add column if not exists moderation_reason text,
  add column if not exists moderated_at timestamptz,
  add column if not exists moderated_by uuid references auth.users(id);

alter table public.community_posts add constraint community_posts_moderation_status_check check (moderation_status in ('pending','approved','rejected','removed'));
alter table public.community_comments add constraint community_comments_moderation_status_check check (moderation_status in ('pending','approved','rejected','removed'));
alter table public.game_reviews add constraint game_reviews_moderation_status_check check (moderation_status in ('pending','approved','rejected','removed'));
alter table public.community_games add constraint community_games_moderation_status_check check (moderation_status in ('pending','approved','rejected','removed'));

create index if not exists community_posts_moderation_idx on public.community_posts(moderation_status,created_at desc);
create index if not exists community_comments_moderation_idx on public.community_comments(moderation_status,created_at desc);
create index if not exists game_reviews_moderation_idx on public.game_reviews(moderation_status,created_at desc);
create index if not exists community_games_moderation_idx on public.community_games(moderation_status,created_at desc);

create table if not exists public.content_reports (
 id uuid primary key default gen_random_uuid(),
 content_type text not null check (content_type in ('post','comment','review','game')),
 content_id uuid not null,
 content_label text not null default '',
 reason text not null check (char_length(btrim(reason)) between 3 and 120),
 details text not null default '' check (char_length(details) <= 1500),
 reporter_user_id uuid references auth.users(id) on delete set null,
 status text not null default 'pending' check (status in ('pending','investigating','resolved','dismissed')),
 created_at timestamptz not null default now(),
 reviewed_at timestamptz,
 reviewed_by uuid references auth.users(id)
);
create index if not exists content_reports_status_created_idx on public.content_reports(status,created_at desc);
alter table public.content_reports enable row level security;
revoke all on public.content_reports from public,anon,authenticated;
grant insert (content_type,content_id,content_label,reason,details,reporter_user_id) on public.content_reports to anon,authenticated;
grant select,update on public.content_reports to authenticated;
create policy "Anyone can report community content" on public.content_reports
 for insert to anon,authenticated
 with check (reporter_user_id is null or reporter_user_id=(select auth.uid()));
create policy "Moderators can read content reports" on public.content_reports
 for select to authenticated using (private.is_moderator());
create policy "Moderators can update content reports" on public.content_reports
 for update to authenticated using (private.is_moderator()) with check (private.is_moderator());

create or replace function private.reset_content_to_pending()
returns trigger language plpgsql security definer set search_path = ''
as $$
begin
 if not private.is_moderator() then
  new.moderation_status := 'pending';
  new.moderation_reason := null;
  new.moderated_at := null;
  new.moderated_by := null;
 end if;
 return new;
end;
$$;
revoke all on function private.reset_content_to_pending() from public,anon,authenticated;
create trigger community_posts_reset_moderation before update on public.community_posts for each row execute function private.reset_content_to_pending();
create trigger community_comments_reset_moderation before update on public.community_comments for each row execute function private.reset_content_to_pending();
create trigger game_reviews_reset_moderation before update on public.game_reviews for each row execute function private.reset_content_to_pending();
create trigger community_games_reset_moderation before update on public.community_games for each row execute function private.reset_content_to_pending();

drop policy if exists "Anyone can read community posts" on public.community_posts;
create policy "Approved posts and own pending posts are visible" on public.community_posts
 for select to anon,authenticated using (moderation_status='approved' or user_id=(select auth.uid()) or private.is_moderator());
drop policy if exists "Anyone can read community comments" on public.community_comments;
create policy "Approved comments and own pending comments are visible" on public.community_comments
 for select to anon,authenticated using (moderation_status='approved' or user_id=(select auth.uid()) or private.is_moderator());
drop policy if exists "Anyone can read game reviews" on public.game_reviews;
create policy "Approved reviews and own pending reviews are visible" on public.game_reviews
 for select to anon,authenticated using (moderation_status='approved' or user_id=(select auth.uid()) or private.is_moderator());
drop policy if exists "Public can view community games" on public.community_games;
create policy "Approved games and own pending games are visible" on public.community_games
 for select to anon,authenticated using (moderation_status='approved' or user_id=(select auth.uid()) or private.is_moderator());

drop policy if exists "Signed-in members can create posts" on public.community_posts;
create policy "Members submit posts pending review" on public.community_posts
 for insert to authenticated with check ((select auth.uid())=user_id and moderation_status='pending' and not coalesce((select (auth.jwt()->>'is_anonymous')::boolean),false));
drop policy if exists "Signed-in members can comment" on public.community_comments;
create policy "Members submit comments pending review" on public.community_comments
 for insert to authenticated with check ((select auth.uid())=user_id and moderation_status='pending' and not coalesce((select (auth.jwt()->>'is_anonymous')::boolean),false)
 and exists(select 1 from public.community_posts p where p.id=post_id and p.moderation_status='approved'));
drop policy if exists "Signed-in members can add game reviews" on public.game_reviews;
create policy "Members submit reviews pending review" on public.game_reviews
 for insert to authenticated with check ((select auth.uid())=user_id and moderation_status='pending' and not coalesce((select (auth.jwt()->>'is_anonymous')::boolean),false));
drop policy if exists "Users can publish their own games" on public.community_games;
create policy "Members submit games pending review" on public.community_games
 for insert to authenticated with check ((select auth.uid())=user_id and moderation_status='pending');

drop policy if exists "Authors can update their own posts" on public.community_posts;
create policy "Authors and moderators can update posts" on public.community_posts
 for update to authenticated using ((select auth.uid())=user_id or private.is_moderator())
 with check (private.is_moderator() or ((select auth.uid())=user_id and moderation_status='pending'));
drop policy if exists "Authors can update their own comments" on public.community_comments;
create policy "Authors and moderators can update comments" on public.community_comments
 for update to authenticated using ((select auth.uid())=user_id or private.is_moderator())
 with check (private.is_moderator() or ((select auth.uid())=user_id and moderation_status='pending'));
drop policy if exists "Authors can update their own game reviews" on public.game_reviews;
create policy "Authors and moderators can update reviews" on public.game_reviews
 for update to authenticated using ((select auth.uid())=user_id or private.is_moderator())
 with check (private.is_moderator() or ((select auth.uid())=user_id and moderation_status='pending'));
create policy "Moderators can update community games" on public.community_games
 for update to authenticated using (private.is_moderator()) with check (private.is_moderator());

drop policy if exists "Authors can delete their own posts" on public.community_posts;
create policy "Authors or moderators can delete posts" on public.community_posts
 for delete to authenticated using ((select auth.uid())=user_id or private.is_moderator());
drop policy if exists "Authors can delete their own comments" on public.community_comments;
create policy "Authors or moderators can delete comments" on public.community_comments
 for delete to authenticated using ((select auth.uid())=user_id or private.is_moderator());
drop policy if exists "Authors can delete their own game reviews" on public.game_reviews;
create policy "Authors or moderators can delete reviews" on public.game_reviews
 for delete to authenticated using ((select auth.uid())=user_id or private.is_moderator());
drop policy if exists "Users can remove their own published games" on public.community_games;
create policy "Authors or moderators can delete community games" on public.community_games
 for delete to authenticated using ((select auth.uid())=user_id or private.is_moderator());

-- The existing public game table grants only selected columns. Add moderation
-- metadata to authenticated reads, without exposing private file names to anon.
grant select (moderation_status,moderation_reason,moderated_at,moderated_by,original_file_name,user_id) on public.community_games to authenticated;
grant select (moderation_status) on public.community_games to anon;
grant update (moderation_status,moderation_reason,moderated_at,moderated_by) on public.community_games to authenticated;

-- Admins alone may copy reviewed HTML into the public bucket. The private source
-- remains in user-games until the owner deletes it.
drop policy if exists "Community games: users upload to own folder" on storage.objects;
create policy "Moderators publish reviewed community games" on storage.objects
 for insert to authenticated with check (bucket_id='community-games' and private.is_moderator());
create policy "Moderators remove public community game files" on storage.objects
 for delete to authenticated using (bucket_id='community-games' and private.is_moderator());
create policy "Moderators can read private game uploads" on storage.objects
 for select to authenticated using (bucket_id='user-games' and private.is_moderator());

notify pgrst,'reload schema';

-- After applying this migration, add the owner's Auth user UUID to
-- private.moderation_admins using the SQL in MODERATION_SETUP.md.
