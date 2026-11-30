import type { NewsContentBlock, NewsItem } from './news';

const languages = ['lv', 'nl', 'es', 'zh'] as const;
const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);
const hasText = (value: unknown): value is string => typeof value === 'string' && value.trim().length > 0;

/** Fail the publishing check with a useful filename instead of shipping broken articles. */
export function collectNews(files: Record<string, unknown>): NewsItem[] {
  const ids = new Set<string>();
  const published: NewsItem[] = [];
  for (const [filename, value] of Object.entries(files)) {
    const require = (condition: unknown, message: string): void => {
      if (!condition) throw new Error(`${filename}: ${message}`);
    };
    require(isObject(value), 'expected an article object');
    if (!isObject(value)) continue;
    require(typeof value.published === 'boolean', 'published must be true or false');
    if (!value.published) continue; // Incomplete drafts are allowed.
    require(hasText(value.id) && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value.id), 'use a lowercase URL ID with hyphens');
    require(!ids.has(String(value.id)), `duplicate article ID: ${value.id}`);
    ids.add(String(value.id));
    require(hasText(value.date) && /^\d{4}-\d{2}-\d{2}$/.test(value.date) &&
      Number.isFinite(Date.parse(value.date)) && new Date(value.date).toISOString().slice(0, 10) === value.date,
    'date must be a real calendar date in YYYY-MM-DD format');
    require(['news', 'event', 'publication'].includes(String(value.type)), 'choose news, event or publication');
    require(!value.city || ['riga', 'rotterdam', 'barcelona', 'taipei'].includes(String(value.city)), 'unknown city');

    const validateFile = (file: unknown) => {
      require(isObject(file) && hasText(file.title) && hasText(file.src), 'attachments need a title and file');
    };
    const validateContent = (content: unknown) => {
      if (hasText(content)) return;
      require(Array.isArray(content) && content.length > 0, 'article body is required');
      if (!Array.isArray(content)) return;
      for (const block of content) {
        require(isObject(block), 'invalid content block');
        if (!isObject(block)) continue;
        switch (block.type) {
          case 'paragraph': case 'heading': require(hasText(block.text), 'text blocks cannot be empty'); break;
          case 'image': require(hasText(block.src) && hasText(block.alt), 'images need a file and alternative text'); break;
          case 'file': validateFile(block.file); break;
          default: require(false, 'unknown content block type');
        }
      }
    };
    require(hasText(value.title) && hasText(value.excerpt), 'English title and summary are required');
    validateContent(value.content);
    if (value.image) require(hasText(value.image) && hasText(value.imageAlt), 'cover images need alternative text');
    if (value.attachments != null) {
      require(Array.isArray(value.attachments), 'attachments must be a list');
      if (Array.isArray(value.attachments)) value.attachments.forEach(validateFile);
    }
    if (value.translations != null) {
      require(isObject(value.translations), 'translations must be an object');
      if (isObject(value.translations)) for (const [language, copy] of Object.entries(value.translations)) {
        require(languages.includes(language as typeof languages[number]), `unknown language: ${language}`);
        if (copy == null) continue;
        require(isObject(copy), `${language}: expected translated fields`);
        if (!isObject(copy)) continue;
        for (const key of ['title', 'excerpt']) require(copy[key] == null || typeof copy[key] === 'string', `${language}: ${key} must be text`);
        if (copy.content != null && copy.content !== '' && !(Array.isArray(copy.content) && copy.content.length === 0)) validateContent(copy.content);
      }
    }
    published.push(value as unknown as NewsItem);
  }
  return published.sort((a, b) => b.date.localeCompare(a.date) || a.id.localeCompare(b.id));
}

/** Empty or missing translated fields fall back individually to the English source. */
export function localizeNews(item: NewsItem, language = 'en'): NewsItem {
  const code = language.toLowerCase().split(/[-_]/)[0] as typeof languages[number];
  const copy = item.translations?.[code];
  const content = copy?.content;
  return {
    ...item,
    title: hasText(copy?.title) ? copy.title : item.title,
    excerpt: hasText(copy?.excerpt) ? copy.excerpt : item.excerpt,
    content: hasText(content) || (Array.isArray(content) && content.length > 0) ? content as string | NewsContentBlock[] : item.content,
  };
}
