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

Use Node.js 22.12 or later (the deployment workflow uses Node.js 22).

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

- **Translations / Main Text:** Edit the matching catalog in `src/i18n/locales/`: English (`en.json`), Latvian (`lv.json`), Dutch (`nl.json`), Spanish (`es.json`), and Traditional Chinese (`zh.json`). These files cover page content, navigation, forms, accessibility labels, policies, and partner roles. Keep translation keys, array lengths, and placeholders such as `{{city}}` consistent across languages. Official institution names remain in their original language.
- **Cities & Case Studies:** Edit `src/content/cities.ts`.
- **News, Events & Publications:** Use [Pages CMS](https://app.pagescms.org/) with the repository's `.pages.yml`. Articles live in `src/content/articles/*.json` and contain English fields only. News titles, summaries, and bodies remain in English for every website language. No code editing is needed. See [the publishing and handover guide](docs/NEWS-PUBLISHING.md) for initial connection, publishing, uploads, and recovery. `src/content/news.ts` loads published articles automatically.
- **Partners:** Edit `src/content/partners.ts`.

Search for `TODO:` in the codebase to find placeholders that need to be updated with real content (e.g. actual EU funding emblem, partner logos, social media links).

The public site currently uses English only. The language selector, Europe vs. Taiwan comparison, and Project Timeline (WP3 to WP6) are disabled in `src/config/siteFeatures.ts`. Their components, content, and translations remain in source. Set the corresponding flag to `true` and rebuild to restore a feature.

Run `npm run check:locales` to check retained translation coverage, placeholders, plural forms and localized routes. When `multilingual` is enabled, the language selector saves the chosen language locally, and a `?lng=lv` query before the hash route (for example, `?lng=lv#/cities`) can select a language for a direct link. Chinese uses Traditional Chinese, with `zh-TW` dates and `zh-Hant` document language. While disabled, language queries and saved preferences are ignored.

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
