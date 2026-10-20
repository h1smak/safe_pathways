import { motion } from 'framer-motion';

interface HeroBannerProps {
  title: string;
  subtitle?: string;
  bannerSrc: string;
  bannerAlt?: string;
  className?: string;
}

export default function HeroBanner({
  title,
  subtitle,
  bannerSrc,
  bannerAlt = '',
  className = '',
}: HeroBannerProps) {
  return (
    <section
      className={`relative w-full overflow-hidden min-h-[260px] sm:min-h-[300px] md:h-[400px] flex items-center bg-cream border-b border-secondary/40 ${className}`}
    >
      {/* Banner image: spans 100% full width of the screen */}
      <img
        src={bannerSrc}
        alt={bannerAlt}
        className="absolute inset-0 w-full h-full object-cover object-right md:object-center select-none"
        loading="eager"
        fetchPriority="high"
      />

      {/* Soft gradient overlay on the text area for contrast & readability */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/50 to-transparent sm:from-white/75 sm:via-white/30 sm:to-transparent pointer-events-none"
        aria-hidden="true"
      />

      {/* Text content aligned with main max-w-7xl page grid */}
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full py-12 sm:py-16 md:py-0">
        <div className="max-w-xl">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-navy tracking-tight"
          >
            {title}
          </motion.h1>
          {subtitle && (
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mt-3 sm:mt-4 text-base sm:text-lg md:text-xl text-navy-light/90 font-medium max-w-lg leading-relaxed"
            >
              {subtitle}
            </motion.p>
          )}
        </div>
      </div>
    </section>
  );
}
