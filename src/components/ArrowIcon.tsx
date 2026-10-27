export default function ArrowIcon({ direction = 'right', className = '' }: {
  direction?: 'left' | 'right';
  className?: string;
}) {
  return (
    <svg className={`city-arrow ${className}`} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {direction === 'left' ? <path d="M20 12H4m7-7-7 7 7 7" /> : <path d="M4 12h16m-7-7 7 7-7 7" />}
    </svg>
  );
}
