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

  const methodologySteps = [
    { key: '1', icon: '🗺️', color: 'bg-secondary' },
    { key: '2', icon: '🤝', color: 'bg-accent-peach' },
    { key: '3', icon: '🔍', color: 'bg-accent-yellow' },
  ];

  const tabs = [
    {
      id: 'academic',
      label: t('results.tabAcademic'),
      content: (
        <div>
          <Card hover={false} className="mb-6">
            <h3 className="text-xl font-bold text-navy mb-4">{t('results.academicTitle')}</h3>
            <p className="text-navy-light leading-relaxed">{t('results.academicText')}</p>
          </Card>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                title: "Children's Perception of Safety",
                desc: "How children's mental maps of safety differ from adult assessments across cultures.",
              },
              {
                title: 'The Role of Community Trust',
                desc: "Quantifying the relationship between intergenerational trust and children's independent mobility.",
              },
              {
                title: 'Intermediate Spaces',
                desc: "The overlooked role of courtyards, alleys, and semi-public spaces in children's mobility networks.",
              },
              {
                title: 'Cultural Factors in Active Mobility',
                desc: "How cultural norms and parenting styles shape children's freedom to move.",
              },
            ].map((insight, i) => (
              <Card key={insight.title} delay={i * 0.08}>
                <h4 className="font-bold text-navy">{insight.title}</h4>
                <p className="text-sm text-navy-light mt-2">{insight.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      ),
    },
    {
      id: 'solutions',
      label: t('results.tabSolutions'),
      content: (
        <div>
          <Card hover={false} className="mb-6">
            <h3 className="text-xl font-bold text-navy mb-4">{t('results.solutionsTitle')}</h3>
            <p className="text-navy-light leading-relaxed">{t('results.solutionsText')}</p>
          </Card>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { icon: '🛤️', title: 'Courtyard Connectors', desc: 'Safe, marked paths linking residential courtyards to schools through quiet routes.' },
              { icon: '🚸', title: 'Play Streets', desc: 'Temporary street closures during school hours to create safe spaces for walking and cycling.' },
              { icon: '🏪', title: 'Safe Haven Network', desc: 'Local shops and businesses marked as trusted places where children can seek help.' },
              { icon: '🚶', title: 'Walking Bus', desc: 'Organised group walking routes to school supervised by parent volunteers.' },
              { icon: '🎨', title: 'Child-Designed Wayfinding', desc: 'Colourful route markers designed by children to connect key neighbourhood destinations.' },
              { icon: '🤝', title: 'Social Safety Net Model', desc: "Community agreements inspired by Taiwan's approach to collective child safety." },
            ].map((solution, i) => (
              <Card key={solution.title} delay={i * 0.08}>
                <span className="text-2xl" aria-hidden="true">{solution.icon}</span>
                <h4 className="font-bold text-navy mt-2">{solution.title}</h4>
                <p className="text-sm text-navy-light mt-2">{solution.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      ),
    },
    {
      id: 'guidelines',
      label: t('results.tabGuidelines'),
      content: (
        <div>
          <Card hover={false} className="mb-6">
            <h3 className="text-xl font-bold text-navy mb-4">{t('results.guidelinesTitle')}</h3>
            <p className="text-navy-light leading-relaxed">{t('results.guidelinesText')}</p>
          </Card>
          <div className="bg-accent-peach-light rounded-2xl p-8">
            <h4 className="font-bold text-navy mb-4">Key Guideline Topics</h4>
            <ul className="space-y-3">
              {[
                'How to conduct co-mapping workshops with children aged 7–18',
                'Age-appropriate research methods for participatory urban design',
                'Ethical considerations when involving children in research',
                "Translating children's input into actionable design proposals",
                'Building trust with diverse communities for genuine co-creation',
              ].map((guideline) => (
                <li key={guideline} className="flex items-start gap-3">
                  <span className="mt-1 w-2 h-2 rounded-full bg-primary shrink-0" aria-hidden="true" />
                  <span className="text-navy-light text-sm">{guideline}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ),
    },
    {
      id: 'policy',
      label: t('results.tabPolicy'),
      content: (
        <div>
          <Card hover={false} className="mb-6">
            <h3 className="text-xl font-bold text-navy mb-4">{t('results.policyTitle')}</h3>
            <p className="text-navy-light leading-relaxed">{t('results.policyText')}</p>
          </Card>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { title: 'Safe Routes to School', desc: 'Infrastructure and programme recommendations for safer school journeys.' },
              { title: 'Community Safety Governance', desc: 'Policy frameworks for formalising community-based child safety networks.' },
              { title: 'Child-Centred Urban Planning', desc: "Integrating children's perspectives into statutory planning processes." },
              { title: 'Cross-Sector Collaboration', desc: "Coordinating education, transport, and social policy for children's mobility." },
            ].map((policy, i) => (
              <Card key={policy.title} delay={i * 0.08} className="border-l-4 border-primary">
                <h4 className="font-bold text-navy">{policy.title}</h4>
                <p className="text-sm text-navy-light mt-2">{policy.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      ),
    },
  ];

  return (
    <>
      <SEO
        title="About"
        description="SafePathways studies how children aged 7–18 move through their neighbourhoods and proposes solutions to stimulate safe active mobility across Europe and Asia."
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
            <p className="text-navy-light leading-relaxed">
              {t('about.contextText')}
            </p>
          </div>
          <Card hover={false} className="bg-secondary-light p-8">
            <div className="grid grid-cols-2 gap-6 text-center">
              <div>
                <div className="flex justify-center mb-3" aria-hidden="true">
                  <img src={resolveAssetUrl('flags/eu.svg')} alt="Europe" className="w-12 h-12 rounded-full object-cover shadow-xs" />
                </div>
                <h4 className="font-bold text-navy">Europe</h4>
                <p className="text-sm text-navy-light mt-1">Infrastructure-focused approaches</p>
              </div>
              <div>
                <div className="flex justify-center mb-3" aria-hidden="true">
                  <img src={resolveAssetUrl('flags/tw.png')} alt="Taiwan" className="w-12 h-12 rounded-full object-cover shadow-xs" />
                </div>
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
              {i < 2 && (
                <div className="hidden md:block absolute -right-4 top-1/2 -translate-y-1/2 z-10 text-primary text-2xl" aria-hidden="true">
                  →
                </div>
              )}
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
