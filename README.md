# SafePathways

SafePathways is an EU-funded research project studying how children aged 7–18 move through their neighbourhoods, comparing case studies in Riga, Rotterdam, Barcelona, and Taipei to propose solutions that stimulate safe active mobility.

## Tech Stack
- **Framework:** React 18+ with Vite
- **Language:** TypeScript
- **Routing:** React Router
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion
- **Maps:** Leaflet / react-leaflet
- **Localisation:** react-i18next
- **SEO:** react-helmet-async

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Build for production:
   ```bash
   npm run build
   ```

## Content Management for Non-Developers

The content is stored in static files to make it easy for researchers to edit without touching the React code.

- **Translations / Main Text:** Edit the matching catalog in `src/i18n/locales/`: English (`en.json`), Latvian (`lv.json`), Dutch (`nl.json`), Spanish (`es.json`), and Traditional Chinese (`zh.json`). These files cover page content, navigation, forms, accessibility labels, policies, partner roles, and news. Keep translation keys, array lengths, and placeholders such as `{{city}}` consistent across languages. Official institution names remain in their original language.
- **Cities & Case Studies:** Edit `src/content/cities.ts`.
- **News & Events:** Edit metadata (dates, types, city slugs and media) in `src/content/news.ts`. Existing article copy lives under `newsContent.<article-id>` in each language catalog. When adding articles, add their title, excerpt and content to all catalogs and reference the English copy from the news object. Use `\n\n` for paragraphs. Future untranslated articles fall back to their English source.
- **Partners:** Edit `src/content/partners.ts`.

Search for `TODO:` in the codebase to find placeholders that need to be updated with real content (e.g. actual EU funding emblem, partner logos, social media links).

Run `npm run check:locales` to check translation coverage, placeholders, plural forms and regional language detection. The language selector saves the chosen language locally. A `?lng=lv` query before the hash route (for example, `?lng=lv#/cities`) can select a language for a direct link. Chinese uses Traditional Chinese, with `zh-TW` dates and `zh-Hant` document language.

## Deployment

This Vite project can be easily deployed to Vercel, Netlify, or GitHub Pages.

### Vercel / Netlify
1. Connect your repository.
2. Build command: `npm run build`
3. Output directory: `dist`
4. Set up rewrite rules for single-page application (SPA) routing (e.g. Netlify requires a `_redirects` file with `/* /index.html 200`).

### GitHub Pages
Follow Vite's [GitHub Pages deployment guide](https://vitejs.dev/guide/static-deploy.html#github-pages), remembering to set the `base` in `vite.config.ts` if not deploying to a custom domain root.

News articles also support captioned images, inline media blocks, and downloadable attachments. See [the news asset guide](public/news/README.md) for fields, examples, and image dimensions.
