import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

interface TimelineItem {
  title: string;
  description: string;
  period: string;
  status: 'completed' | 'active' | 'upcoming';
}

interface TimelineProps {
  items: TimelineItem[];
}

const statusColors = {
  completed: 'bg-accent-green border-accent-green-dark',
  active: 'bg-primary border-primary-dark',
  upcoming: 'bg-secondary border-secondary',
};

const statusDotColors = {
  completed: 'bg-accent-green-dark',
  active: 'bg-primary animate-pulse',
  upcoming: 'bg-secondary',
};

export default function Timeline({ items }: TimelineProps) {
  const { t } = useTranslation();
  return (
    <div className="relative" role="list" aria-label={t('about.timelineTitle')}>
      {/* Vertical line */}
      <div
        className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-secondary"
        aria-hidden="true"
      />

      {items.map((item, i) => (
        <motion.div
          key={item.title}
          initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5, delay: i * 0.1 }}
          role="listitem"
          className={`relative flex flex-col md:flex-row items-start mb-12 ${
            i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
          }`}
        >
          {/* Dot */}
          <div className="absolute left-6 md:left-1/2 -translate-x-1/2 z-10">
            <div
              className={`w-4 h-4 rounded-full border-2 ${statusDotColors[item.status]}`}
            />
          </div>

          {/* Content card */}
          <div
            className={`ml-14 md:ml-0 md:w-[calc(50%-2rem)] ${
              i % 2 === 0 ? 'md:pr-8 md:text-right' : 'md:pl-8'
            }`}
          >
            <div
              className={`inline-block px-3 py-1 rounded-full text-xs font-semibold mb-2 ${statusColors[item.status]} ${
                item.status === 'active' ? 'text-white' : 'text-navy'
              }`}
            >
              {item.period}
            </div>
            <h3 className="text-lg font-bold text-navy">{item.title}</h3>
            <p className="text-navy-light mt-1 text-sm">{item.description}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
