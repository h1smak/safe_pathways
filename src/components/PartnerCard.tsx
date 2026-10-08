import Card from './Card';
import type { Partner } from '../content/partners';

interface PartnerCardProps {
  partner: Partner;
  delay?: number;
}

export default function PartnerCard({ partner, delay = 0 }: PartnerCardProps) {
  return (
    <Card delay={delay} className="flex flex-col items-center text-center h-full">
      {/* Placeholder logo */}
      <div className="w-20 h-20 rounded-2xl bg-secondary-light flex items-center justify-center mb-4">
        <span className="text-xl font-bold text-primary font-heading">
          {partner.logoPlaceholder}
        </span>
      </div>
      <h3 className="text-lg font-bold text-navy">{partner.name}</h3>
      <p className="text-sm text-primary font-semibold mt-1">{partner.country}</p>
      <p className="text-sm text-navy-light mt-2 flex-1">{partner.role}</p>
      <a
        href={partner.url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 text-sm font-semibold text-primary hover:text-primary-dark transition-colors"
        aria-label={`Visit ${partner.name} website (opens in new tab)`}
      >
        Visit website ↗
      </a>
    </Card>
  );
}
