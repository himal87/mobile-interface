# Midnight Mischief website integration

This page loads the original user-supplied Midnight Mischief Phaser game archive referenced by Repository A's integration. It unpacks the original HTML, game bundle, graphics, fonts and audio in the browser without rewriting the core game.

- Original game archive: https://cdn.creativeclaw.co/u/9335d228/zips/e137af60-74d1-4033-9185-4e0909fa29e3.zip
- Supplied card artwork: https://cdn.creativeclaw.co/u/9335d228/images/b583c658-6ca8-4f48-9a22-06079c8f9f3e.jpg

The website launcher maps Easy, Medium and Hard to the original game's Easy, Normal and Hard settings, forwards mission results, and opens the mobile experience in portrait orientation only. It requests fullscreen and native portrait orientation directly from the card tap. The game does not launch while the device remains in landscape. When the player rotates from landscape back to portrait during an open session, the game closes automatically. No orientation prompt is shown.
