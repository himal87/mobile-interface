# Midnight Mischief website integration

This page loads the original user-supplied Midnight Mischief Phaser game archive referenced by Repository A's integration. It unpacks the original HTML, game bundle, graphics, fonts and audio in the browser without rewriting the core game.

- Original game archive: https://cdn.creativeclaw.co/u/9335d228/zips/e137af60-74d1-4033-9185-4e0909fa29e3.zip
- Supplied card artwork: https://cdn.creativeclaw.co/u/9335d228/images/b583c658-6ca8-4f48-9a22-06079c8f9f3e.jpg

The website launcher maps Easy, Medium and Hard to the original game's Easy, Normal and Hard settings, forwards mission results, and opens the mobile experience in a stable landscape presentation. It requests native fullscreen landscape directly from the card tap and uses a one-time landscape-layout fallback only when the browser rejects native orientation locking. No portrait-orientation prompt is shown.
