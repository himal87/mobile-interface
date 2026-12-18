-- Online Games: private user game library
-- Run this entire file in the Supabase SQL Editor after creating your project.
-- Every user can read, upload and delete only their own game files.

create extension if not exists pgcrypto;

create table if not exists public.user_games (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null check (char_length(title) between 1 and 60),
  description text not null default '' check (char_length(description) <= 240),
  storage_path text not null unique,
  original_file_name text not null,
  file_size bigint not null check (file_size > 0 and file_size <= 5242880),
  created_at timestamptz not null default now()
);

create index if not exists user_games_user_created_idx
  on public.user_games (user_id, created_at desc);

alter table public.user_games enable row level security;
revoke all on table public.user_games from anon;
grant select, insert, delete on table public.user_games to authenticated;
revoke update (title,description,storage_path,original_file_name,file_size) on table public.user_games from authenticated;

drop policy if exists "Users can read their own games" on public.user_games;
create policy "Users can read their own games"
  on public.user_games for select to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "Users can add their own games" on public.user_games;
create policy "Users can add their own games"
  on public.user_games for insert to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "Users can delete their own games" on public.user_games;
create policy "Users can delete their own games"
  on public.user_games for delete to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "Owners can update their own saved games" on public.user_games;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('user-games', 'user-games', false, 5242880, array['text/html', 'application/xhtml+xml'])
on conflict (id) do update
set public = false,
    file_size_limit = 5242880,
    allowed_mime_types = array['text/html', 'application/xhtml+xml'];

drop policy if exists "Users can upload games to their folder" on storage.objects;
create policy "Users can upload games to their folder"
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'user-games'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );

drop policy if exists "Users can view games in their folder" on storage.objects;
create policy "Users can view games in their folder"
  on storage.objects for select to authenticated
  using (
    bucket_id = 'user-games'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );

drop policy if exists "Users can delete games in their folder" on storage.objects;
create policy "Users can delete games in their folder"
  on storage.objects for delete to authenticated
  using (
    bucket_id = 'user-games'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );
