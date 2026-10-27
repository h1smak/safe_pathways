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

- **Translations / Main Text:** Edit `src/i18n/locales/en.json` (and other languages as they are added). This file controls the text for the navigation, footer, forms, and general page structure.
- **Cities & Case Studies:** Edit `src/content/cities.ts`.
- **News & Events:** Edit `src/content/news.ts`. Add new objects to the array following the existing format. Use `\n\n` for paragraphs in the `content` field.
- **Partners:** Edit `src/content/partners.ts`.

Search for `TODO:` in the codebase to find placeholders that need to be updated with real content (e.g. actual EU funding emblem, partner logos, social media links).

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
