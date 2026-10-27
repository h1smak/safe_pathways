# City image assets

Each city (`riga`, `rotterdam`, `barcelona`, `taipei`) has two independent image collections:

- `collage/`: the three overlapping hero pictures.
- `gallery/`: up to 10 different pictures displayed only in the gallery carousel.

Use the filenames below in each city's folder. Both collections support PNG, JPG, SVG, and WebP, tried in this exact order: PNG → JPG → SVG → WebP. For each numbered slot, the first successfully loaded format wins. Missing collage images use the original city overview artwork. The gallery automatically includes only available image slots (1–10), in numerical order; if none are supplied, it shows one overview image.

The braces below list alternative extensions: for example, use `1.png`, `1.jpg`, `1.svg`, or `1.webp` (not a filename containing braces).

## Exact image sizes

All sizes are width × height. These are the recommended export dimensions; the display scales responsively while retaining the listed aspect ratio on desktop and mobile. Dimensions describe the image itself, excluding the collage's white frame and rotation.

| Collection / filename (any supported extension) | Position | Export size | Aspect ratio | SVG viewBox |
| --- | --- | --- | --- | --- |
| `collage/1.{png,jpg,svg,webp}` | Large left hero picture | 2000 × 2000 px | 1:1 | `0 0 2000 2000` |
| `collage/2.{png,jpg,svg,webp}` | Upper-right hero picture | 2000 × 2000 px | 1:1 | `0 0 2000 2000` |
| `collage/3.{png,jpg,svg,webp}` | Lower-right hero picture | 2000 × 2000 px | 1:1 | `0 0 2000 2000` |
| `gallery/1.{png,jpg,svg,webp}` | First gallery picture | 1600 × 1200 px | 4:3 | `0 0 1600 1200` |
| `gallery/2.{png,jpg,svg,webp}` | Second gallery picture | 1600 × 1200 px | 4:3 | `0 0 1600 1200` |
| `gallery/3.{png,jpg,svg,webp}` | Third gallery picture | 1600 × 1200 px | 4:3 | `0 0 1600 1200` |
| `gallery/4`–`10` + supported extension | Fourth through tenth gallery pictures | 1600 × 1200 px each | 4:3 | `0 0 1600 1200` |

Use sRGB for PNG, JPG, and WebP exports. For SVG, include a viewBox with the proportions above and keep referenced resources inside the SVG. All three collage frames are square and display the full image with no cropping or stretching. Upload your original 2000 × 2000 px files; they are displayed directly at full source quality and scale down responsively. Other aspect ratios are contained inside the square frame. Gallery images use a centred crop to 4:3. Hero frames intentionally overlap, so keep essential subjects away from their edges.

For example, Riga's hero reads `public/images/cities/riga/collage/1.png`, while its gallery reads `public/images/cities/riga/gallery/1.png`. The two collections never share a custom image source. Rebuild and deploy after adding files.

## Existing overview artwork

The original files `riga.png`, `rotterdam.png`, `barcelona.png`, and `taipei.png` remain in this directory. Their size is 2000 × 2000 px (1:1). They are used on city cards and map popups, and as fallbacks until custom images are supplied.

## Automatic gallery optimisation

`npm run dev` and `npm run build` prepare responsive gallery copies automatically. The source file for each slot is selected in PNG → JPG → SVG → WebP order; original uploads are never modified. Display copies are generated as WebP at 640 × 480 and 1280 × 960 px (4:3) under `_gallery/`, with a manifest listing available pictures. The browser chooses a suitable resolution rather than decoding the full-size originals during scrolling.

`_gallery/` is an ignored build cache: do not upload pictures into it. Keep originals in each city's `gallery/` folder. After adding or changing pictures while the dev server is running, restart `npm run dev` to regenerate the manifest and display copies. Production builds regenerate them automatically.
