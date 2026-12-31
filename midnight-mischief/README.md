# Midnight Mischief website integration

This page loads the original user-supplied Midnight Mischief Phaser game archive referenced by Repository A's integration. It unpacks the original HTML, game bundle, graphics, fonts and audio in the browser without rewriting the core game.

- Original game archive: https://cdn.creativeclaw.co/u/9335d228/zips/e137af60-74d1-4033-9185-4e0909fa29e3.zip
- Supplied card artwork: https://cdn.creativeclaw.co/u/9335d228/images/b583c658-6ca8-4f48-9a22-06079c8f9f3e.jpg

The website launcher maps Easy, Medium and Hard to the original game's Easy, Normal and Hard settings, forwards mission results, and opens the mobile experience only in landscape fullscreen. It requests fullscreen and native landscape orientation directly from the card tap. The game does not launch unless fullscreen and landscape are confirmed. If the device is rotated toward portrait during play, the launcher reapplies the landscape lock and keeps the game surface hidden until landscape returns. Browser Back, Escape and fullscreen-exit attempts ask whether to exit. Choosing No restores landscape fullscreen and keeps the current session; choosing Yes closes the game. Portrait gameplay is never displayed.
