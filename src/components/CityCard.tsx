import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { CityData } from '../content/cities';

interface CityCardProps {
  city: CityData;
  delay?: number;
}

export default function CityCard({ city, delay = 0 }: CityCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay }}
    >
      <Link
        to={`/cities/${city.slug}`}
        className="group block rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-xl transition-all duration-300 no-underline"
        aria-label={`Explore ${city.name}, ${city.country}`}
      >
        {/* Color banner with city icon */}
        <div
          className="relative h-40 flex items-center justify-center overflow-hidden"
          style={{ backgroundColor: city.color }}
        >
          <span className="text-6xl transition-transform duration-300 group-hover:scale-110" role="img" aria-hidden="true">
            {city.icon}
          </span>
          {/* Decorative path SVG */}
          <svg
            className="absolute bottom-0 left-0 w-full h-8 text-white"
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
        <div className="p-5">
          <h3 className="text-xl font-bold text-navy group-hover:text-primary transition-colors">
            {city.name}
          </h3>
          <p className="text-sm text-navy-light mt-1">{city.neighbourhood}</p>
          <p className="text-xs text-primary font-semibold mt-2 uppercase tracking-wide">
            {city.country}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}
