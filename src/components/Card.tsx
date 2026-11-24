import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  delay?: number;
}

export default function Card({ children, className = '', hover = true, delay = 0 }: CardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay }}
      className={`surface-card rounded-2xl p-6 shadow-sm ${
        hover
          ? 'transition-shadow duration-300 hover:shadow-md hover:-translate-y-0.5'
          : ''
      } ${className}`}
    >
      {children}
    </motion.div>
  );
}
