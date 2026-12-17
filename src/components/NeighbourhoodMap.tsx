import { useState } from 'react';
import type { CityData } from '../content/cities';

export default function NeighbourhoodMap({ city }: { city: CityData }) {
  const [visible, setVisible] = useState(false);
  const { lat, lng, neighbourhood, name } = city;
  // Show roughly 3 km around the marker, accounting for longitude at each latitude.
  const halfHeight = 1.5 / 111.32;
  const halfWidth = halfHeight / Math.cos(lat * Math.PI / 180);
  const bounds = [lng - halfWidth, lat - halfHeight, lng + halfWidth, lat + halfHeight]
    .map((value) => value.toFixed(6))
    .join(',');
  const marker = `${lat},${lng}`;

  return (
    <div className="mt-5">
      <button
        type="button"
        aria-expanded={visible}
        className="font-semibold underline underline-offset-4"
        onClick={() => setVisible(!visible)}
      >
        {visible ? 'Hide map' : `Show ${neighbourhood} in ${name} on OpenStreetMap`}
      </button>
      {visible && (
        <>
          <iframe
            className="mt-3 w-full rounded-xl"
            height="340"
            title={`${neighbourhood}, ${name}`}
            referrerPolicy="no-referrer"
            src={`https://www.openstreetmap.org/export/embed.html?bbox=${bounds}&layer=mapnik&marker=${marker}`}
          />
          <a className="text-sm underline" href={`https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=15/${lat}/${lng}`}>
            Open a larger map on OpenStreetMap
          </a>
        </>
      )}
    </div>
  );
}
