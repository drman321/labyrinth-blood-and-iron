# Labyrinth: Blood & Iron v0.66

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

## v0.66 changes
Tablet portrait and landscape layout, larger tablet touch controls, installable app metadata and icons, offline app shell. The v0.65 gameplay, economy, combat stats and save key are unchanged.
