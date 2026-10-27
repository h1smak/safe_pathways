import { motion } from 'framer-motion';

interface HeroBannerProps {
  title: string;
  titleAs?: 'h1' | 'p';
  subtitle?: string;
  bannerSrc: string;
  mobileBannerSrc?: string;
  bannerAlt?: string;
  className?: string;
  contentClassName?: string;
  imageClassName?: string;
  children?: React.ReactNode;
  showWave?: boolean;
  waveFill?: string;
}

export default function HeroBanner({
  title,
  titleAs = 'h1',
  subtitle,
  bannerSrc,
  mobileBannerSrc,
  bannerAlt = '',
  className = '',
  contentClassName = 'max-w-xl',
  imageClassName = 'object-[75%_center] md:object-center',
  children,
  showWave = false,
  waveFill = '#f8f2e0',
}: HeroBannerProps) {
  const Title = titleAs === 'h1' ? motion.h1 : motion.p;
  return (
    <section
      className={`relative w-full overflow-hidden min-h-[280px] sm:min-h-[320px] md:min-h-[400px] flex items-center bg-cream ${
        showWave ? '' : 'border-b border-secondary/40'
      } ${className}`}
    >
      {/* Banner image: spans 100% full width of the screen */}
      <picture className="absolute inset-0 w-full h-full">
        {mobileBannerSrc && (
          <source media="(max-width: 639px)" srcSet={mobileBannerSrc} />
        )}
        <img
          src={bannerSrc}
          alt={bannerAlt}
          className={`w-full h-full object-cover select-none ${imageClassName}`}
          loading="eager"
          fetchPriority="high"
        />
      </picture>

      {/* Soft gradient overlay on the text area for contrast & readability */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-white/95 via-white/85 to-white/90 sm:bg-gradient-to-r sm:from-white/95 sm:via-white/60 sm:to-transparent pointer-events-none"
        aria-hidden="true"
      />

      {/* Text content aligned with main max-w-7xl page grid */}
      <div
        className={`relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full py-10 sm:py-16 ${
          showWave ? 'pb-16 sm:pb-20 md:pb-24' : 'md:py-16'
        }`}
      >
        <div className={contentClassName}>
          <Title
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-navy tracking-tight leading-tight"
          >
            {title}
          </Title>
          {subtitle && (
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mt-3 sm:mt-4 text-sm sm:text-base md:text-xl text-navy-light/90 font-medium max-w-xl md:max-w-2xl leading-relaxed"
            >
              {subtitle}
            </motion.p>
          )}
          {children && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-6 sm:mt-8 flex flex-wrap gap-3 sm:gap-4"
            >
              {children}
            </motion.div>
          )}
        </div>
      </div>

      {/* Wave divider */}
      {showWave && (
        <svg
          className="absolute bottom-0 left-0 w-full h-10 sm:h-12 md:h-16 pointer-events-none z-10"
          viewBox="0 0 1440 60"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0 60 Q360 0, 720 30 Q1080 60, 1440 20 L1440 60 Z" fill={waveFill} />
        </svg>
      )}
    </section>
  );
}
