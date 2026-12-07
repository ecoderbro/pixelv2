/* ------------------------------------------------------------------
   watermark.js

   Your watermark image is set below. To change it later, just edit
   the path inside the quotes.

   IMPORTANT: because this is an image FILE (not pasted code), open
   the page through a local server (VS Code "Live Server", or run
   `npx serve` in the folder). Double-clicking index.html will block
   the watermark - the browser forbids it for local files.
------------------------------------------------------------------- */

const WATERMARK_SRC = "image/logo-crown.png";

// Default look (you can still change these in the page)
const WATERMARK_DEFAULTS = {
  position: "br",   // br = bottom right, bl, tr, tl, center, tile
  size: 25,         // % of image width
  opacity: 70       // 0 - 100
};
