import { useTranslation } from 'react-i18next';
import SEO from '../components/SEO';
import Section from '../components/Section';
import PartnerCard from '../components/PartnerCard';
import HeroBanner from '../components/HeroBanner';
import { resolveAssetUrl } from '../utils/assets';
import { partners } from '../content/partners';

export default function Partners() {
  const { t } = useTranslation();

  return (
    <>
      <SEO
        title="Our Partners"
        description="Meet the SafePathways consortium: universities, municipalities, and organisations working together for children's safe active mobility."
      />

      {/* Hero */}
      <HeroBanner
        title={t('partners.title')}
        subtitle={t('partners.subtitle')}
        bannerSrc={resolveAssetUrl('banners/partners.png')}
      />

      {/* Partner cards */}
      <Section bg="cream">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {partners.map((partner, i) => (
            <PartnerCard key={partner.name} partner={partner} delay={i * 0.08} />
          ))}
        </div>
      </Section>
    </>
  );
}


