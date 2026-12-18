-- Keep the aggregate endpoint safe for public callers while keeping
-- SECURITY DEFINER implementation in the non-exposed private schema.

create or replace function private.get_public_content_like_counts(
  content_type text,
  target_ids uuid[]
)
returns table(content_id uuid, like_count bigint, viewer_liked boolean)
language sql
stable
security definer
set search_path = ''
as $function$
  select p.id as content_id,
         count(l.user_id)::bigint as like_count,
         coalesce(bool_or(l.user_id = (select auth.uid())), false) as viewer_liked
  from public.community_posts as p
  left join public.community_post_likes as l on l.post_id = p.id
  where content_type = 'post'
    and cardinality(coalesce(target_ids, '{}'::uuid[])) between 1 and 500
    and p.id = any(coalesce(target_ids, '{}'::uuid[]))
    and p.moderation_status = 'approved'
  group by p.id

  union all

  select r.id as content_id,
         count(l.user_id)::bigint as like_count,
         coalesce(bool_or(l.user_id = (select auth.uid())), false) as viewer_liked
  from public.game_reviews as r
  left join public.game_review_likes as l on l.review_id = r.id
  where content_type = 'review'
    and cardinality(coalesce(target_ids, '{}'::uuid[])) between 1 and 500
    and r.id = any(coalesce(target_ids, '{}'::uuid[]))
    and r.moderation_status = 'approved'
  group by r.id;
$function$;

revoke all on function public.get_public_content_like_counts(text, uuid[]) from public, anon, authenticated;
drop function if exists public.get_public_content_like_counts(text, uuid[]);

grant usage on schema private to anon, authenticated;
revoke all on function private.get_public_content_like_counts(text, uuid[]) from public;
grant execute on function private.get_public_content_like_counts(text, uuid[]) to anon, authenticated;

create or replace function public.get_public_content_like_counts(
  content_type text,
  target_ids uuid[]
)
returns table(content_id uuid, like_count bigint, viewer_liked boolean)
language sql
stable
security invoker
set search_path = ''
as $function$
  select * from private.get_public_content_like_counts(content_type, target_ids);
$function$;

revoke all on function public.get_public_content_like_counts(text, uuid[]) from public;
grant execute on function public.get_public_content_like_counts(text, uuid[]) to anon, authenticated;

notify pgrst, 'reload schema';
