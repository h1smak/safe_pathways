import { useTranslation } from 'react-i18next';
import Card from './Card';
import PartnerLogo from './PartnerLogo';
import type { Partner } from '../content/partners';

interface PartnerCardProps {
  partner: Partner;
  delay?: number;
}

export default function PartnerCard({ partner, delay = 0 }: PartnerCardProps) {
  const { t } = useTranslation();
  return (
    <Card delay={delay} className="group flex flex-col items-center text-center h-full">
      {/* Partner Logo */}
      <PartnerLogo partner={partner} size="md" className="mb-4" />

      <h3 className="text-lg font-bold text-navy transition-colors group-hover:text-primary">
        {partner.name}
      </h3>
      <p className="text-sm text-primary font-semibold mt-1">{t(`partnerContent.${partner.id}.country`)}</p>
      <p className="text-sm text-navy-light mt-2 flex-1">{t(`partnerContent.${partner.id}.role`)}</p>
      <a
        href={partner.url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:text-primary-dark transition-colors"
        aria-label={t('ui.visitLabel', { name: partner.name })}
      >
        <span>{t('ui.visit')}</span>
        <span aria-hidden="true">↗</span>
      </a>
    </Card>
  );
}


