import { useState, useMemo, useRef, useEffect } from 'react';
import type { CityData } from '../content/cities';

interface CityImageProps {
  city: CityData;
  className?: string;
  imgClassName?: string;
  alt?: string;
  showFallbackIcon?: boolean;
}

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

export default function CityImage({
  city,
  className = '',
  imgClassName = '',
  alt,
  showFallbackIcon = true,
}: CityImageProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);

  // Generate candidate image paths in priority order
  const candidateUrls = useMemo(() => {
    const urls: string[] = [];

    const add = (raw: string) => {
      const resolved = resolveAssetUrl(raw);
      if (resolved && !urls.includes(resolved)) {
        urls.push(resolved);
      }
    };

    // 1. Direct path from city.image (e.g. /images/cities/riga.png)
    if (city.image) {
      add(city.image);
    }

    // 2. Candidate paths by slug
    if (city.slug) {
      add(`images/cities/${city.slug}.png`);
      add(`images/cities/${city.slug}.jpg`);
      add(`images/cities/${city.slug}.jpeg`);
      add(`images/cities/${city.slug}.webp`);
    }

    // 3. Candidate path by name
    if (city.name) {
      add(`images/cities/${city.name.toLowerCase()}.png`);
    }

    return urls;
  }, [city.image, city.slug, city.name]);

  const [candidateIndex, setCandidateIndex] = useState(0);
  const [hasError, setHasError] = useState(false);

  // Reset state if city or candidateUrls change
  useEffect(() => {
    setCandidateIndex(0);
    setHasError(candidateUrls.length === 0);
  }, [candidateUrls]);

  const currentSrc = candidateUrls[candidateIndex];

  const handleImageError = () => {
    if (candidateIndex + 1 < candidateUrls.length) {
      setCandidateIndex((prev) => prev + 1);
    } else {
      setHasError(true);
    }
  };

  // If no image candidates or all candidates failed to load, display styled fallback
  if (hasError || !currentSrc) {
    return (
      <div
        className={`w-full h-full flex items-center justify-center relative overflow-hidden select-none ${className}`}
        style={{ backgroundColor: city.color }}
        aria-hidden="true"
      >
        {showFallbackIcon && (
          <span className="text-6xl transition-transform duration-300 group-hover:scale-110">
            {city.icon}
          </span>
        )}
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-full overflow-hidden ${className}`}
      style={{ backgroundColor: city.color }}
    >
      <img
        ref={imgRef}
        key={currentSrc}
        src={currentSrc}
        alt={alt || `${city.name}, ${city.country} – SafePathways case study neighbourhood ${city.neighbourhood}`}
        decoding="async"
        onError={handleImageError}
        className={`w-full h-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
