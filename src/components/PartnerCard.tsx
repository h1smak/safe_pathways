import Card from './Card';
import PartnerLogo from './PartnerLogo';
import type { Partner } from '../content/partners';

interface PartnerCardProps {
  partner: Partner;
  delay?: number;
}

export default function PartnerCard({ partner, delay = 0 }: PartnerCardProps) {
  return (
    <Card delay={delay} className="group flex flex-col items-center text-center h-full">
      {/* Partner Logo */}
      <PartnerLogo partner={partner} size="md" className="mb-4" />

      <h3 className="text-lg font-bold text-navy transition-colors group-hover:text-primary">
        {partner.name}
      </h3>
      <p className="text-sm text-primary font-semibold mt-1">{partner.country}</p>
      <p className="text-sm text-navy-light mt-2 flex-1">{partner.role}</p>
      <a
        href={partner.url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:text-primary-dark transition-colors"
        aria-label={`Visit ${partner.name} website (opens in new tab)`}
      >
        <span>Visit website</span>
        <span aria-hidden="true">↗</span>
      </a>
    </Card>
  );
}


