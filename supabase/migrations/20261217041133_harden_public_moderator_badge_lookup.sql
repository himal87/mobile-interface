-- Keep the privileged read inside the non-exposed private schema.
create or replace function private.get_public_moderator_ids(target_user_ids uuid[])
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

revoke all on function private.get_public_moderator_ids(uuid[]) from public;
grant execute on function private.get_public_moderator_ids(uuid[]) to anon, authenticated;

-- The exposed RPC is invoker-only and delegates to the narrowly scoped helper.
create or replace function public.get_public_moderator_ids(target_user_ids uuid[])
returns table(user_id uuid)
language sql
stable
security invoker
set search_path = ''
as $function$
  select result.user_id
  from private.get_public_moderator_ids(target_user_ids) as result;
$function$;

revoke all on function public.get_public_moderator_ids(uuid[]) from public;
grant execute on function public.get_public_moderator_ids(uuid[]) to anon, authenticated;

notify pgrst, 'reload schema';
