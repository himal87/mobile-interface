-- Guide metadata for player-submitted games.
-- Existing uploads are retained; new uploads must include enough guide information.
-- The public guide page reads only rows that pass the existing moderation RLS policy.

alter table public.community_games
  add column if not exists guide_objective text not null default '',
  add column if not exists guide_controls text not null default '',
  add column if not exists guide_instructions text not null default '',
  add column if not exists guide_tips text not null default '';

create or replace function private.validate_community_game_guide()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if char_length(btrim(coalesce(new.guide_objective, ''))) < 10
     or char_length(coalesce(new.guide_objective, '')) > 500
     or char_length(btrim(coalesce(new.guide_controls, ''))) < 3
     or char_length(coalesce(new.guide_controls, '')) > 400
     or char_length(btrim(coalesce(new.guide_instructions, ''))) < 20
     or char_length(coalesce(new.guide_instructions, '')) > 2000
     or char_length(coalesce(new.guide_tips, '')) > 1000 then
    raise exception 'A complete game guide is required: provide an objective, controls and gameplay instructions within the published length limits.'
      using errcode = '23514';
  end if;
  return new;
end;
$$;

revoke all on function private.validate_community_game_guide() from public, anon, authenticated;

drop trigger if exists community_games_validate_guide on public.community_games;
create trigger community_games_validate_guide
  before insert on public.community_games
  for each row execute function private.validate_community_game_guide();

-- The guide details are public only for game rows made visible by the existing
-- moderation_status RLS policy. New uploads can insert these fields as signed-in users.
grant select (guide_objective, guide_controls, guide_instructions, guide_tips)
  on public.community_games to anon, authenticated;
grant insert (guide_objective, guide_controls, guide_instructions, guide_tips)
  on public.community_games to authenticated;

notify pgrst, 'reload schema';
