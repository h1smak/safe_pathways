import en from '../i18n/locales/en.json';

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
}

// TODO: Replace with actual news items as the project progresses
export const newsItems: NewsItem[] = [
  {
    id: 'project-kickoff',
    title: en.newsContent['project-kickoff'].title,
    date: '2026-01-21',
    type: 'news',
    excerpt: en.newsContent['project-kickoff'].excerpt,
    content: en.newsContent['project-kickoff'].content,
  },
  {
    id: 'riga-comapping-begins',
    title: en.newsContent['riga-comapping-begins'].title,
    date: '2026-10-02',
    type: 'news',
    city: 'riga',
    excerpt: en.newsContent['riga-comapping-begins'].excerpt,
    content: en.newsContent['riga-comapping-begins'].content,
  },
  {
    id: 'taipei-study-visit',
    title: en.newsContent['taipei-study-visit'].title,
    date: '2026-10-19',
    type: 'event',
    city: 'taipei',
    excerpt: en.newsContent['taipei-study-visit'].excerpt,
    content: en.newsContent['taipei-study-visit'].content,
  },
  {
    id: 'rotterdam-play-streets',
    title: en.newsContent['rotterdam-play-streets'].title,
    date: '2026-10-21',
    type: 'news',
    city: 'rotterdam',
    excerpt: en.newsContent['rotterdam-play-streets'].excerpt,
    content: en.newsContent['rotterdam-play-streets'].content,
  },
  {
    id: 'barcelona-superblock-children',
    title: en.newsContent['barcelona-superblock-children'].title,
    date: '2026-10-01',
    type: 'news',
    city: 'barcelona',
    excerpt: en.newsContent['barcelona-superblock-children'].excerpt,
    content: en.newsContent['barcelona-superblock-children'].content,
  },
  {
    id: 'academic-conference-presentation',
    title: en.newsContent['academic-conference-presentation'].title,
    date: '2026-11-15',
    type: 'publication',
    excerpt: en.newsContent['academic-conference-presentation'].excerpt,
    content: en.newsContent['academic-conference-presentation'].content,
  },
];
