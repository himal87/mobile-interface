-- Publicly verify moderator authors for the community feed.
-- The caller supplies only author IDs already present in visible content. No
-- account email, profile data or private moderator table access is exposed.
create or replace function public.get_public_moderator_ids(target_user_ids uuid[])
returns table(user_id uuid)
language sql
stable
security definer
set search_path = ''
as $function$
  select m.user_id
  from private.moderation_admins as m
  where cardinality(coalesce(target_user_ids, '{}'::uuid[])) between 1 and 500
    and m.user_id = any(coalesce(target_user_ids, '{}'::uuid[]));
$function$;

revoke all on function public.get_public_moderator_ids(uuid[]) from public;
grant execute on function public.get_public_moderator_ids(uuid[]) to anon, authenticated;

notify pgrst, 'reload schema';
