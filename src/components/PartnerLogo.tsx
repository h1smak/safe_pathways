import { useState, useMemo, useRef, useEffect } from 'react';
import type { Partner } from '../content/partners';

interface PartnerLogoProps {
  partner: Partner;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  imgClassName?: string;
}

const sizeClasses = {
  sm: 'w-20 h-20 text-lg p-2.5',
  md: 'w-24 h-24 sm:w-28 sm:h-28 text-xl p-3',
  lg: 'w-32 h-32 sm:w-36 sm:h-36 text-2xl p-4',
  xl: 'w-36 h-36 sm:w-40 sm:h-40 md:w-48 md:h-48 text-3xl p-4 sm:p-6',
};

/**
 * Ensures path is prefixed with Vite's BASE_URL (e.g. '/safe_pathways/')
 */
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

export default function PartnerLogo({
  partner,
  size = 'md',
  className = '',
  imgClassName = '',
}: PartnerLogoProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);

  // Generate prioritized candidate image paths to try
  const candidateUrls = useMemo(() => {
    const urls: string[] = [];

    const add = (raw: string) => {
      const resolved = resolveAssetUrl(raw);
      if (resolved && !urls.includes(resolved)) {
        urls.push(resolved);
      }
    };

    // 1. Primary path from partner.logo (e.g. /images/partners/rtu.png)
    if (partner.logo) {
      add(partner.logo);
    }

    // 2. Fallbacks based on ID
    if (partner.id) {
      add(`images/partners/${partner.id}.png`);
      add(`images/partners/${partner.id}.jpg`);
      add(`images/partners/${partner.id}.webp`);
    }

    // 3. Fallbacks based on initials or name
    if (partner.logoPlaceholder) {
      add(`images/partners/${partner.logoPlaceholder.toLowerCase()}.png`);
    }

    if (partner.name) {
      add(`images/partners/${partner.name}.png`);
    }

    return urls;
  }, [partner.logo, partner.id, partner.logoPlaceholder, partner.name]);

  const [candidateIndex, setCandidateIndex] = useState(0);
  const [hasError, setHasError] = useState(false);

  // Reset state whenever candidateUrls change
  useEffect(() => {
    setCandidateIndex(0);
    setHasError(candidateUrls.length === 0);
  }, [candidateUrls]);

  const currentSrc = candidateUrls[candidateIndex];

  const handleImageError = () => {
    if (candidateIndex + 1 < candidateUrls.length) {
      // Try next candidate path / extension
      setCandidateIndex((prev) => prev + 1);
    } else {
      // All candidate URLs failed, fall back to monogram
      setHasError(true);
    }
  };

  const containerSizeClass = sizeClasses[size];

  // If no image candidates or all candidate URLs failed to load, show monogram badge
  if (hasError || !currentSrc) {
    return (
      <div
        className={`rounded-2xl bg-secondary-light flex items-center justify-center font-bold text-primary font-heading shadow-xs select-none ${containerSizeClass} ${className}`}
        aria-hidden="true"
      >
        <span>{partner.logoPlaceholder}</span>
      </div>
    );
  }

  return (
    <div
      className={`relative rounded-2xl bg-white border border-secondary-light/70 shadow-xs flex items-center justify-center overflow-hidden transition-all duration-300 group-hover:shadow-md group-hover:border-primary/20 ${containerSizeClass} ${className}`}
    >
      <img
        ref={imgRef}
        key={currentSrc}
        src={currentSrc}
        alt={`${partner.name} logo`}
        width={128}
        height={128}
        decoding="async"
        onError={handleImageError}
        className={`w-full h-full object-contain filter drop-shadow-xs ${imgClassName}`}
      />
    </div>
  );
}
