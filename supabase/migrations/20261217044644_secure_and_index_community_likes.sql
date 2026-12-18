-- Like rows are writable by their owner only. Do not expose individual
-- liker IDs through the Data API; public counts use the approved-content RPC.

revoke select on public.community_post_likes from public, anon, authenticated;
revoke select on public.game_review_likes from public, anon, authenticated;

create index if not exists community_post_likes_user_id_idx
  on public.community_post_likes(user_id);
create index if not exists game_review_likes_user_id_idx
  on public.game_review_likes(user_id);

notify pgrst, 'reload schema';
