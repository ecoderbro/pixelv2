# PixelPress – offline image resizer / converter / watermark

Everything is inside the `app/` folder. Put your two images there first:

    app/image/icon/icon.jpg     (square, 512x512 is best - tab icon, logo, app icon)
    app/image/logo-crown.png    (your watermark)

There are 3 ways to use it. All work with NO internet after setup.

## A) Installable app from the browser (Windows, Mac, Linux, Android, iPhone)
1. Put the `app/` folder on any free host (GitHub Pages, Netlify, Cloudflare Pages) - it needs https.
2. Open the site once. Click the "Install app" button (or the install icon in the address bar).
   - iPhone/iPad: Share -> "Add to Home Screen".
3. From now on it opens like a normal app and works offline.

### Phone / tablet notes
- Android (Chrome): open the site -> tap "Install app" (or menu -> Install app / Add to Home screen).
- iPhone / iPad (must be Safari): Share button -> "Add to Home Screen".
- After resizing, tap "Share / Save to Photos" to put images straight into your gallery
  (or "Download" for a ZIP in Files / Downloads).
- iPhone HEIC photos are converted to JPG automatically when picked with "Select IMAGES".
- Phones have less memory: process a few hundred images at a time, not thousands.

### Deploying on Vercel
1. Add your two images first (`app/image/icon/icon.jpg`, `app/image/logo-crown.png`) - names are case-sensitive.
2. Push the folder to GitHub, then on vercel.com: Add New -> Project -> import it.
3. Set **Root Directory = `app`**, Framework Preset = **Other**, leave Build/Output/Install commands empty.
4. Deploy. (Or from a terminal: `cd app` then `npx vercel --prod`.)
After a later change to the site, bump `CACHE` in `app/sw.js` (v1 -> v2) so installed copies update.

## B) Desktop app on your own computer (Windows, Mac, Linux)
Install Node.js (nodejs.org), then in this folder:

    npm install
    npm start              <- runs the app right now
    npm run dist           <- builds an installer for the system you are on

Installers appear in `dist/`:
- Windows: `.exe` installer + portable `.exe`   (build on Windows)
- macOS:   `.dmg`                               (build on a Mac)
- Linux:   `.AppImage`                          (build on Linux)
Optional: put a 512x512 `icon.png` in a folder named `build/` for the installer icon.

## C) Build all three at once (no need for 3 computers)
Upload this folder to a free GitHub repository. The file `.github/workflows/build.yml`
builds Windows + Mac + Linux automatically. Download them from the "Actions" tab.
(Unsigned apps: Windows may show "More info -> Run anyway"; on Mac right-click -> Open.)

## Quick test without installing anything
Run `npx serve app` and open the address shown.
(Double-clicking index.html will NOT work for the watermark - browsers block it.)

## Changing the watermark
Edit the path in `app/watermark.js`. After changing files on a hosted site, change
`CACHE = "pixelpress-v1"` to `v2` in `app/sw.js` so devices refresh.
