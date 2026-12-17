# Labyrinth: Blood & Iron v0.67

## GitHub Pages update
1. Export a save from the shelter before installing the new home-screen app.
2. Extract this ZIP. Upload all six app files together to the same folder in your existing GitHub Pages repository that contains the old index.html. Replace the old index.html. The file names must remain unchanged.
3. Commit the update. Wait for GitHub Pages to publish (usually a few minutes).
4. Open the existing published game URL online. The shelter will say "Offline play ready" once its service worker has installed successfully.

Required files: index.html, manifest.webmanifest, sw.js, icon-192.png, icon-512.png, apple-touch-icon.png.
README.md is optional. Do not upload the ZIP itself as the published game.

## iPad / iPhone
Open the published game in Safari, tap Share, then Add to Home Screen. On recent iPadOS/iOS versions, leave Open as Web App enabled. Launch from the new icon. Rotation Lock must be off if you want the display to rotate. Both orientations are supported; the app does not force rotation.

## Saves
The local save key is unchanged. Browser and installed Home Screen app storage may be separate, so export your JSON save from the old browser session and import it once in the installed app from the shelter. Keep a backup before clearing website data or uninstalling.

## Offline and releases
Visit the deployed HTTPS site online at least once so the app shell is cached. Then the game can be reopened offline. The latest online visit refreshes the cached game; no mid-expedition reload is forced. Future releases should update the service worker cache version alongside index.html when the shell changes.

## v0.67 changes — creature bonding
- Alchemist: scan a living creature, then tap it again and confirm Bond. Binding uses energy, is guaranteed, takes one turn, and is unlocked by persistent distinct scans. No weakening required.
- Bond one normal creature at a time. Crawler (1 scan, 10 energy), venom spider (1, 14), quillback (1, 16), venom spitter (2, 14), Ironback beetle (3, 20), worker ant (3 shared ant scans, 18), soldier ant (4 shared ant scans, 24). Intelligence can reduce energy costs. All ants share research.
- Bonded creatures gain 50% maximum HP and +2 attack damage. Their attack types, armor, and brood tier remain relevant. Venom creatures poison enemies; worker ants specialize in breaking nests.
- Green-bordered companions and the companion bar offer Assist, Follow, healing, and release. Re-tap any scanned hostile to order a focused attack. Move through a companion using the direction controls; tap the creature to manage it. Your own companion won't block your scans or ranged fire.
- Companions take damage, can die, and travel with you between floors. Heal with a tonic or at a safe camp. Companion kills count as player kills, including loot and XP. A bonded ant does not promote or hoard gear; wild ant promotion and the three original elite gear rewards per floor remain unchanged.
- A companion is expedition-only. Bonding unlocks survive death, but pets do not return across expeditions.
- v0.66 iPad and offline installation support is retained. Save key unchanged.

Automated checks exercised scan/bond, species gates, companion attacks, follow, focus, damage, healing, death, stair travel, save/reload, wild ant promotion, original elite loot tokens, and Armorer HUD. Physical iPad playtesting is still recommended.
