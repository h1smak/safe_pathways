export interface Partner {
  id: string;
  name: string;
  country: string;
  role: string;
  url: string;
  logoPlaceholder: string;
  logo?: string;
}

export const partners: Partner[] = [
  {
    id: 'rtu',
    name: 'Riga Technical University',
    country: 'Latvia',
    role: 'Consortium Lead – Urban planning and co-mapping methodology',
    url: 'https://www.rtu.lv',
    logoPlaceholder: 'RTU',
    logo: '/images/partners/rtu.png',
  },
  {
    id: 'tud',
    name: 'TU Delft',
    country: 'Netherlands',
    role: 'Active mobility research and cross-city comparison',
    url: 'https://www.tudelft.nl',
    logoPlaceholder: 'TUD',
    logo: '/images/partners/tud.png',
  },
  {
    id: 'url',
    name: 'Universitat Ramon Llull',
    country: 'Spain',
    role: 'Urban design and co-creation facilitation',
    url: 'https://www.url.edu',
    logoPlaceholder: 'URL',
    logo: '/images/partners/url.png',
  },
  {
    id: 'ntu',
    name: 'National Taiwan University',
    country: 'Taiwan',
    role: 'Social trust research and Taipei case study',
    url: 'https://www.ntu.edu.tw',
    logoPlaceholder: 'NTU',
    logo: '/images/partners/ntu.png',
  },
  {
    id: 'rlg',
    name: 'Riga Local Government',
    country: 'Latvia',
    role: 'Municipal partner and policy implementation',
    url: 'https://www.riga.lv',
    logoPlaceholder: 'RLG',
    logo: '/images/partners/rlg.png',
  },
  {
    id: 'rdm',
    name: 'Gemeente Rotterdam',
    country: 'Netherlands',
    role: 'Municipal partner and urban mobility policy',
    url: 'https://www.rotterdam.nl',
    logoPlaceholder: 'ROT',
    logo: '/images/partners/rdm.png',
  },
  {
    id: 'bcn',
    name: 'Ajuntament de Barcelona',
    country: 'Spain',
    role: 'Superblock programme and child-friendly city policy',
    url: 'https://www.barcelona.cat',
    logoPlaceholder: 'BCN',
    logo: '/images/partners/bcn.png',
  },
  {
    id: 'daan',
    name: "Taipei Municipal Da'an Junior High School",
    country: 'Taiwan',
    role: 'School partner and youth community engagement',
    url: 'https://www.tajh.tp.edu.tw',
    logoPlaceholder: "DA'AN",
    logo: '/images/partners/daan.png',
  },
];



