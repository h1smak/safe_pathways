import { useState } from 'react';

interface BrandLogoProps {
  className?: string;
  size?: number | string;
  alt?: string;
}

function resolveAssetUrl(path: string): string {
  if (!path) return '';
  if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('data:')) {
    return path;
  }
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  const baseUrl = import.meta.env.BASE_URL || '/';
  const prefix = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  return `${prefix}${cleanPath}`;
}

export default function BrandLogo({ className = 'h-10 w-auto', alt = 'SafePathways' }: BrandLogoProps) {
  const [hasError, setHasError] = useState(false);
  const logoUrl = resolveAssetUrl('logo.svg');

  if (hasError) {
    // Graceful fallback inline SVG
    return (
      <svg
        viewBox="0 0 32 32"
        aria-hidden="true"
        className={`shrink-0 ${className}`}
      >
        <circle cx="16" cy="16" r="15" fill="#4680ad" />
        <path
          d="M8 22 Q12 10, 16 14 Q20 18, 24 10"
          stroke="#ffdca6"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
        />
        <circle cx="8" cy="22" r="2" fill="#fadcc4" />
        <circle cx="24" cy="10" r="2" fill="#e2de80" />
      </svg>
    );
  }

  return (
    <img
      src={logoUrl}
      alt={alt}
      onError={() => setHasError(true)}
      className={`shrink-0 object-contain ${className}`}
    />
  );
}
