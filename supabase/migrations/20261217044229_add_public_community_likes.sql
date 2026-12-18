-- Add safe, per-account likes for approved community posts and game reviews.
-- Individual like rows are never exposed to anon/authenticated clients; counts
-- and the current viewer's own like state are returned through an aggregate RPC.

create table if not exists public.community_post_likes (
  post_id uuid not null references public.community_posts(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (post_id, user_id)
);

create table if not exists public.game_review_likes (
  review_id uuid not null references public.game_reviews(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (review_id, user_id)
);

alter table public.community_post_likes enable row level security;
alter table public.game_review_likes enable row level security;

grant insert, delete on public.community_post_likes to authenticated;
grant insert, delete on public.game_review_likes to authenticated;

drop policy if exists "Signed-in members like approved posts" on public.community_post_likes;
create policy "Signed-in members like approved posts"
on public.community_post_likes
for insert to authenticated
with check (
  user_id = (select auth.uid())
  and not coalesce(((select auth.jwt())->>'is_anonymous')::boolean, false)
  and exists (
    select 1 from public.community_posts p
    where p.id = post_id and p.moderation_status = 'approved'
  )
);

drop policy if exists "Members remove their own post likes" on public.community_post_likes;
create policy "Members remove their own post likes"
on public.community_post_likes
for delete to authenticated
using (user_id = (select auth.uid()));

drop policy if exists "Signed-in members like approved reviews" on public.game_review_likes;
create policy "Signed-in members like approved reviews"
on public.game_review_likes
for insert to authenticated
with check (
  user_id = (select auth.uid())
  and not coalesce(((select auth.jwt())->>'is_anonymous')::boolean, false)
  and exists (
    select 1 from public.game_reviews r
    where r.id = review_id and r.moderation_status = 'approved'
  )
);

drop policy if exists "Members remove their own review likes" on public.game_review_likes;
create policy "Members remove their own review likes"
on public.game_review_likes
for delete to authenticated
using (user_id = (select auth.uid()));

create or replace function public.get_public_content_like_counts(
  content_type text,
  target_ids uuid[]
)
returns table(content_id uuid, like_count bigint, viewer_liked boolean)
language sql
stable
security definer
set search_path = ''
as $function$
  select p.id, count(l.user_id)::bigint,
         coalesce(bool_or(l.user_id = (select auth.uid())), false)
  from public.community_posts p
  left join public.community_post_likes l on l.post_id = p.id
  where content_type = 'post'
    and cardinality(coalesce(target_ids, '{}'::uuid[])) between 1 and 500
    and p.id = any(coalesce(target_ids, '{}'::uuid[]))
    and p.moderation_status = 'approved'
  group by p.id
  union all
  select r.id, count(l.user_id)::bigint,
         coalesce(bool_or(l.user_id = (select auth.uid())), false)
  from public.game_reviews r
  left join public.game_review_likes l on l.review_id = r.id
  where content_type = 'review'
    and cardinality(coalesce(target_ids, '{}'::uuid[])) between 1 and 500
    and r.id = any(coalesce(target_ids, '{}'::uuid[]))
    and r.moderation_status = 'approved'
  group by r.id;
$function$;

revoke all on function public.get_public_content_like_counts(text, uuid[]) from public;
grant execute on function public.get_public_content_like_counts(text, uuid[]) to anon, authenticated;

notify pgrst, 'reload schema';
