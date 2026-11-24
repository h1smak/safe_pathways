import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import CityImage from './CityImage';
import ArrowIcon from './ArrowIcon';
import type { CityData } from '../content/cities';

interface CityCardProps {
  city: CityData;
  delay?: number;
}

export default function CityCard({ city, delay = 0 }: CityCardProps) {
  const { t } = useTranslation();
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay }}
      className="h-full"
    >
      <Link
        to={`/cities/${city.slug}`}
        className="group flex flex-col h-full rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-lg transition-all duration-300 no-underline border border-secondary/20"
        aria-label={t('ui.exploreLabel', { city: t(`cities.${city.slug}.name`), country: t(`cities.${city.slug}.country`) })}
      >
        {/* Banner with high-res city image or fallback */}
        <div
          className="relative h-48 sm:h-52 w-full overflow-hidden flex items-center justify-center shrink-0"
          style={{ backgroundColor: city.color }}
        >
          <CityImage
            city={city}
            className="w-full h-full"
            imgClassName="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            showFallbackIcon={false}
          />

          {/* Floating flag badge in top left corner */}
          <div className="absolute top-3 left-3 w-9 h-9 rounded-full bg-white/90 backdrop-blur-md shadow-md border border-white/80 p-1 flex items-center justify-center transition-transform duration-300 group-hover:scale-110 z-10">
            <img
              src={city.flag}
              alt=""
              className="w-full h-full rounded-full object-cover shadow-2xs shrink-0"
              aria-hidden="true"
            />
          </div>

          {/* Decorative wave path transition into white card body */}
          <svg
            className="absolute bottom-0 left-0 w-full h-6 text-white pointer-events-none z-10"
            viewBox="0 0 400 30"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M0 30 Q100 0, 200 15 Q300 30, 400 10 L400 30 Z"
              fill="currentColor"
            />
          </svg>
        </div>

        {/* Card Content */}
        <div className="p-5 flex flex-col flex-1">
          <h3 className="text-xl font-bold text-navy group-hover:text-primary transition-colors">
            {t(`cities.${city.slug}.name`)}
          </h3>
          <p className="text-sm text-navy-light mt-1 flex-1">{t(`cities.${city.slug}.neighbourhood`)}</p>
          <div className="mt-4 pt-3 border-t border-secondary/20 flex items-center justify-between text-xs font-semibold text-primary">
            <span className="group-hover:underline">{t('ui.explore')}</span>
            <ArrowIcon className="transition-transform duration-300 group-hover:translate-x-1" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
