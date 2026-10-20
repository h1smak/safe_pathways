import { resolveAssetUrl } from '../utils/assets';

export interface CityData {
  slug: string;
  name: string;
  neighbourhood: string;
  country: string;
  flag: string;
  lat: number;
  lng: number;
  color: string;
  icon: string;
  image?: string;
}

export const cities: CityData[] = [
  {
    slug: 'riga',
    name: 'Riga',
    neighbourhood: 'Centra apkaime',
    country: 'Latvia',
    flag: resolveAssetUrl('flags/lv.png'),
    lat: 56.9496,
    lng: 24.1052,
    color: '#4680ad',
    icon: '🏛️',
    image: '/images/cities/riga.png',
  },
  {
    slug: 'rotterdam',
    name: 'Rotterdam',
    neighbourhood: 'Lombardijen',
    country: 'Netherlands',
    flag: resolveAssetUrl('flags/nl.png'),
    lat: 51.8651,
    lng: 4.4987,
    color: '#e2de80',
    icon: '🚲',
    image: '/images/cities/rotterdam.png',
  },
  {
    slug: 'barcelona',
    name: 'Barcelona',
    neighbourhood: "La Dreta de l'Eixample",
    country: 'Spain',
    flag: resolveAssetUrl('flags/es.png'),
    lat: 41.3925,
    lng: 2.1702,
    color: '#fadcc4',
    icon: '🌇',
    image: '/images/cities/barcelona.png',
  },
  {
    slug: 'taipei',
    name: 'Taipei',
    neighbourhood: 'Ruian Subdistrict',
    country: 'Taiwan',
    flag: resolveAssetUrl('flags/tw.png'),
    lat: 25.0268,
    lng: 121.5433,
    color: '#ffdca6',
    icon: '🏮',
    image: '/images/cities/taipei.png',
  },
];

