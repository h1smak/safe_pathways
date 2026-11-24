import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import type { CityData } from '../content/cities';
import CityImage from './CityImage';
import { CITY_PHOTO_EXTENSIONS, resolveAssetUrl } from '../utils/assets';

/** Each slot can be replaced independently; missing photos retain the city artwork. */
export function CityPhoto({ city, slot, collection, className = '', alt = '', eager = false }: {
  city: CityData;
  slot: number;
  collection: 'collage' | 'gallery';
  className?: string;
  alt?: string;
  eager?: boolean;
}) {
  const [candidate, setCandidate] = useState(0);
  const extensions = CITY_PHOTO_EXTENSIONS;
  return (
    <div className={`city-photo ${className}`}>
      {candidate >= extensions.length ? (
        <CityImage city={city} alt={alt} imgClassName="city-photo-image" />
      ) : (
        <img
          src={resolveAssetUrl(`images/cities/${city.slug}/${collection}/${slot}.${extensions[candidate]}`)}
          alt={alt}
          width={collection === 'collage' ? 2000 : undefined}
          height={collection === 'collage' ? 2000 : undefined}
          className="city-photo-image"
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => setCandidate((index) => index + 1)}
        />
      )}
    </div>
  );
}

export default function CityHeroCollage({ city }: { city: CityData }) {
  const { t } = useTranslation();
  return (
    <div className="city-collage" aria-hidden="true">
      <span className="city-collage-paper" />
      {[1, 2, 3].map((slot) => (
        <div key={slot} className={`city-collage-frame city-collage-frame-${slot}`}>
          <CityPhoto key={`${city.slug}-${slot}`} city={city} slot={slot} collection="collage" eager />
        </div>
      ))}
      <span className="city-collage-caption">{t(`cities.${city.slug}.neighbourhood`)}</span>
    </div>
  );
}
