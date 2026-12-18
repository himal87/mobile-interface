-- Permit trusted game ingestion paths to omit guide prose.
-- The website upload form continues asking for details, but other supported
-- importers can create a pending game row without inventing its instructions.
-- The existing community_games_validate_guide trigger calls this function.

create or replace function private.validate_community_game_guide()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if char_length(coalesce(new.guide_objective, '')) > 500
     or char_length(coalesce(new.guide_controls, '')) > 400
     or char_length(coalesce(new.guide_instructions, '')) > 2000
     or char_length(coalesce(new.guide_tips, '')) > 1000 then
    raise exception 'Game guide fields exceed their published maximum lengths.'
      using errcode = '23514';
  end if;
  return new;
end;
$$;

revoke all on function private.validate_community_game_guide() from public, anon, authenticated;
