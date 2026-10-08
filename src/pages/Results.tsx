import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import Section from '../components/Section';
import SectionHeader from '../components/SectionHeader';
import Tabs from '../components/Tabs';
import Card from '../components/Card';

export default function Results() {
  const { t } = useTranslation();

  const resourcePlaceholders = [
    { title: 'Co-Mapping Toolkit', type: 'PDF', size: '2.4 MB' },
    { title: 'Cross-City Comparison Report', type: 'PDF', size: '5.1 MB' },
    { title: 'Children\'s Mobility Data Dashboard', type: 'Interactive', size: '—' },
    { title: 'Policy Brief: Safe Routes to School', type: 'PDF', size: '1.8 MB' },
    { title: 'Design Guidelines for Child-Friendly Streets', type: 'PDF', size: '3.2 MB' },
  ];

  const publicationPlaceholders = [
    {
      authors: 'SafePathways Consortium',
      title: 'Trust, Design, and Children\'s Active Mobility: A Cross-Cultural Perspective',
      venue: 'Working Paper',
      year: '2027',
      status: 'Forthcoming',
    },
    {
      authors: 'SafePathways Consortium',
      title: 'Co-Mapping with Children: Methodological Innovations for Participatory Urban Research',
      venue: 'Working Paper',
      year: '2027',
      status: 'Forthcoming',
    },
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
              { title: 'Children\'s Perception of Safety', desc: 'How children\'s mental maps of safety differ from adult assessments across cultures.' },
              { title: 'The Role of Community Trust', desc: 'Quantifying the relationship between intergenerational trust and children\'s independent mobility.' },
              { title: 'Intermediate Spaces', desc: 'The overlooked role of courtyards, alleys, and semi-public spaces in children\'s mobility networks.' },
              { title: 'Cultural Factors in Active Mobility', desc: 'How cultural norms and parenting styles shape children\'s freedom to move.' },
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
              { icon: '🤝', title: 'Social Safety Net Model', desc: 'Community agreements inspired by Taiwan\'s approach to collective child safety.' },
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
                'Translating children\'s input into actionable design proposals',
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
              { title: 'Child-Centred Urban Planning', desc: 'Integrating children\'s perspectives into statutory planning processes.' },
              { title: 'Cross-Sector Collaboration', desc: 'Coordinating education, transport, and social policy for children\'s mobility.' },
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
        title="Results & Resources"
        description="Explore SafePathways research findings, solution concepts, design guidelines, and policy recommendations for children's safe active mobility."
      />

      {/* Hero */}
      <section className="bg-primary py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" aria-hidden="true">
          <svg className="absolute right-0 bottom-0 w-80 h-80" viewBox="0 0 400 400">
            <circle cx="350" cy="350" r="200" fill="white" />
          </svg>
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-extrabold text-white"
          >
            {t('results.title')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-xl text-white/80 max-w-2xl"
          >
            {t('results.subtitle')}
          </motion.p>
        </div>
      </section>

      {/* Tabs */}
      <Section bg="cream">
        <Tabs tabs={tabs} />
      </Section>

      {/* Downloads */}
      <Section bg="white">
        <SectionHeader title={t('results.downloadTitle')} />
        <div className="max-w-3xl mx-auto space-y-3">
          {resourcePlaceholders.map((res, i) => (
            <Card key={res.title} delay={i * 0.06} className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center shrink-0">
                  <span className="text-sm font-bold text-primary">{res.type === 'PDF' ? '📄' : '🔗'}</span>
                </div>
                <div>
                  <h4 className="font-semibold text-navy text-sm">{res.title}</h4>
                  <p className="text-xs text-navy-light">{res.type} • {res.size}</p>
                </div>
              </div>
              {/* TODO: Add actual download links */}
              <button className="px-4 py-2 rounded-lg bg-primary text-white text-xs font-semibold hover:bg-primary-dark transition-colors cursor-pointer" disabled>
                Coming soon
              </button>
            </Card>
          ))}
        </div>
      </Section>

      {/* Publications */}
      <Section bg="cream">
        <SectionHeader title={t('results.publicationsTitle')} />
        <div className="max-w-3xl mx-auto">
          <p className="text-center text-navy-light mb-8">{t('results.comingSoon')}</p>
          {publicationPlaceholders.map((pub, i) => (
            <Card key={pub.title} delay={i * 0.1} className="mb-4">
              <p className="text-sm text-navy-light">{pub.authors} ({pub.year})</p>
              <h4 className="font-bold text-navy mt-1">{pub.title}</h4>
              <div className="flex items-center gap-2 mt-2">
                <span className="text-xs text-navy-light">{pub.venue}</span>
                <span className="px-2 py-0.5 rounded-full bg-accent-yellow text-xs font-semibold text-navy">
                  {pub.status}
                </span>
              </div>
            </Card>
          ))}
        </div>
      </Section>
    </>
  );
}
