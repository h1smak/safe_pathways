import type { ReactNode } from 'react';

interface SectionProps {
  children: ReactNode;
  className?: string;
  bg?: 'cream' | 'white' | 'secondary' | 'primary' | 'peach';
  id?: string;
}

const bgClasses: Record<NonNullable<SectionProps['bg']>, string> = {
  cream: 'bg-cream',
  white: 'bg-white',
  secondary: 'bg-secondary-light',
  primary: 'bg-primary text-white',
  peach: 'bg-accent-peach-light',
};

export default function Section({ children, className = '', bg = 'cream', id }: SectionProps) {
  return (
    <section id={id} className={`py-16 md:py-24 ${bgClasses[bg]} ${className}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  );
}
