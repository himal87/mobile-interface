'use strict';

const fs = require('node:fs');
const path = require('node:path');
const catalogue = require(path.join(__dirname, '..', 'game-catalogue.js'));
const root = path.join(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const catalogueSource = read('game-catalogue.js');
const indexHtml = read('index.html');
const guideHtml = read('game-guides.html');
const riftRunnerHtml = read('rift-runner.html');
const riftRunnerProjectHtml = read('rift-runner-project/index.html');
const riftRunnerProjectCss = read('rift-runner-project/styles.css');
const riftRunnerHostBridge = read('rift-runner-project/host-bridge.js');
const riftRunnerGameScene = read('rift-runner-project/src/scenes/GameScene.ts');
const riftRunnerBundle = read('rift-runner-project/dist/bundle.js');
const riftRunnerLevels = read('rift-runner-project/src/levels.ts');
const riftRunnerWorlds = read('rift-runner-project/src/worlds.ts');
const uploadHtml = read('upload.html');
const moderationHtml = read('moderation.html');
const uploadDocs = read('UPLOAD_SETUP.md');
const moderationDocs = read('MODERATION_SETUP.md');
const uploadSetup = read('upload-setup.sql');
const guideRefreshWorkflow = read('.github/workflows/validate-game-catalogue.yml');
const updatePermissionsMigration = read('supabase/migrations/20261217010000_restrict_uploaded_game_updates_to_moderators.sql');
const guideBaseMigration = read('supabase/migrations/20261216201500_add_uploaded_game_guide_details.sql');
const guideFollowupMigration = read('supabase/migrations/20261217000000_allow_optional_community_game_guide_text.sql');
const moderatorBadgeMigration = read('supabase/migrations/20261217041040_add_public_moderator_badge_lookup.sql');
const moderatorBadgeHardeningMigration = read('supabase/migrations/20261217041133_harden_public_moderator_badge_lookup.sql');
const moderatorSubmissionPolicyMigration = read('supabase/migrations/20261217043127_publish_moderator_authored_content.sql');
const moderatorPolicyInitplanMigration = read('supabase/migrations/20261217043319_optimize_moderator_policy_auth_initplans.sql');
const communityActivityPageHtml = read('community.html');
const communityLikesMigration = read('supabase/migrations/20261217044229_add_public_community_likes.sql');
const communityLikesPrivateMigration = read('supabase/migrations/20261217044254_move_community_likes_aggregate_to_private.sql');
const communityLikesSecurityMigration = read('supabase/migrations/20261217044644_secure_and_index_community_likes.sql');

const cardIds = [...indexHtml.matchAll(/<article class="game-card"[^>]*data-id="([^"]+)"/g)]
  .map((match) => match[1]);
const duplicateIds = cardIds.filter((id, index) => cardIds.indexOf(id) !== index);
const missing = cardIds.filter((id) => !catalogue[id]);
const unreferenced = Object.keys(catalogue).filter((id) => !cardIds.includes(id));
const targetTapHasCard =
  indexHtml.includes('data-id="targettap"') &&
  indexHtml.includes('09 / REFLEX') &&
  cardIds.indexOf('targettap') === 8;
const targetTapHasPlayableRenderer =
  indexHtml.includes('function renderTargetTap()') &&
  indexHtml.includes("gameDifficulty==='unlimited'") &&
  indexHtml.includes('function stopUnlimitedRun()') &&
  indexHtml.includes('function finishUnlimitedAfterDanger()') &&
  indexHtml.includes('TARGETS HIT') &&
  indexHtml.includes('TIME ELAPSED') &&
  indexHtml.includes('maxActive:10+Math.round(16*fastRamp)') &&
  indexHtml.includes('dangerChance:Math.min(.62') &&
  indexHtml.includes('if(!isUnlimited&&score>=goal)') &&
  indexHtml.includes("if(isUnlimited){elapsedSeconds++;updateHud();return;}") &&
  indexHtml.includes('requestAnimationFrame(frame)') &&
  indexHtml.includes('targettap:renderTargetTap') &&
  indexHtml.includes("if(!gameInfo.targettap)") &&
  indexHtml.includes("openGame('targettap')") &&
  indexHtml.includes('role="button" tabindex="0"');
const riftRunnerHasCard =
  indexHtml.includes('data-id="rift"') &&
  indexHtml.includes('10 / ADVENTURE') &&
  cardIds.indexOf('rift') === 9;
const riftRunnerHasRenderer =
  indexHtml.includes('function renderRiftRunner()') &&
  indexHtml.includes('rift:renderRiftRunner') &&
  indexHtml.includes("frame.src='rift-runner-project/index.html?difficulty='+encodeURIComponent(gameDifficulty||'medium')+'&autostart=1'") &&
  indexHtml.includes("data.channel!=='himal-arcade-rift-runner'") &&
  indexHtml.includes("data.action==='run-start'");
const riftRunnerPageIsComplete =
  riftRunnerProjectHtml.includes('id="canvas-mount"') &&
  riftRunnerProjectHtml.includes('src="dist/bundle.js"') &&
  riftRunnerProjectHtml.includes('src="host-bridge.js"') &&
  riftRunnerProjectHtml.includes('href="styles.css"') &&
  riftRunnerProjectCss.includes('#screen-levels') &&
  riftRunnerProjectCss.includes('#btn-levels') &&
  riftRunnerLevels.includes('world: 3') &&
  riftRunnerLevels.includes("subtitle: 'Himal World'") &&
  riftRunnerWorlds.includes("name: 'HIMAL WORLD'") &&
  riftRunnerProjectHtml.includes('id="btn-next-level"') &&
  riftRunnerProjectHtml.includes('id="btn-retry"') &&
  riftRunnerProjectHtml.includes('id="btn-pause-hud"');
const riftRunnerGuideIsComplete =
  Boolean(catalogue.rift && catalogue.rift.guide) &&
  catalogue.rift.guide.order === 10 &&
  catalogue.rift.guide.anchor === 'rift-runner' &&
  catalogue.rift.guide.howToPlay.length >= 5 &&
  catalogue.rift.guide.objective.includes('15 levels') &&
  catalogue.rift.guide.objective.includes('three lives');
const riftRunnerInternalLevelSelectIsRemoved =
  riftRunnerProjectCss.includes('#btn-levels') &&
  riftRunnerProjectCss.includes('#screen-levels') &&
  riftRunnerHostBridge.includes("classList.add('hide-level-select')") &&
  riftRunnerHostBridge.includes("classList.add('embedded-game')") &&
  !riftRunnerProjectHtml.includes('autostart=0');
const riftRunnerHostBridgeIsComplete =
  riftRunnerHostBridge.includes('game.startLevel(1, difficulty)') &&
  riftRunnerHostBridge.includes("channel: 'himal-arcade-rift-runner'") &&
  riftRunnerHostBridge.includes("post('run-start'") &&
  riftRunnerHostBridge.includes("post('result'") &&
  riftRunnerHostBridge.includes("channel: 'himal-arcade-navigation'") &&
  riftRunnerHostBridge.includes("action: 'frame-back'") &&
  riftRunnerHostBridge.includes("data.type !== 'himal-game-fullscreen'") &&
  riftRunnerHostBridge.includes("post('chrome-reveal')") &&
  riftRunnerHostBridge.includes("post('chrome-hide')");
const riftRunnerLandscapeModeIsEnforced =
  indexHtml.includes("function isTouchDeviceViewport()") &&
  indexHtml.includes("if(isPhoneViewport()&&isTouchDeviceViewport()&&!gameFullscreenActive") &&
  indexHtml.includes("(activeGame==='ludo'||activeGame==='stickman')") &&
  indexHtml.includes("isTouchDeviceViewport()&&activeGame==='rift'") &&
  indexHtml.includes('id="rift-runner-landscape-immersive"') &&
  indexHtml.includes('window.visualViewport') &&
  indexHtml.includes('--rift-mobile-width') &&
  indexHtml.includes('--rift-mobile-height') &&
  indexHtml.includes('position:fixed!important;top:0!important;left:0!important;right:auto!important;bottom:auto!important;') &&
  indexHtml.includes("gameWindow.classList.toggle('rift-landscape-fullscreen',riftLandscapeFullscreen)") &&
  indexHtml.includes("type:'himal-game-viewport'") &&
  indexHtml.includes("data.action==='chrome-reveal'") &&
  riftRunnerProjectHtml.includes('id="rift-landscape-guard"') &&
  riftRunnerProjectHtml.includes('(orientation:portrait)') &&
  riftRunnerProjectHtml.includes('Rotate your device sideways to continue playing Rift Runner.');
const riftRunnerViewportFitsPhone =
  riftRunnerProjectCss.includes('width: 100%;') &&
  riftRunnerProjectCss.includes('height: 100%;') &&
  !riftRunnerProjectCss.includes('html.embedded-game #game-root {\n  min-height: 100dvh;') &&
  riftRunnerHostBridge.includes("data.type === 'himal-game-viewport'") &&
  riftRunnerHostBridge.includes("new Event('resize')");
const riftRunnerPlayerIsHighlighted =
  riftRunnerGameScene.includes('private playerGlowSprite!') &&
  riftRunnerGameScene.includes('.setTintFill(0x42dfff)') &&
  riftRunnerGameScene.includes('this.playerGlowSprite.setScale(sx * 1.13, sy * 1.13)') &&
  riftRunnerGameScene.includes('this.playerSprite.setAlpha(1)') &&
  riftRunnerBundle.includes('this.playerGlowSprite') &&
  riftRunnerBundle.includes('this.playerGlowSprite.setAlpha');
const riftRunnerStaticGuideFallbackExists =
  guideHtml.includes('id="rift-runner" data-built-in-guide-id="rift"') &&
  guideHtml.includes('Rift Runner') &&
  guideHtml.includes('Himal World') &&
  guideHtml.includes('PLAY RIFT RUNNER');
const riftRunnerInputLifecycleIsComplete =
  riftRunnerHostBridge.includes("state.screen === 'gameover'") &&
  riftRunnerHostBridge.includes("state.screen === 'campaign_victory'") &&
  riftRunnerHostBridge.includes("previous.screen === 'title'") &&
  indexHtml.includes("data.action==='run-start'") &&
  indexHtml.includes("data.action==='result'");
const riftRunnerSlotTenOrderIsComplete =
  cardIds.indexOf('rift') === 9 &&
  cardIds.indexOf('targettap') === 8 &&
  cardIds.indexOf('word') === 10 &&
  catalogue.space.guide.order === 11 &&
  catalogue['2048'].guide.order === 12 &&
  catalogue.memory.guide.order === 13 &&
  catalogue.reaction.guide.order === 14 &&
  catalogue.simon.guide.order === 15 &&
  catalogue.stickman.guide.order === 16;

const targetTapGuideHasRuntimeFallback =
  guideHtml.includes("if(!catalogue.targettap)") &&
  guideHtml.includes("anchor:'target-tap'") &&
  guideHtml.includes('no target quota or time-based loss is shown');
const catalogueAssetsUseSameFreshVersion =
  indexHtml.includes("document.write('<script src=\"game-catalogue.js?v=' + Date.now()") &&
  guideHtml.includes("document.write('<script src=\"game-catalogue.js?v=' + Date.now()");
const homepageGameCountsMatchCards =
  indexHtml.includes('id="heroGameCount">' + cardIds.length + '</strong>') &&
  indexHtml.includes('id="headerGameCount">' + cardIds.length + '</strong>') &&
  indexHtml.includes('Play ' + cardIds.length + ' Games') &&
  indexHtml.includes(cardIds.length + ' built-in games') &&
  indexHtml.includes("querySelectorAll('#gameGrid .game-card[data-id]')");
const targetTapHasAutomaticGuide =
  Boolean(catalogue.targettap && catalogue.targettap.guide) &&
  catalogue.targettap.guide.order === 9 && cardIds.indexOf('targettap') === 8 &&
  catalogue.targettap.guide.anchor === 'target-tap' &&
  guideHtml.includes('Object.entries(catalogue)') &&
  indexHtml.includes("link.href='/game-guides.html#'+encodeURIComponent(anchor)");

const invalid = Object.entries(catalogue)
  .filter(([id, game]) => !game || !game.title || !game.help || !Array.isArray(game.keys))
  .map(([id]) => id);

const homepageCommunityFeedIsPaginated =
  indexHtml.includes("publicGamesClient.from('community_games')") &&
  indexHtml.includes(".eq('moderation_status','approved')") &&
  indexHtml.includes(".range(offset,offset+PAGE_SIZE-1)");

const guidePageUsesCatalogue =
  guideHtml.includes('game-catalogue.js') &&
  guideHtml.includes('Object.entries(catalogue)') &&
  guideHtml.includes('builtInGuideList');

const bothPagesFetchFreshGuideMetadata =
  indexHtml.includes('document.write(') &&
  guideHtml.includes('document.write(') &&
  indexHtml.includes("game-catalogue.js?v=' + Date.now()") &&
  guideHtml.includes("game-catalogue.js?v=' + Date.now()");

const catalogueValidationRunsForAppAndGuideChanges =
  guideRefreshWorkflow.includes("      - 'index.html'") &&
  guideRefreshWorkflow.includes("      - 'game-catalogue.js'") &&
  guideRefreshWorkflow.includes("      - 'game-guides.html'") &&
  guideRefreshWorkflow.includes('node scripts/validate-game-catalogue.js');

const communityGuidesRemainDynamic =
  guideHtml.includes(".from('community_games')") &&
  guideHtml.includes(".eq('moderation_status','approved')") &&
  guideHtml.includes(".range(offset,offset+PAGE_SIZE-1)") &&
  guideHtml.includes('const PAGE_SIZE=200;') &&
  !guideHtml.includes('.limit(500)');

const homepageApprovedCommunityGuideLinksAreDynamic =
  indexHtml.includes("function renderCommunityGuideShortcuts(games)") &&
  indexHtml.includes("$('#gameGuides .guide-promo-links')") &&
  indexHtml.includes("link.href='/game-guides.html#uploaded-game-'+encodeURIComponent(game.id)") &&
  indexHtml.includes("link.dataset.communityGuideLink=game.id") &&
  indexHtml.includes("guideLinks.appendChild(link)") &&
  indexHtml.includes("renderCommunityGuideShortcuts(data);") &&
  indexHtml.indexOf("renderCommunityGuideShortcuts(data);") < indexHtml.indexOf("const grid=$('#gameGrid');", indexHtml.indexOf("async function loadCommunityGames")) &&
  indexHtml.includes("grid.querySelectorAll('.community-game-card').forEach(card=>card.remove())") &&
  indexHtml.includes("card.dataset.communityGameId=String(game.id)");

const moderatorAuthorBadgesAreServerVerified =
  indexHtml.includes("function loadPublicAdminIds(userIds)") &&
  indexHtml.includes("ids.slice(i,i+500)") &&
  indexHtml.includes("Promise.all(chunks.map(target_user_ids=>publicGamesClient.rpc('get_public_moderator_ids',{target_user_ids})))") &&
  indexHtml.includes("publicGamesClient.rpc('get_public_moderator_ids'") &&
  indexHtml.includes("function communityAuthorMarkup(name,userId,adminIds)") &&
  indexHtml.includes('community-admin-badge') &&
  indexHtml.includes("communityAuthorMarkup(item.author_name,item.user_id,adminIds)") &&
  indexHtml.includes("communityAuthorMarkup(r.author_name,r.user_id,adminIds)") &&
  communityActivityPageHtml.includes("async function lookupModerators(ids)") &&
  communityActivityPageHtml.includes("client.rpc('get_public_moderator_ids'") &&
  communityActivityPageHtml.includes("authorMarkup(p.author_name,p.user_id,moderators)") &&
  communityActivityPageHtml.includes("authorMarkup(c.author_name,c.user_id,moderators)") &&
  communityActivityPageHtml.includes("authorMarkup(r.author_name,r.user_id,moderators)") &&
  communityActivityPageHtml.includes("moderator-badge") &&
  moderatorBadgeMigration.includes('security definer') &&
  moderatorBadgeMigration.includes('private.moderation_admins') &&
  moderatorBadgeMigration.includes('grant execute on function public.get_public_moderator_ids(uuid[]) to anon, authenticated') &&
  moderatorBadgeHardeningMigration.includes('security invoker') &&
  moderatorBadgeHardeningMigration.includes('private.get_public_moderator_ids(uuid[])') &&
  indexHtml.includes("async function currentMemberIsAdmin()") &&
  indexHtml.includes("moderation_status:isAdmin?'approved':'pending'") &&
  indexHtml.includes('community-admin-star') &&
  indexHtml.includes("const authorName=isAdmin?'':'<span>'") &&
  indexHtml.includes('font:800 11px/1.1') &&
  indexHtml.includes('color:#202720;font-size:12px;font-weight:700') &&
  indexHtml.includes('color:#f4f1e8;font-size:12px;font-weight:700') &&
  indexHtml.includes('.community-comment-form input{color:#202720;font-weight:700}') &&
  indexHtml.includes(':root[data-theme="dark"] .community-comment-form input{color:#f4f1e8;font-weight:700}') &&
  moderatorSubmissionPolicyMigration.includes('private.moderation_admins') &&
  moderatorSubmissionPolicyMigration.includes("moderation_status = 'approved'") &&
  moderatorSubmissionPolicyMigration.includes("moderation_status = 'pending'") &&
  moderatorSubmissionPolicyMigration.includes('update public.community_posts') &&
  moderatorSubmissionPolicyMigration.includes('update public.community_comments') &&
  moderatorSubmissionPolicyMigration.includes('update public.game_reviews') &&
  moderatorPolicyInitplanMigration.includes('(select auth.jwt())') &&
  moderatorPolicyInitplanMigration.includes('Members and moderators submit comments according to role') &&
  guideRefreshWorkflow.includes("      - 'supabase/migrations/**'") &&
  guideRefreshWorkflow.includes("      - 'supabase/migrations/**'") &&
  moderationDocs.includes('supabase/migrations/20261217041040_add_public_moderator_badge_lookup.sql');

const communityActivityPageIsComplete =
  indexHtml.includes('SEE ALL COMMUNITY ACTIVITY') &&
  indexHtml.includes('href="/community.html" target="_blank"') &&
  indexHtml.includes('max-width:calc(100% - 108px)') &&
  indexHtml.includes(':root[data-theme="dark"] .community-comment{background:#202d24!important') &&
  indexHtml.includes(':root[data-theme="dark"] .game-review-form textarea') &&
  indexHtml.includes("communityLikeButton('review',r.id,likeStats)") &&
  communityActivityPageHtml.includes("fetchAll('community_posts'") &&
  communityActivityPageHtml.includes("fetchAll('game_reviews'") &&
  communityActivityPageHtml.includes('fetchComments(posts.map(p=>p.id))') &&
  communityActivityPageHtml.includes("lookupLikes('post',posts.map(x=>x.id))") &&
  communityActivityPageHtml.includes("lookupLikes('review',reviews.map(x=>x.id))") &&
  communityActivityPageHtml.includes("likeMarkup('post',p.id,postLikes)") &&
  communityActivityPageHtml.includes("likeMarkup('review',r.id,reviewLikes)") &&
  communityActivityPageHtml.includes('community_post_likes') &&
  communityActivityPageHtml.includes('game_review_likes') &&
  !communityActivityPageHtml.slice(communityActivityPageHtml.indexOf('const commentMarkup='),communityActivityPageHtml.indexOf('postsTarget.innerHTML=')).includes('likeMarkup') &&
  communityLikesMigration.includes('primary key (post_id, user_id)') &&
  communityLikesMigration.includes('primary key (review_id, user_id)') &&
  communityLikesMigration.includes('Signed-in members like approved posts') &&
  communityLikesMigration.includes('Signed-in members like approved reviews') &&
  communityLikesPrivateMigration.includes('security invoker') &&
  communityLikesPrivateMigration.includes('private.get_public_content_like_counts') &&
  communityLikesPrivateMigration.includes('revoke all on function public.get_public_content_like_counts') &&
  communityLikesSecurityMigration.includes('revoke select on public.community_post_likes') &&
  communityLikesSecurityMigration.includes('revoke select on public.game_review_likes') &&
  communityLikesSecurityMigration.includes('community_post_likes_user_id_idx') &&
  communityLikesSecurityMigration.includes('game_review_likes_user_id_idx') &&
  guideRefreshWorkflow.includes("      - 'supabase/migrations/**'");
 
const homepageBuiltInGuideLinksAreDynamic =
  indexHtml.includes('function renderBuiltInGuideShortcuts()') &&
  indexHtml.includes("$('#gameGrid .game-card[data-id]').map(function(card){") &&
  indexHtml.includes('gameInfo[card.dataset.id]') &&
  indexHtml.includes("link.href='/game-guides.html#'+encodeURIComponent(anchor)") &&
  indexHtml.includes('link.dataset.builtInGuideLink=id') &&
  indexHtml.includes('renderBuiltInGuideShortcuts();');

const homepageGuidePageSizeIsTwelve =
  indexHtml.includes('const GAME_PAGE_SIZE=12;') &&
  indexHtml.includes('id="gamePagination"') &&
  indexHtml.includes('id="guidePageIndicator"') &&
  indexHtml.includes('function updateGamePagination(pageCount)');

const guidePageIndexLimitIsSixteen =
  catalogueSource.includes('root.ONLINE_GAMES_GUIDE_LIST_LIMIT=16;') &&
  guideHtml.includes('window.ONLINE_GAMES_GUIDE_LIST_LIMIT||16');

const homepageGameAndGuidePaginationIsSynchronized =
  indexHtml.includes('const GAME_PAGE_SIZE=12;') &&
  indexHtml.includes('id="gamePagination"') &&
  indexHtml.includes('id="guidePageIndicator"') &&
  indexHtml.includes('data-game-page-step="-1"') &&
  indexHtml.includes('data-game-page-step="1"') &&
  indexHtml.includes('function syncGuidePromoLinks(visibleCards,allCards)') &&
  indexHtml.includes('function updateGamePagination(pageCount)') &&
  indexHtml.includes('const visible=matches.slice(start,start+GAME_PAGE_SIZE);') &&
  indexHtml.includes('syncGuidePromoLinks(visible,cards);');

const builtInAndCommunityGuideIndexesAreExpandable =
  guideHtml.includes('const GUIDE_JUMP_VISIBLE_LIMIT=window.ONLINE_GAMES_GUIDE_LIST_LIMIT||16;') && guideHtml.includes('window.refreshGuideJumpList=refreshGuideJumpList;') &&
  guideHtml.includes("refreshGuideJumpList(jumpList,'builtInGuideJumpMore','BUILT-IN GAMES');") &&
  guideHtml.includes("window.refreshGuideJumpList(jumpList,'communityGuideJumpMore','COMMUNITY GAMES');") &&
  guideHtml.includes('.jump-more[hidden]{display:none!important}') &&
  guideHtml.includes('link.hidden=hasMore&&!expanded&&index>=GUIDE_JUMP_VISIBLE_LIMIT;');



const staticStickmanGuideFallbackExists =
  guideHtml.includes('id="stickman-battle"') &&
  guideHtml.includes('<h2>Stickman Battle</h2>') &&
  guideHtml.includes('TORNADO') &&
  guideHtml.includes('0.55 seconds') &&
  guideHtml.includes('TACTICAL TIPS');

const staticStickmanJumpLinkExists =
  guideHtml.includes('<nav class="jump" id="builtInGuideJump" aria-label="Jump to a built-in game guide">') &&
  guideHtml.includes('<a href="#stickman-battle">Stickman Battle</a>');

const builtInJumpLinksAvoidDuplicates =
  guideHtml.includes("return item.getAttribute('href')===href;") &&
  guideHtml.includes("jumpList.appendChild(stickmanJump);");

const rendererPreservesStaticGuides =
  guideHtml.includes("existingByAnchor&&existingByAnchor.classList.contains('built-in-guide-card')") &&
  guideHtml.includes('article.id=stableArticleId;') &&
  guideHtml.includes('Additional built-in guides could not be loaded. The Stickman Battle guide above remains available.');

const communityGuideFallbacksExist =
  guideHtml.includes('Controls were not supplied with this upload.') &&
  guideHtml.includes('Written gameplay instructions were not supplied.') &&
  guideHtml.includes('No additional tips were supplied for this game.');

const uploadCreatesGuideRecords =
  uploadHtml.includes('accept=".html,.htm,text/html"') &&
  uploadHtml.includes('Only .html or .htm files are accepted.') &&
  uploadHtml.includes("client.from('community_games').insert") &&
  uploadHtml.includes('guide_objective:guideObjective') &&
  uploadHtml.includes('guide_controls:guideControls') &&
  uploadHtml.includes('guide_instructions:guideInstructions') &&
  uploadHtml.includes('guide_tips:guideTips');

const moderatorApprovalPublishesRecords =
  moderationHtml.includes("status==='approved'") &&
  moderationHtml.includes("client.from(table).update({moderation_status:status") &&
  moderationHtml.includes("client.storage.from('user-games').download(gamePath)") &&
  moderationHtml.includes("client.storage.from('community-games').upload(gamePath,file");

const databaseAllowsFallbackGuides =
  guideBaseMigration.includes("guide_objective text not null default ''") &&
  guideBaseMigration.includes("guide_controls text not null default ''") &&
  guideBaseMigration.includes("guide_instructions text not null default ''") &&
  guideBaseMigration.includes("guide_tips text not null default ''") &&
  guideFollowupMigration.includes('create or replace function private.validate_community_game_guide()') &&
  guideFollowupMigration.includes("char_length(coalesce(new.guide_objective, '')) > 500") &&
  guideFollowupMigration.includes("char_length(coalesce(new.guide_controls, '')) > 400") &&
  guideFollowupMigration.includes("char_length(coalesce(new.guide_instructions, '')) > 2000") &&
  guideFollowupMigration.includes("char_length(coalesce(new.guide_tips, '')) > 1000") &&
  !/char_length\(coalesce\(new\.guide_(?:objective|controls|instructions),[^\n]*\)\s*</.test(guideFollowupMigration);

const migrationDeploymentDocsAreCautious =
  uploadDocs.includes('supabase migration list') &&
  uploadDocs.includes('Do not run `supabase db push`') &&
  uploadDocs.includes('20261217000000_allow_optional_community_game_guide_text.sql');

const builtInGuideUpsertsByStableId =
  guideHtml.includes('card.dataset.builtInGuideId===String(id)') &&
  guideHtml.includes('existing.replaceWith(article)') &&
  guideHtml.includes('article.dataset.builtInGuideId=String(id)');
const communityGuideUpsertsByDatabaseId =
  guideHtml.includes('card.dataset.communityGameId===String(game.id)') &&
  guideHtml.includes('article.dataset.communityGameId=String(game.id)') &&
  guideHtml.includes('item.getAttribute(\'href\')===href');
const visitorUploadIsCreateOnly =
  uploadHtml.includes('id="gameFile" type="file" accept=".html,.htm,text/html" required') &&
  uploadHtml.includes('if(!selectedFile)') &&
  !uploadHtml.includes('EDIT / UPDATE') &&
  !uploadHtml.includes('editingGame') &&
  !uploadHtml.includes('beginEditGame') &&
  !uploadHtml.includes('cancelEditButton');
const uploadedGameUpdatesAreModeratorOnly =
  uploadSetup.includes('revoke update (title,description,storage_path,original_file_name,file_size)') &&
  !uploadSetup.includes('grant select, insert, update') &&
  updatePermissionsMigration.includes('drop policy if exists "Owners can update their own saved games"') &&
  updatePermissionsMigration.includes('drop policy if exists "Owners can update their own uploaded games"') &&
  updatePermissionsMigration.includes('create policy "Moderators can update community games"') &&
  updatePermissionsMigration.includes('using (private.is_moderator())') &&
  updatePermissionsMigration.includes('with check (private.is_moderator())') &&
  updatePermissionsMigration.includes('revoke update (title,description,storage_path,original_file_name,file_size)');

const docsMatchPrivateFirstModeration =
  uploadDocs.includes('private-first moderation contract') &&
  uploadDocs.includes('private `user-games` Storage bucket') &&
  uploadDocs.includes('public `community-games` bucket') &&
  uploadDocs.includes('storage_path` must exactly match the object stored in `user-games`');

const errors = [];

// Compile every inline JavaScript block on the pages that implement this feature.
// This catches syntax errors in the upload and moderation workflows as well as the guide page.
for (const [file, html] of [
  ['index.html', indexHtml],
  ['game-guides.html', guideHtml],
  ['rift-runner.html', riftRunnerHtml],
  ['upload.html', uploadHtml],
  ['moderation.html', moderationHtml]
]) {
  const scriptPattern = /<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi;
  let match;
  let scriptNumber = 0;
  while ((match = scriptPattern.exec(html))) {
    if (/(?:^|\s)src\s*=/i.test(match[1])) continue;
    const typeMatch = match[1].match(/\btype\s*=\s*["']([^"']+)["']/i);
    const scriptType = typeMatch ? typeMatch[1].toLowerCase() : 'text/javascript';
    if (!['text/javascript', 'application/javascript'].includes(scriptType)) continue;
    const source = match[2].trim();
    if (!source) continue;
    scriptNumber += 1;
    try {
      new Function(source);
    } catch (error) {
      errors.push(file + ' inline script #' + scriptNumber + ' has invalid JavaScript: ' + error.message);
    }
  }
  if (!scriptNumber) errors.push(file + ' contains no compilable inline JavaScript blocks.');
}

if (duplicateIds.length) errors.push('Duplicate built-in game card IDs: ' + [...new Set(duplicateIds)].join(', '));
if (missing.length) errors.push('Built-in game cards missing from game-catalogue.js: ' + missing.join(', '));
if (unreferenced.length) errors.push('Catalogue entries without a built-in game card: ' + unreferenced.join(', '));
if (invalid.length) errors.push('Catalogue entries missing title/help/keys: ' + invalid.join(', '));
if (!targetTapHasCard || !cardIds.includes('targettap') || cardIds.length < 15) errors.push('The fifteenth Target Tap game card is missing.');
if (!targetTapHasPlayableRenderer) errors.push('The fifteenth Target Tap game has no playable renderer.');
if (!targetTapGuideHasRuntimeFallback) errors.push('Target Tap guide has no fallback when an older cached catalogue is served.');
if (!riftRunnerHasCard) errors.push('Rift Runner is missing from the homepage built-in game collection.');
if (!riftRunnerHasRenderer) errors.push('Rift Runner is missing its standalone game-frame renderer or result bridge.');
if (!riftRunnerPageIsComplete) errors.push('Rift Runner standalone page is missing a required stage, gameplay or input system.');
if (!riftRunnerGuideIsComplete) errors.push('Rift Runner is missing complete shared game-guide metadata.');
if (!riftRunnerSlotTenOrderIsComplete) errors.push('Rift Runner must be the tenth game and its guide order must match the shifted guide sequence.');
if (!riftRunnerInputLifecycleIsComplete) errors.push('Rift Runner is missing its start/retry/terminal-result host lifecycle.');
if (!riftRunnerInternalLevelSelectIsRemoved) errors.push('Rift Runner still exposes its duplicate in-game 15-level selection UI.');
if (!riftRunnerHostBridgeIsComplete) errors.push('Rift Runner is missing its auto-start, website result, fullscreen or exit bridge.');
if (!riftRunnerLandscapeModeIsEnforced) errors.push('Rift Runner must auto-enter landscape, fill the mobile viewport and reveal host controls on a swipe.');
if (!riftRunnerPlayerIsHighlighted) errors.push('Rift Runner player sprite must remain fully opaque and have a visible cyan highlight.');
if (!riftRunnerViewportFitsPhone) errors.push('Rift Runner must fit the mobile iframe viewport and resize its Phaser canvas with the visible phone screen.');
if (!riftRunnerStaticGuideFallbackExists) errors.push('Rift Runner is missing its static guide fallback.');
if (!targetTapHasAutomaticGuide) errors.push('Target Tap is not registered for automatic guide generation and homepage guide linking.');
if (!catalogueAssetsUseSameFreshVersion) errors.push('The homepage and Game Guides page must load the same fresh cache-busted game-catalogue.js asset.');
if (!homepageGameCountsMatchCards) errors.push('Homepage built-in game counts or SEO title do not match the number of built-in game cards.');
if (!homepageCommunityFeedIsPaginated) errors.push('The homepage community game feed is not paginated or no longer filters for approved records.');
if (!guidePageUsesCatalogue) errors.push('game-guides.html is not rendering built-in guides from the shared catalogue.');
if (!bothPagesFetchFreshGuideMetadata) errors.push('The homepage and Game Guides page must fetch the current guide catalogue with a cache-busting URL.');
if (!catalogueValidationRunsForAppAndGuideChanges) errors.push('CI must run the shared catalogue validator for homepage, catalogue and guide changes.');
if (!communityGuidesRemainDynamic) errors.push('The approved community guide feed is not paginated or no longer filters for approved records.');
if (!homepageBuiltInGuideLinksAreDynamic) errors.push('The homepage guide shortcuts are not generated dynamically from every built-in game in the shared catalogue.');
if (!homepageGuidePageSizeIsTwelve) errors.push('The homepage game and guide preview must use the shared 12-game page size.');
if (!guidePageIndexLimitIsSixteen) errors.push('The built-in and community indexes on the Game Guides page must retain their 16-game limit.');
if (!homepageGameAndGuidePaginationIsSynchronized) errors.push('The homepage game and guide sections must share 12-item pagination, matching page indicators and synchronized guide links.');
if (!builtInAndCommunityGuideIndexesAreExpandable) errors.push('Built-in and community guide indexes must show the first 16 games and reveal the remaining names through More buttons.');
if (!moderatorAuthorBadgesAreServerVerified) errors.push('Public Admin badges must be resolved from the private Admin allow-list and displayed on posts, comments and reviews.');
if (!communityActivityPageIsComplete) errors.push('The homepage community preview, full activity page, public-only post/review likes or light/dark comment and review form contrast is incomplete.');
if (!homepageApprovedCommunityGuideLinksAreDynamic) errors.push('The homepage guide section is not generating links for all approved community-game guide articles.');
if (!staticStickmanGuideFallbackExists) errors.push('A static Stickman Battle guide fallback is missing from the Game Guides HTML.');
if (!staticStickmanJumpLinkExists) errors.push('The built-in game index is missing its static Stickman Battle jump link.');
if (!builtInJumpLinksAvoidDuplicates) errors.push('The built-in guide index does not deduplicate catalogue links or preserve Stickman ordering.');
if (!rendererPreservesStaticGuides) errors.push('The built-in guide renderer does not preserve static fallback guides when the catalogue is unavailable.');
if (!communityGuideFallbacksExist) errors.push('The community guide page is missing fallback text for uploads without optional guide details.');
if (!uploadCreatesGuideRecords) errors.push('The supported HTML upload form is not writing all guide fields into community_games.');
if (!moderatorApprovalPublishesRecords) errors.push('The moderator approval path is not publishing community game records.');
if (!migrationDeploymentDocsAreCautious) errors.push('The deployment notes do not warn about the current local/remote migration-history mismatch.');
if (!databaseAllowsFallbackGuides) errors.push('The guide metadata migration blocks records with missing guide prose or is missing the optional-field defaults.');
if (!docsMatchPrivateFirstModeration) errors.push('The documented alternate upload procedure does not match the private-first moderator publishing flow.');
if (!builtInGuideUpsertsByStableId) errors.push('Built-in guide updates are not upserted by their stable catalogue ID.');
if (!communityGuideUpsertsByDatabaseId) errors.push('Uploaded guide updates are not upserted by the stable community_games row ID.');
if (!visitorUploadIsCreateOnly) errors.push('The visitor upload page must allow new submissions only and must not expose an edit/update workflow.');
if (!uploadedGameUpdatesAreModeratorOnly) errors.push('Uploaded-game updates must be denied to contributors and restricted to the moderator allow-list.');

for (const [id, game] of Object.entries(catalogue)) {
  const guide = game && game.guide;
  if (!guide || !guide.objective || !Array.isArray(guide.howToPlay) || !guide.howToPlay.length || !guide.tips) {
    errors.push('A complete objective, how-to-play sequence and tips section are required for built-in game ' + id + '.');
  }
}

if (errors.length) {
  console.error('Game catalogue / guide validation failed:');
  errors.forEach((error) => {
    console.error(' - ' + error);
    console.error('::error::' + error);
  });
  process.exit(1);
}

console.log(
  'Validated ' + cardIds.length + ' built-in game cards (including Target Tap at game position nine) and ' +
  Object.keys(catalogue).length + ' shared catalogue entries. ' +
  'Compiled inline scripts in the homepage, guide, upload and moderation pages. ' +
  'Verified paginated approved community-game guide loading, upload metadata insertion, ' +
  'moderator private-to-public approval flow, create-only visitor submissions, moderator-only updates to existing community-game records, mandatory detailed guide metadata for every built-in game, cache-busted guide data loading, CI enforcement that app-source changes include matching catalogue changes, idempotent guide upserts, optional database guide fields, dynamically generated homepage links for every built-in guide and approved community-game guide, plus fallbacks for records without optional guide details, plus static Stickman guide and index-link fallbacks; plus a paginated full community activity page, approved-only posts/reviews/comments, per-user post/review likes, no comment likes, and verified high-contrast comment and review controls in both themes.'
);
