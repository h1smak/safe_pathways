import { useTranslation } from 'react-i18next';
import PartnerLogo from './PartnerLogo';
import { partners } from '../content/partners';

interface PartnerCarouselProps {
  className?: string;
}

export default function PartnerCarousel({ className = '' }: PartnerCarouselProps) {
  const { t } = useTranslation();
  // Duplicated set per track ensures seamless infinite loop on any screen resolution
  const items = [...partners, ...partners];

  const renderTrack = (ariaHidden: boolean = false) => (
    <div
      className="animate-marquee flex shrink-0 items-center gap-6 sm:gap-8 pr-6 sm:pr-8 group-hover:[animation-play-state:paused]"
      aria-hidden={ariaHidden ? 'true' : undefined}
    >
      {items.map((partner, index) => (
        <a
          key={`${partner.id || partner.name}-${index}-${ariaHidden ? 'clone' : 'main'}`}
          href={partner.url}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={ariaHidden ? -1 : 0}
          className="group/card flex flex-col items-center shrink-0 transition-all duration-300 hover:-translate-y-1 outline-none focus:outline-none focus:ring-0 active:outline-none focus-visible:outline-none select-none rounded-2xl no-underline"
          title={`${partner.name} (${t(`partnerContent.${partner.id}.country`)})`}
          aria-label={t('ui.visitLabel', { name: partner.name })}
        >
          <PartnerLogo
            partner={partner}
            size="xl"
            className="shadow-sm group-hover/card:shadow-xl group-hover/card:border-primary/40 transition-shadow duration-300"
          />
          <div className="mt-3 text-center max-w-[150px] sm:max-w-[170px] md:max-w-[190px] select-none">
            <span className="block text-xs sm:text-sm font-bold text-navy group-hover/card:text-primary transition-colors truncate">
              {partner.name}
            </span>
            <span className="block text-[11px] sm:text-xs text-primary font-semibold mt-0.5">
              {t(`partnerContent.${partner.id}.country`)}
            </span>
          </div>
        </a>
      ))}
    </div>
  );

  return (
    <div className={`relative w-full overflow-hidden group py-6 sm:py-8 ${className}`}>
      {/* Soft gradient masks on left and right edges */}
      <div
        className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 sm:w-28 md:w-44 z-10 bg-gradient-to-r from-cream via-cream/80 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 sm:w-28 md:w-44 z-10 bg-gradient-to-l from-cream via-cream/80 to-transparent"
        aria-hidden="true"
      />

      {/* Infinite scrolling marquee track with vertical padding to prevent hover clipping */}
      <div className="flex select-none py-3">
        {renderTrack(false)}
        {renderTrack(true)}
      </div>
    </div>
  );
}
