-- Allow registered moderators to publish their own posts, comments and reviews immediately.
-- Ordinary signed-in members still enter the pending moderation queue.
-- Uploaded community games are intentionally unchanged and still require approval.

create or replace function private.reset_content_to_pending()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
begin
  -- Keep moderator-authored content approved during edits and during the
  -- one-time backfill below. RLS still prevents ordinary users from changing
  -- the author UUID to a moderator account.
  if not private.is_moderator()
     and not exists (
       select 1
       from private.moderation_admins as m
       where m.user_id = new.user_id
     ) then
    new.moderation_status := 'pending';
    new.moderation_reason := null;
    new.moderated_at := null;
    new.moderated_by := null;
  end if;
  return new;
end;
$function$;

revoke all on function private.reset_content_to_pending() from public, anon, authenticated;

drop policy if exists "Members submit posts pending review" on public.community_posts;
create policy "Members and moderators submit posts according to role"
on public.community_posts
for insert to authenticated
with check (
  (select auth.uid()) = user_id
  and not coalesce((select (auth.jwt()->>'is_anonymous')::boolean), false)
  and (
    (moderation_status = 'approved' and (select private.is_moderator()))
    or
    (moderation_status = 'pending' and not (select private.is_moderator()))
  )
);

drop policy if exists "Members submit comments pending review" on public.community_comments;
create policy "Members and moderators submit comments according to role"
on public.community_comments
for insert to authenticated
with check (
  (select auth.uid()) = user_id
  and not coalesce((select (auth.jwt()->>'is_anonymous')::boolean), false)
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

drop policy if exists "Members submit reviews pending review" on public.game_reviews;
create policy "Members and moderators submit reviews according to role"
on public.game_reviews
for insert to authenticated
with check (
  (select auth.uid()) = user_id
  and not coalesce((select (auth.jwt()->>'is_anonymous')::boolean), false)
  and (
    (moderation_status = 'approved' and (select private.is_moderator()))
    or
    (moderation_status = 'pending' and not (select private.is_moderator()))
  )
);

-- Publish the moderator's already-pending community activity as well.
update public.community_posts as p
set moderation_status = 'approved',
    moderation_reason = null,
    moderated_at = coalesce(p.moderated_at, now()),
    moderated_by = coalesce(p.moderated_by, p.user_id)
where p.moderation_status = 'pending'
  and exists (
    select 1 from private.moderation_admins as m where m.user_id = p.user_id
  );

update public.community_comments as c
set moderation_status = 'approved',
    moderation_reason = null,
    moderated_at = coalesce(c.moderated_at, now()),
    moderated_by = coalesce(c.moderated_by, c.user_id)
where c.moderation_status = 'pending'
  and exists (
    select 1 from private.moderation_admins as m where m.user_id = c.user_id
  );

update public.game_reviews as r
set moderation_status = 'approved',
    moderation_reason = null,
    moderated_at = coalesce(r.moderated_at, now()),
    moderated_by = coalesce(r.moderated_by, r.user_id)
where r.moderation_status = 'pending'
  and exists (
    select 1 from private.moderation_admins as m where m.user_id = r.user_id
  );

notify pgrst, 'reload schema';
