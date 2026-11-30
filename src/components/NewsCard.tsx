import { localeTags } from '../i18n';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { NewsItem } from '../content/news';
import { localizeNews } from '../content/news';

interface NewsCardProps {
  item: NewsItem;
  delay?: number;
}

const typeColors: Record<string, string> = {
  news: 'bg-secondary text-primary',
  event: 'bg-accent-yellow text-navy',
  publication: 'bg-accent-green text-navy',
};

export default function NewsCard({ item, delay = 0 }: NewsCardProps) {
  const { t, i18n } = useTranslation();
  const article = localizeNews(item, i18n.resolvedLanguage);
  const formattedDate = new Date(`${item.date}T12:00:00`).toLocaleDateString(localeTags[i18n.resolvedLanguage || 'en'] || 'en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay }}
    >
      <Link
        to={`/news/${item.id}`}
        className="group block rounded-2xl bg-white overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 h-full no-underline"
      >
        {/* Colored top bar */}
        <div className="h-2 bg-primary group-hover:bg-primary-dark transition-colors duration-300" />
        <div className="p-6">
          <div className="flex items-center gap-3 mb-3">
            <span
              className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${
                typeColors[item.type] || 'bg-secondary text-primary'
              }`}
            >
              {t(`news.type.${item.type}`)}
            </span>
            {item.city && (
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-accent-peach text-navy capitalize">
                {t(`cities.${item.city}.name`)}
              </span>
            )}
          </div>
          <time dateTime={item.date} className="text-sm text-navy-light">
            {formattedDate}
          </time>
          <h3 className="text-lg font-bold text-navy mt-2 group-hover:text-primary transition-colors">
            {article.title}
          </h3>
          <p className="text-navy-light mt-3 text-sm line-clamp-3">{article.excerpt}</p>
        </div>
      </Link>
    </motion.article>
  );
}
