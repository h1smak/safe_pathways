import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import Section from '../components/Section';
import Card from '../components/Card';
import CityImage from '../components/CityImage';
import { cities } from '../content/cities';

export default function CityDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { t } = useTranslation();
  const city = cities.find((c) => c.slug === slug);

  if (!city) {
    return (
      <Section bg="cream">
        <div className="text-center py-20">
          <h1 className="text-3xl font-bold text-navy">City not found</h1>
          <Link to="/cities" className="mt-4 inline-block text-primary font-semibold">
            {t('cities.backToAll')}
          </Link>
        </div>
      </Section>
    );
  }

  const prefix = `cities.${city.slug}`;

  return (
    <>
      <SEO
        title={`${city.name} – ${city.neighbourhood}`}
        description={t(`${prefix}.description`)}
      />

      {/* Hero */}
      <section className="relative py-16 md:py-24 overflow-hidden" style={{ backgroundColor: city.color }}>
        <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
          <svg className="absolute -right-20 -top-20 w-96 h-96 opacity-20" viewBox="0 0 400 400">
            <circle cx="200" cy="200" r="180" fill="white" />
          </svg>
          <svg className="absolute bottom-0 left-0 w-full h-12" viewBox="0 0 1440 50" preserveAspectRatio="none">
            <path d="M0 50 Q360 10, 720 30 Q1080 50, 1440 15 L1440 50 Z" fill="#f8f2e0" />
          </svg>
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/cities"
            className="inline-flex items-center gap-1.5 text-white/90 hover:text-white text-sm font-semibold mb-8 no-underline transition-colors bg-black/15 hover:bg-black/25 px-4 py-1.5 rounded-full backdrop-blur-xs w-fit"
          >
            <span aria-hidden="true">←</span>
            <span>{t('cities.backToAll')}</span>
          </Link>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="lg:col-span-7"
            >
              <div className="inline-flex items-center gap-2 bg-white/90 backdrop-blur-md px-3.5 py-1.5 rounded-full text-sm font-bold text-navy mb-4 shadow-xs">
                <img src={city.flag} alt="" className="w-5 h-5 rounded-full object-cover shrink-0 shadow-2xs" aria-hidden="true" />
                <span>{city.country}</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
                {t(`${prefix}.name`)}
              </h1>
              <p className="text-xl text-white/90 mt-3 font-heading font-semibold">
                {t(`${prefix}.neighbourhood`)}, {t(`${prefix}.country`)}
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15 }}
              className="lg:col-span-5"
            >
              <div className="aspect-square max-w-xs sm:max-w-sm md:max-w-md mx-auto rounded-3xl overflow-hidden shadow-2xl border-4 border-white/90 bg-white">
                <CityImage
                  city={city}
                  className="w-full h-full"
                  imgClassName="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Description */}
      <Section bg="cream">
        <div className="max-w-4xl mx-auto">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-lg text-navy-light leading-relaxed"
          >
            {t(`${prefix}.description`)}
          </motion.p>
        </div>
      </Section>

      {/* Local Context */}
      <Section bg="white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-navy mb-6">Local Context</h2>
          <Card hover={false} className="bg-secondary-light p-8">
            <p className="text-navy-light leading-relaxed">
              {t(`${prefix}.context`)}
            </p>
          </Card>
        </div>
      </Section>

      {/* Local Team placeholder */}
      <Section bg="cream">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-navy mb-6">{t('cities.localTeam')}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {/* TODO: Replace with actual team members */}
            {['Researcher 1', 'Researcher 2', 'Local Coordinator'].map((name, i) => (
              <Card key={name} delay={i * 0.1} className="text-center">
                <div className="w-16 h-16 rounded-full bg-secondary mx-auto mb-3 flex items-center justify-center">
                  <span className="text-2xl" aria-hidden="true">👤</span>
                </div>
                <h3 className="font-bold text-navy text-sm">{name}</h3>
                <p className="text-xs text-navy-light mt-1">TODO: Add role and bio</p>
              </Card>
            ))}
          </div>
        </div>
      </Section>

      {/* Co-Mapping Findings */}
      <Section bg="white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-navy mb-6">{t('cities.findings')}</h2>
          <Card hover={false} className="border-l-4 border-primary">
            <p className="text-navy-light leading-relaxed">
              {t(`${prefix}.findingsText`)}
            </p>
          </Card>
        </div>
      </Section>

      {/* Co-Creation Outputs */}
      <Section bg="cream">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-navy mb-6">{t('cities.outputs')}</h2>
          <Card hover={false} className="border-l-4 border-accent-yellow">
            <p className="text-navy-light leading-relaxed">
              {t(`${prefix}.outputsText`)}
            </p>
          </Card>
        </div>
      </Section>

      {/* Gallery */}
      <Section bg="white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-navy mb-6">{t('cities.gallery')}</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div className="aspect-[4/3] rounded-xl overflow-hidden shadow-sm border border-secondary/30 relative group">
              <CityImage
                city={city}
                className="w-full h-full"
                imgClassName="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-md bg-navy/75 text-white text-[11px] font-bold uppercase tracking-wider backdrop-blur-xs">
                {city.name} Overview
              </span>
            </div>
            {[2, 3, 4, 5, 6].map((n) => (
              <div
                key={n}
                className="aspect-[4/3] rounded-xl bg-secondary-light/60 border border-dashed border-secondary/50 flex items-center justify-center text-center p-3"
              >
                <span className="text-navy-light text-xs font-medium">Workshop Photo {n}</span>
              </div>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
