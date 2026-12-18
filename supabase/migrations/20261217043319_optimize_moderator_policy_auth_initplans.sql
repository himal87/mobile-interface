-- Keep auth.jwt() in a scalar subquery so Postgres can evaluate the
-- anonymous-session check once per statement instead of once per candidate row.

drop policy if exists "Members and moderators submit posts according to role" on public.community_posts;
create policy "Members and moderators submit posts according to role"
on public.community_posts
for insert to authenticated
with check (
  (select auth.uid()) = user_id
  and not coalesce(((select auth.jwt())->>'is_anonymous')::boolean, false)
  and (
    (moderation_status = 'approved' and (select private.is_moderator()))
    or
    (moderation_status = 'pending' and not (select private.is_moderator()))
  )
);

drop policy if exists "Members and moderators submit comments according to role" on public.community_comments;
create policy "Members and moderators submit comments according to role"
on public.community_comments
for insert to authenticated
with check (
  (select auth.uid()) = user_id
  and not coalesce(((select auth.jwt())->>'is_anonymous')::boolean, false)
  and (
    (moderation_status = 'approved' and (select private.is_moderator()))
    or
    (moderation_status = 'pending' and not (select private.is_moderator()))
  )
  and exists (
    select 1
    from public.community_posts as p
    where p.id = post_id
      and p.moderation_status = 'approved'
  )
);

drop policy if exists "Members and moderators submit reviews according to role" on public.game_reviews;
create policy "Members and moderators submit reviews according to role"
on public.game_reviews
for insert to authenticated
with check (
  (select auth.uid()) = user_id
  and not coalesce(((select auth.jwt())->>'is_anonymous')::boolean, false)
  and (
    (moderation_status = 'approved' and (select private.is_moderator()))
    or
    (moderation_status = 'pending' and not (select private.is_moderator()))
  )
);
