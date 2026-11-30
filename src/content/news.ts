import { collectNews } from './news-model';

export interface NewsAttachment {
  title: string;
  src: string;
  /** Optional display metadata, e.g. PDF and 2.4 MB. */
  format?: string;
  size?: string;
  description?: string;
}

export type NewsContentBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'heading'; text: string }
  | { type: 'image'; src: string; alt: string; caption?: string }
  | { type: 'file'; file: NewsAttachment };

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  type: 'news' | 'event' | 'publication';
  city?: string;
  excerpt: string;
  content: string | NewsContentBlock[];
  image?: string;
  imageAlt?: string;
  imageCaption?: string;
  attachments?: NewsAttachment[];
  published: boolean;
  translations?: Partial<Record<'lv' | 'nl' | 'es' | 'zh', Partial<Pick<NewsItem, 'title' | 'excerpt' | 'content'>>>>;
}

// Eager imports are bundled at build time. Drafts never enter the exported list.
const articles = import.meta.glob('./articles/*.json', { eager: true, import: 'default' });
export const newsItems: NewsItem[] = collectNews(articles);

export { localizeNews } from './news-model';
