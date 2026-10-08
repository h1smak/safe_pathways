import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import Section from '../components/Section';
import { newsItems } from '../content/news';

export default function NewsDetail() {
  const { id } = useParams<{ id: string }>();
  const article = newsItems.find((item) => item.id === id);

  if (!article) {
    return (
      <Section bg="cream">
        <div className="text-center py-20">
          <h1 className="text-3xl font-bold text-navy">Article not found</h1>
          <Link to="/news" className="mt-4 inline-block text-primary font-semibold">
            ← Back to news
          </Link>
        </div>
      </Section>
    );
  }

  const formattedDate = new Date(article.date).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <>
      <SEO
        title={article.title}
        description={article.excerpt}
        type="article"
      />

      {/* Article header */}
      <section className="bg-primary py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" aria-hidden="true">
          <svg className="absolute right-0 bottom-0 w-96 h-96" viewBox="0 0 400 400">
            <circle cx="350" cy="350" r="200" fill="white" />
          </svg>
        </div>
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/news"
            className="inline-flex items-center gap-1 text-white/80 hover:text-white text-sm font-medium mb-6 no-underline transition-colors"
          >
            ← Back to news
          </Link>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="px-3 py-1 rounded-full bg-white/20 text-white text-xs font-semibold capitalize">
                {article.type}
              </span>
              {article.city && (
                <span className="px-3 py-1 rounded-full bg-accent-yellow/30 text-white text-xs font-semibold capitalize">
                  {article.city}
                </span>
              )}
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-white leading-tight">
              {article.title}
            </h1>
            <time dateTime={article.date} className="block mt-4 text-white/70">
              {formattedDate}
            </time>
          </motion.div>
        </div>
      </section>

      {/* Article body */}
      <Section bg="cream">
        <article className="max-w-3xl mx-auto">
          <div className="prose prose-lg max-w-none">
            {article.content.split('\n\n').map((paragraph, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="text-navy-light leading-relaxed mb-6"
              >
                {paragraph}
              </motion.p>
            ))}
          </div>

          {/* Share / navigate */}
          <div className="mt-12 pt-8 border-t border-secondary flex items-center justify-between">
            <Link
              to="/news"
              className="text-primary font-semibold hover:text-primary-dark transition-colors"
            >
              ← All news
            </Link>
          </div>
        </article>
      </Section>
    </>
  );
}
