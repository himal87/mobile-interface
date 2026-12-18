-- Public user-submitted games for the Online Games All Games collection.
-- Owner-authored games remain the static cards in index.html and are rendered first.
-- User uploads are duplicated into a separate public bucket; the existing user-games
-- bucket remains private and continues to power each user's private library.

create table if not exists public.community_games (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null check (char_length(title) between 1 and 60),
  description text not null default '' check (char_length(description) <= 240),
  storage_path text not null unique,
  original_file_name text not null,
  file_size bigint not null check (file_size > 0 and file_size <= 5242880),
  created_at timestamptz not null default now()
);

create index if not exists community_games_created_at_idx
  on public.community_games (created_at desc);

alter table public.community_games enable row level security;

drop policy if exists "Public can view community games" on public.community_games;
create policy "Public can view community games"
  on public.community_games
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Users can publish their own games" on public.community_games;
create policy "Users can publish their own games"
  on public.community_games
  for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "Users can remove their own published games" on public.community_games;
create policy "Users can remove their own published games"
  on public.community_games
  for delete
  to authenticated
  using ((select auth.uid()) = user_id);

-- Limit browser-visible metadata to fields needed by the public games listing.
revoke all on table public.community_games from anon, authenticated;
grant select (id, title, description, storage_path, file_size, created_at)
  on table public.community_games to anon, authenticated;
grant insert (user_id, title, description, storage_path, original_file_name, file_size)
  on table public.community_games to authenticated;
grant delete on table public.community_games to authenticated;

-- Public read is intentionally limited to this separate community bucket.
-- The original user-games bucket remains private.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('community-games', 'community-games', true, 5242880, array['text/html', 'application/xhtml+xml'])
on conflict (id) do update
set public = excluded.public,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Community games: users upload to own folder" on storage.objects;
create policy "Community games: users upload to own folder"
  on storage.objects
  for insert
  to authenticated
  with check (
    bucket_id = 'community-games'
    and (storage.foldername(name))[1] = (select auth.uid()::text)
  );

drop policy if exists "Community games: users delete own files" on storage.objects;
create policy "Community games: users delete own files"
  on storage.objects
  for delete
  to authenticated
  using (
    bucket_id = 'community-games'
    and (storage.foldername(name))[1] = (select auth.uid()::text)
  );

notify pgrst, 'reload schema';
