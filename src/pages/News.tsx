import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import Section from '../components/Section';
import SectionHeader from '../components/SectionHeader';
import NewsCard from '../components/NewsCard';
import { newsItems } from '../content/news';
import { cities } from '../content/cities';

type FilterType = 'all' | 'news' | 'event' | 'publication';

export default function News() {
  const { t } = useTranslation();
  const [typeFilter, setTypeFilter] = useState<FilterType>('all');
  const [cityFilter, setCityFilter] = useState<string>('all');

  const filtered = newsItems.filter((item) => {
    const typeMatch = typeFilter === 'all' || item.type === typeFilter;
    const cityMatch = cityFilter === 'all' || item.city === cityFilter;
    return typeMatch && cityMatch;
  });

  const typeFilters: { value: FilterType; label: string }[] = [
    { value: 'all', label: t('news.filterAll') },
    { value: 'news', label: t('news.filterNews') },
    { value: 'event', label: t('news.filterEvents') },
    { value: 'publication', label: t('news.filterPublications') },
  ];

  return (
    <>
      <SEO
        title="News & Events"
        description="Latest news, events, and publications from the SafePathways project on children's safe active mobility."
      />

      {/* Hero */}
      <section className="bg-primary py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" aria-hidden="true">
          <svg className="absolute left-0 top-0 w-80 h-80" viewBox="0 0 400 400">
            <circle cx="50" cy="50" r="200" fill="white" />
          </svg>
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-extrabold text-white"
          >
            {t('news.title')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-xl text-white/80 max-w-2xl"
          >
            {t('news.subtitle')}
          </motion.p>
        </div>
      </section>

      {/* Filters */}
      <Section bg="cream">
        <SectionHeader title="" />
        <div className="flex flex-wrap gap-6 items-start mb-10">
          {/* Type filter */}
          <div>
            <label className="block text-sm font-semibold text-navy mb-2">Filter by type</label>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by type">
              {typeFilters.map((f) => (
                <button
                  key={f.value}
                  onClick={() => setTypeFilter(f.value)}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                    typeFilter === f.value
                      ? 'bg-primary text-white'
                      : 'bg-white text-navy hover:bg-secondary-light'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {/* City filter */}
          <div>
            <label htmlFor="city-filter" className="block text-sm font-semibold text-navy mb-2">Filter by city</label>
            <div className="relative inline-block">
              <select
                id="city-filter"
                value={cityFilter}
                onChange={(e) => setCityFilter(e.target.value)}
                className="appearance-none pr-9 px-4 py-2 rounded-xl border-2 border-secondary bg-white text-navy text-sm focus:border-primary outline-none cursor-pointer"
              >
                <option value="all">All cities</option>
                {cities.map((city) => (
                  <option key={city.slug} value={city.slug}>{city.name}</option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 text-navy/60">
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* News grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-navy-light text-lg">No items match your filters. Try adjusting your selection.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item, i) => (
              <NewsCard key={item.id} item={item} delay={i * 0.08} />
            ))}
          </div>
        )}
      </Section>
    </>
  );
}
