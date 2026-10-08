import { useTranslation } from 'react-i18next';
import SEO from '../components/SEO';
import Section from '../components/Section';
import SectionHeader from '../components/SectionHeader';
import Card from '../components/Card';
import Timeline from '../components/Timeline';
import { motion } from 'framer-motion';

export default function About() {
  const { t } = useTranslation();

  const timelineItems = [
    {
      title: `WP1: ${t('about.wp1')}`,
      description: t('about.wp1Desc'),
      period: 'Jan – Jun 2026',
      status: 'completed' as const,
    },
    {
      title: `WP2: ${t('about.wp2')}`,
      description: t('about.wp2Desc'),
      period: 'Jul – Dec 2026',
      status: 'active' as const,
    },
    {
      title: `WP3: ${t('about.wp3')}`,
      description: t('about.wp3Desc'),
      period: 'Jan – Jun 2027',
      status: 'upcoming' as const,
    },
    {
      title: `WP4: ${t('about.wp4')}`,
      description: t('about.wp4Desc'),
      period: 'Jul – Dec 2027',
      status: 'upcoming' as const,
    },
  ];

  return (
    <>
      <SEO
        title="About"
        description="Learn about the SafePathways project: our challenge, aims, methodology, and how we study children's active mobility across four cities."
      />

      {/* Hero banner */}
      <section className="bg-primary py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" aria-hidden="true">
          <svg className="absolute right-0 top-0 w-96 h-96" viewBox="0 0 400 400">
            <circle cx="350" cy="50" r="200" fill="white" />
          </svg>
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl font-extrabold text-white"
          >
            {t('about.title')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-4 text-xl text-white/80 max-w-2xl"
          >
            {t('about.subtitle')}
          </motion.p>
        </div>
      </section>

      {/* The Challenge */}
      <Section bg="cream">
        <div className="max-w-4xl mx-auto">
          <SectionHeader title={t('about.challengeTitle')} />
          <p className="text-lg text-navy-light leading-relaxed text-center">
            {t('about.challengeText')}
          </p>
        </div>
      </Section>

      {/* Europe vs Taiwan */}
      <Section bg="white">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <SectionHeader title={t('about.contextTitle')} centered={false} />
            <p className="text-navy-light leading-relaxed">
              {t('about.contextText')}
            </p>
          </div>
          <Card hover={false} className="bg-secondary-light p-8">
            <div className="grid grid-cols-2 gap-6 text-center">
              <div>
                <div className="text-4xl mb-2" aria-hidden="true">🇪🇺</div>
                <h4 className="font-bold text-navy">Europe</h4>
                <p className="text-sm text-navy-light mt-1">Infrastructure-focused approaches</p>
              </div>
              <div>
                <div className="text-4xl mb-2" aria-hidden="true">🇹🇼</div>
                <h4 className="font-bold text-navy">Taiwan</h4>
                <p className="text-sm text-navy-light mt-1">Community trust-based approaches</p>
              </div>
            </div>
            <div className="mt-6 pt-6 border-t border-secondary text-center">
              <p className="text-sm font-semibold text-primary">
                SafePathways bridges both perspectives
              </p>
            </div>
          </Card>
        </div>
      </Section>

      {/* Aims */}
      <Section bg="peach">
        <SectionHeader title={t('about.aimsTitle')} />
        <div className="max-w-3xl mx-auto space-y-4">
          {[1, 2, 3, 4, 5].map((i, idx) => (
            <Card key={i} delay={idx * 0.08} className="flex items-start gap-4">
              <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center shrink-0 font-bold text-sm">
                {i}
              </div>
              <p className="text-navy">{t(`about.aim${i}`)}</p>
            </Card>
          ))}
        </div>
      </Section>

      {/* Methodology */}
      <Section bg="white">
        <SectionHeader title={t('about.methodologyTitle')} />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { key: '1', icon: '🗺️', bg: 'bg-secondary' },
            { key: '2', icon: '🤝', bg: 'bg-accent-peach' },
            { key: '3', icon: '🔍', bg: 'bg-accent-yellow' },
          ].map((method, i) => (
            <Card key={method.key} delay={i * 0.1}>
              <div className={`w-14 h-14 rounded-2xl ${method.bg} flex items-center justify-center mb-4`}>
                <span className="text-2xl" aria-hidden="true">{method.icon}</span>
              </div>
              <h3 className="text-lg font-bold text-navy">
                {t(`about.method${method.key}Title`)}
              </h3>
              <p className="mt-3 text-navy-light text-sm leading-relaxed">
                {t(`about.method${method.key}Text`)}
              </p>
            </Card>
          ))}
        </div>
      </Section>

      {/* Timeline */}
      <Section bg="cream">
        <SectionHeader title={t('about.timelineTitle')} />
        <div className="max-w-4xl mx-auto">
          <Timeline items={timelineItems} />
        </div>
      </Section>
    </>
  );
}
