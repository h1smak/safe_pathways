import { localeTags } from '../i18n';
import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import SEO from '../components/SEO';
import NewsHero from '../components/NewsHero';
import ArrowIcon from '../components/ArrowIcon';
import NewsCard from '../components/NewsCard';
import { ArticleFile, ArticleImage } from '../components/ArticleMedia';
import { newsItems } from '../content/news';
import type { NewsContentBlock } from '../content/news';
import { cities } from '../content/cities';

export default function NewsDetail() {
  const { id } = useParams<{ id: string }>();
  const { t, i18n } = useTranslation();
  const source = newsItems.find((item) => item.id === id);
  const article = source ? {
    ...source,
    title: t(`newsContent.${source.id}.title`, { defaultValue: source.title }),
    excerpt: t(`newsContent.${source.id}.excerpt`, { defaultValue: source.excerpt }),
    content: typeof source.content === 'string' ? t(`newsContent.${source.id}.content`, { defaultValue: source.content }) : source.content,
  } : undefined;

  if (!article) {
    return (
      <>
        <SEO title={t('news.notFound')} description={t('news.notFoundText')} />
        <NewsHero article />
        <section className="news-detail-container news-not-found">
          <h1>{t('news.notFound')}</h1>
          <p>{t('news.notFoundText')}</p>
          <Link to="/news" className="news-back"><ArrowIcon direction="left" />{t('news.backToNews')}</Link>
        </section>
      </>
    );
  }

  const blocks: NewsContentBlock[] = typeof article.content === 'string'
    ? article.content.split(/\n\s*\n/).filter((paragraph) => paragraph.trim()).map((text) => ({ type: 'paragraph', text }))
    : article.content;
  const words = blocks.flatMap((block) => block.type === 'paragraph' || block.type === 'heading' ? [block.text] : []).join(' ').trim().split(/\s+/).length;
  const minutes = Math.max(1, Math.ceil(words / 200));
  const city = cities.find((item) => item.slug === article.city);
  const formattedDate = new Date(`${article.date}T12:00:00`).toLocaleDateString(localeTags[i18n.resolvedLanguage || 'en'] || 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  const typeLabel = t(`news.type.${article.type}`);
  const related = newsItems.filter((item) => item.id !== article.id)
    .sort((a, b) => Number(b.type === article.type) - Number(a.type === article.type) || b.date.localeCompare(a.date)).slice(0, 2);
  const hasAttachments = Boolean(article.attachments?.length);

  return (
    <>
      <SEO title={article.title} description={article.excerpt} type="article" />
      <NewsHero article />
      <div className="news-detail-container news-detail">
        <Link to="/news" className="news-back"><ArrowIcon direction="left" />{t('news.backToNews')}</Link>
        <article aria-labelledby="article-title">
          <header className="news-article-header">
            <div className="news-article-meta">
              <span className={`news-type news-type-${article.type}`}>{typeLabel}</span>
              <time dateTime={article.date}>{formattedDate}</time>
              <span>{t('news.readTime', { count: minutes })}</span>
              {city && <Link to={`/cities/${city.slug}`}>{t(`cities.${city.slug}.name`)}</Link>}
            </div>
            <h1 id="article-title">{article.title}</h1>
            <p className="news-article-lead">{article.excerpt}</p>
          </header>
          <div className={`news-article-layout${hasAttachments ? ' news-with-files' : ''}`}>
            <div className="news-article-body">
              {article.image && <ArticleImage key={`${article.id}-cover`} src={article.image} alt={article.imageAlt || article.title} caption={article.imageCaption} eager />}
              {blocks.map((block, index) => {
                switch (block.type) {
                  case 'heading': return <h2 key={index}>{block.text}</h2>;
                  case 'paragraph': return <p key={index}>{block.text}</p>;
                  case 'image': return <ArticleImage key={`${article.id}-${index}`} src={block.src} alt={block.alt} caption={block.caption} />;
                  case 'file': return <ArticleFile key={index} file={block.file} />;
                }
              })}
            </div>
            {hasAttachments && (
              <aside className="news-downloads" aria-labelledby="article-downloads-heading">
                <h2 id="article-downloads-heading">{t('news.downloads')}</h2>
                <p>{t('news.downloadsHint')}</p>
                {article.attachments?.map((file) => <ArticleFile key={file.src} file={file} />)}
              </aside>
            )}
          </div>
        </article>
        <footer className="news-article-footer">
          <Link to="/news" className="news-back"><ArrowIcon direction="left" />{t('news.allNews')}</Link>
          {city && <Link to={`/cities/${city.slug}`} className="news-back">{t('news.exploreCity', { city: t(`cities.${city.slug}.name`) })}<ArrowIcon /></Link>}
        </footer>
        {related.length > 0 && (
          <section className="news-related" aria-labelledby="related-news-heading">
            <h2 id="related-news-heading">{t('news.moreUpdates')}</h2>
            <div className="news-related-grid">{related.map((item) => <NewsCard key={item.id} item={item} />)}</div>
          </section>
        )}
      </div>
    </>
  );
}
