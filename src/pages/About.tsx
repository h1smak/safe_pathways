import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import Section from '../components/Section';
import SectionHeader from '../components/SectionHeader';
import Button from '../components/Button';
import Card from '../components/Card';
import Tabs from '../components/Tabs';
import Timeline from '../components/Timeline';
import CityCard from '../components/CityCard';
import NewsCard from '../components/NewsCard';
import { cities } from '../content/cities';
import { newsItems } from '../content/news';
import PartnerCarousel from '../components/PartnerCarousel';
import HeroBanner from '../components/HeroBanner';
import { resolveAssetUrl } from '../utils/assets';

export default function About() {
  const { t } = useTranslation();
  const latestNews = newsItems.slice(0, 3);

  const timelineItems = [
    {
      title: `WP3: ${t('about.wp1')}`,
      description: t('about.wp1Desc'),
      period: '2026-2027 school year',
      status: 'completed' as const,
    },
    {
      title: `WP4: ${t('about.wp2')}`,
      description: t('about.wp2Desc'),
      period: 'Planned from Dec 2026',
      status: 'active' as const,
    },
    {
      title: `WP5: ${t('about.wp3')}`,
      description: t('about.wp3Desc'),
      period: '2026-2028 project plan',
      status: 'upcoming' as const,
    },
    {
      title: `WP6: ${t('about.wp4')}`,
      description: t('about.wp4Desc'),
      period: '2026-2028 project plan',
      status: 'upcoming' as const,
    },
  ];

  const methodologySteps = [
    { key: '1', icon: '🗺️', color: 'bg-secondary' },
    { key: '2', icon: '🤝', color: 'bg-accent-peach' },
    { key: '3', icon: '🔍', color: 'bg-accent-yellow' },
  ];

  const tabs = ['academic', 'community', 'guidelines', 'policy'].map((id) => ({
    id,
    label: t(`results.${id}.label`),
    content: (
      <Card hover={false}>
        <h3 className="text-xl font-bold text-navy mb-4">{t(`results.${id}.title`)}</h3>
        <p className="text-navy-light leading-relaxed max-w-3xl">{t(`results.${id}.text`)}</p>
        <ul className="mt-6 space-y-3 list-disc pl-5 text-navy-light leading-relaxed max-w-3xl">
          {(t(`results.${id}.items`, { returnObjects: true }) as string[]).map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Card>
    ),
  }));

  return (
    <>
      <SEO
        title="About"
        description="SafePathways combines spatial analysis and participatory research to support children’s active and independent mobility in 15-minute neighbourhoods across Europe and Asia."
      />

      {/* ── Hero ── */}
      <HeroBanner
        title={t('home.heroTitle')}
        subtitle={t('home.heroSubtitle')}
        bannerSrc={resolveAssetUrl('banners/main.png')}
        bannerAlt="Safe Pathways for Every Child"
        className="min-h-[340px] sm:min-h-[420px] md:min-h-[480px]"
        contentClassName="max-w-2xl"
        showWave={true}
      >
        <Button as="link" to="/cities" size="lg">
          {t('home.heroCta')}
        </Button>
        <Button
          as="a"
          href="https://dutpartnership.eu/projects/safepathways"
          target="_blank"
          rel="noopener noreferrer"
          variant="outline"
          size="lg"
        >
          {t('home.heroCtaSecondary')}
        </Button>
      </HeroBanner>

      {/* ── The Challenge ── */}
      <Section bg="cream" id="challenge">
        <div className="max-w-4xl mx-auto">
          <SectionHeader title={t('about.challengeTitle')} />
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-lg text-navy-light leading-relaxed text-center"
          >
            {t('about.challengeText')}
          </motion.p>
        </div>
      </Section>

      {/* ── Europe vs Taiwan ── */}
      <Section bg="white">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <SectionHeader title={t('about.contextTitle')} centered={false} />
            <p className="text-navy-light leading-relaxed">{t('about.contextText')}</p>
          </div>
          <Card hover={false} className="bg-secondary-light p-8">
            <div className="grid grid-cols-2 gap-6 text-center">
              <div>
                <div className="flex justify-center mb-3" aria-hidden="true">
                  <img src={resolveAssetUrl('flags/eu.svg')} alt="" className="w-12 h-12 rounded-full object-cover shadow-xs" />
                </div>
                <h3 className="font-bold text-navy">{t('about.europeTitle')}</h3>
                <p className="text-sm text-navy-light mt-1">{t('about.europeText')}</p>
              </div>
              <div>
                <div className="flex justify-center mb-3" aria-hidden="true">
                  <img src={resolveAssetUrl('flags/tw.png')} alt="" className="w-12 h-12 rounded-full object-cover shadow-xs" />
                </div>
                <h3 className="font-bold text-navy">{t('about.taiwanTitle')}</h3>
                <p className="text-sm text-navy-light mt-1">{t('about.taiwanText')}</p>
              </div>
            </div>
            <p className="mt-6 pt-6 border-t border-secondary text-center text-sm font-semibold text-primary">
              {t('about.contextSummary')}
            </p>
          </Card>
        </div>
      </Section>

      {/* ── Project Aims ── */}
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

      {/* ── Methodology ── */}
      <Section bg="white" id="methodology">
        <SectionHeader title={t('about.methodologyTitle')} />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {methodologySteps.map((step, i) => (
            <Card key={step.key} delay={i * 0.1} className="text-center relative">
              <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-cream flex items-center justify-center text-sm font-bold text-primary">
                {i + 1}
              </div>
              <div
                className={`w-16 h-16 rounded-2xl ${step.color} flex items-center justify-center mx-auto mb-4`}
              >
                <span className="text-3xl" aria-hidden="true">{step.icon}</span>
              </div>
              <h3 className="text-xl font-bold text-navy">
                {t(`about.method${step.key}Title`)}
              </h3>
              <p className="mt-3 text-navy-light text-sm leading-relaxed">
                {t(`about.method${step.key}Text`)}
              </p>
            </Card>
          ))}
        </div>
      </Section>

      {/* ── Timeline ── */}
      <Section bg="cream">
        <SectionHeader title={t('about.timelineTitle')} />
        <div className="max-w-4xl mx-auto">
          <Timeline items={timelineItems} />
        </div>
      </Section>

      {/* ── Our Cities ── */}
      <Section bg="white">
        <SectionHeader
          title={t('home.citiesTitle')}
          subtitle={t('home.citiesSubtitle')}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cities.map((city, i) => (
            <CityCard key={city.slug} city={city} delay={i * 0.1} />
          ))}
        </div>
      </Section>

      {/* ── Results ── */}
      <Section bg="secondary" id="results">
        <SectionHeader
          title={t('results.title')}
          subtitle={t('results.subtitle')}
        />
        <Tabs tabs={tabs} />
      </Section>

      {/* ── Intended Users ── */}
      <Section bg="cream" id="who-its-for">
        <SectionHeader title={t('audiences.title')} subtitle={t('audiences.subtitle')} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {['education', 'research', 'practice', 'municipalities'].map((id) => (
            <div key={id} className="surface-card rounded-2xl p-6 sm:p-8 shadow-sm">
              <h3 className="text-xl font-bold text-navy">{t(`audiences.${id}.title`)}</h3>
              <p className="mt-3 text-navy-light leading-relaxed">{t(`audiences.${id}.text`)}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ── Latest News ── */}
      <Section bg="white">
        <SectionHeader
          title={t('home.newsTitle')}
          subtitle={t('home.newsSubtitle')}
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {latestNews.map((item, i) => (
            <NewsCard key={item.id} item={item} delay={i * 0.1} />
          ))}
        </div>
        <div className="text-center mt-10">
          <Button as="link" to="/news" variant="outline">
            View all news →
          </Button>
        </div>
      </Section>

      {/* ── Partners Carousel Strip ── */}
      <Section bg="cream" fullWidth className="overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-8 sm:mb-12">
          <SectionHeader
            title={t('home.partnersTitle')}
            subtitle={t('home.partnersSubtitle')}
          />
        </div>
        <PartnerCarousel />
      </Section>
    </>
  );
}
