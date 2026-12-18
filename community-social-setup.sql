-- Public reads. Only permanent, authenticated members can write.
create table if not exists public.community_posts (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references auth.users(id) on delete cascade,
 author_name text not null check (char_length(author_name) between 1 and 80),
 post_type text not null default 'post' check (post_type in ('post','question')),
 body text not null check (char_length(btrim(body)) between 1 and 1600),
 created_at timestamptz not null default now()
);
create table if not exists public.community_comments (
 id uuid primary key default gen_random_uuid(),
 post_id uuid not null references public.community_posts(id) on delete cascade,
 user_id uuid not null references auth.users(id) on delete cascade,
 author_name text not null check (char_length(author_name) between 1 and 80),
 body text not null check (char_length(btrim(body)) between 1 and 1000),
 created_at timestamptz not null default now()
);
create table if not exists public.game_reviews (
 id uuid primary key default gen_random_uuid(),
 game_id text not null check (char_length(btrim(game_id)) between 1 and 100),
 user_id uuid not null references auth.users(id) on delete cascade,
 author_name text not null check (char_length(author_name) between 1 and 80),
 rating smallint not null check (rating between 1 and 5),
 review text not null default '' check (char_length(review) <= 500),
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now(),
 unique (game_id,user_id)
);
create index if not exists community_posts_created_at_idx on public.community_posts(created_at desc);
create index if not exists community_comments_post_created_at_idx on public.community_comments(post_id,created_at asc);
create index if not exists game_reviews_game_created_at_idx on public.game_reviews(game_id,created_at desc);
alter table public.community_posts enable row level security;
alter table public.community_comments enable row level security;
alter table public.game_reviews enable row level security;
drop policy if exists "Anyone can read community posts" on public.community_posts;
create policy "Anyone can read community posts" on public.community_posts for select to anon,authenticated using (true);
drop policy if exists "Signed-in members can create posts" on public.community_posts;
create policy "Signed-in members can create posts" on public.community_posts for insert to authenticated with check ((select auth.uid())=user_id and not coalesce((select (auth.jwt()->>'is_anonymous')::boolean),false));
drop policy if exists "Authors can update their own posts" on public.community_posts;
create policy "Authors can update their own posts" on public.community_posts for update to authenticated using ((select auth.uid())=user_id and not coalesce((select (auth.jwt()->>'is_anonymous')::boolean),false)) with check ((select auth.uid())=user_id and not coalesce((select (auth.jwt()->>'is_anonymous')::boolean),false));
drop policy if exists "Authors can delete their own posts" on public.community_posts;
create policy "Authors can delete their own posts" on public.community_posts for delete to authenticated using ((select auth.uid())=user_id and not coalesce((select (auth.jwt()->>'is_anonymous')::boolean),false));
drop policy if exists "Anyone can read community comments" on public.community_comments;
create policy "Anyone can read community comments" on public.community_comments for select to anon,authenticated using (true);
drop policy if exists "Signed-in members can comment" on public.community_comments;
create policy "Signed-in members can comment" on public.community_comments for insert to authenticated with check ((select auth.uid())=user_id and not coalesce((select (auth.jwt()->>'is_anonymous')::boolean),false) and exists (select 1 from public.community_posts p where p.id=post_id));
drop policy if exists "Authors can update their own comments" on public.community_comments;
create policy "Authors can update their own comments" on public.community_comments for update to authenticated using ((select auth.uid())=user_id and not coalesce((select (auth.jwt()->>'is_anonymous')::boolean),false)) with check ((select auth.uid())=user_id and not coalesce((select (auth.jwt()->>'is_anonymous')::boolean),false));
drop policy if exists "Authors can delete their own comments" on public.community_comments;
create policy "Authors can delete their own comments" on public.community_comments for delete to authenticated using ((select auth.uid())=user_id and not coalesce((select (auth.jwt()->>'is_anonymous')::boolean),false));
drop policy if exists "Anyone can read game reviews" on public.game_reviews;
create policy "Anyone can read game reviews" on public.game_reviews for select to anon,authenticated using (true);
drop policy if exists "Signed-in members can add game reviews" on public.game_reviews;
create policy "Signed-in members can add game reviews" on public.game_reviews for insert to authenticated with check ((select auth.uid())=user_id and not coalesce((select (auth.jwt()->>'is_anonymous')::boolean),false));
drop policy if exists "Authors can update their own game reviews" on public.game_reviews;
create policy "Authors can update their own game reviews" on public.game_reviews for update to authenticated using ((select auth.uid())=user_id and not coalesce((select (auth.jwt()->>'is_anonymous')::boolean),false)) with check ((select auth.uid())=user_id and not coalesce((select (auth.jwt()->>'is_anonymous')::boolean),false));
drop policy if exists "Authors can delete their own game reviews" on public.game_reviews;
create policy "Authors can delete their own game reviews" on public.game_reviews for delete to authenticated using ((select auth.uid())=user_id and not coalesce((select (auth.jwt()->>'is_anonymous')::boolean),false));
revoke all on table public.community_posts,public.community_comments,public.game_reviews from anon,authenticated;
grant select on table public.community_posts,public.community_comments,public.game_reviews to anon,authenticated;
grant insert,update,delete on table public.community_posts,public.community_comments,public.game_reviews to authenticated;
notify pgrst,'reload schema';
