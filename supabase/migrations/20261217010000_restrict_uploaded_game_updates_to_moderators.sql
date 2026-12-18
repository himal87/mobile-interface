-- Visitor submissions are write-once for their contributors.
-- Only accounts in private.moderation_admins may update community game records.
-- Keep the community_games ID stable when a moderator changes an existing game's
-- metadata or source path so its Game Guides anchor does not duplicate.

-- Remove the owner-edit grants/policies introduced by the superseded experiment.
revoke update (title,description,storage_path,original_file_name,file_size)
  on public.user_games from authenticated;
drop policy if exists "Owners can update their own saved games" on public.user_games;

drop policy if exists "Owners can update their own uploaded games" on public.community_games;
drop policy if exists "Owners can remove their own community game files" on storage.objects;

-- Moderators need column privileges for controlled maintenance. RLS below means
-- ordinary authenticated contributors still cannot update these records.
grant update (title,description,storage_path,original_file_name,file_size,
              guide_objective,guide_controls,guide_instructions,guide_tips)
  on public.community_games to authenticated;

drop policy if exists "Moderators can update community games" on public.community_games;
create policy "Moderators can update community games"
  on public.community_games for update to authenticated
  using (private.is_moderator())
  with check (private.is_moderator());

notify pgrst,'reload schema';
