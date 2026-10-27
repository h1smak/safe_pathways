# barcelona gallery

Add up to 10 pictures numbered 1 through 10, with a .png, .jpg, .svg, or .webp extension. Priority: PNG → JPG → SVG → WebP; the first successfully loaded format wins. Missing slots are skipped automatically.

Every image (slots 1–10): export at 1600 x 1200 px, aspect ratio 4:3. Use the sRGB colour profile for raster exports. SVG viewBox: 0 0 1600 1200. These proportions stay the same on desktop and mobile.

The carousel supports previous/next buttons, left/right keyboard arrows when focused, and touch swiping. No automatic rotation. If there are no gallery images, one city overview image is displayed.

These pictures are separate from the hero collage. See [the full asset guide](../../README.md) for details. Rebuild and deploy after adding files.

Gallery display copies are generated automatically by `npm run dev` and `npm run build`; your originals stay unchanged. Restart the dev server after adding or replacing pictures. See the full asset guide for the generated `_gallery/` cache and responsive sizes.
