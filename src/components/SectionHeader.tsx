import { motion } from 'framer-motion';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
}

export default function SectionHeader({
  title,
  subtitle,
  centered = true,
  light = false,
}: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5 }}
      className={`mb-10 md:mb-12 ${centered ? 'text-center' : ''}`}
    >
      <h2
        className={`text-3xl md:text-4xl font-bold ${light ? 'text-white' : 'text-navy'}`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-lg max-w-2xl ${centered ? 'mx-auto' : ''} ${
            light ? 'text-white/80' : 'text-navy-light'
          }`}
        >
          {subtitle}
        </p>
      )}
      <div
        className={`mt-6 h-1 w-16 rounded-full ${
          light ? 'bg-accent-yellow' : 'bg-primary'
        } ${centered ? 'mx-auto' : ''}`}
        aria-hidden="true"
      />
    </motion.div>
  );
}
