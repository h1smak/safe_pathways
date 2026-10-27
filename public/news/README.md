# News and publication assets

Edit `src/content/news.ts`. The same content model supports news, events, and publications. Existing plain-text `content` remains supported; separate paragraphs with a blank line.

Put assets in `public/news/<article-id>/`, for example `public/news/project-kickoff/meeting.jpg` and `public/news/project-kickoff/report.pdf`. Paths in the content omit `public/`. PNG, JPG, SVG, and WebP images are supported directly using the exact extension in the path. Local asset URLs are automatically prefixed for deployment under `/safe_pathways/`.

## Cover image and downloadable files

Add optional fields to an article:

```ts
image: 'news/project-kickoff/meeting.jpg',
imageAlt: 'Researchers discussing a neighbourhood map at the meeting',
imageCaption: 'A caption or photo credit supplied by the author.',
attachments: [
  {
    title: 'Meeting report',
    src: 'news/project-kickoff/report.pdf',
    format: 'PDF',
    size: '2.4 MB',
    description: 'Summary and next steps from the meeting.',
  },
],
```

These filenames and metadata are examples: upload your real files before linking them, and supply accurate sizes and descriptions. `format`, `size`, and `description` are optional. Local files use download links. Absolute HTTPS URLs also work; externally hosted files open in a new tab because browsers do not reliably allow downloads from another origin. PDFs, Word files, spreadsheets, slide decks, and ZIP files can all be linked. Nothing is embedded or executed.

## Images and files within the article

To interleave text, headings, images, and downloads, replace the string in `content` with an array:

```ts
content: [
  { type: 'paragraph', text: 'Your opening paragraph.' },
  { type: 'heading', text: 'What happened during the workshop' },
  {
    type: 'image',
    src: 'news/project-kickoff/meeting.jpg',
    alt: 'Describe what this image communicates',
    caption: 'Optional caption and photo credit.',
  },
  { type: 'paragraph', text: 'Continue the story here.' },
  {
    type: 'file',
    file: {
      title: 'Workshop slides',
      src: 'news/project-kickoff/slides.pdf',
      format: 'PDF',
    },
  },
],
```

Use descriptive image alt text. Images retain their original proportions, so no specific aspect ratio is required. A width of 1600px is recommended for raster article images; export at 1600 × 900px for 16:9 or 1600 × 1200px for 4:3. Optimise images before uploading. Readers can open the full image in a new tab. SVGs should have a viewBox and self-contained resources.

The article title is the page's main heading; `heading` blocks become second-level headings. The banner is shared with the main News page. Attachments appear beside the article on wide screens and below it on smaller screens. Optional media sections are omitted when not provided. Rebuild and deploy after changing content or adding assets.
