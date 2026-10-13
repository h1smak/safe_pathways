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
    id: 'eur',
    name: 'Erasmus University Rotterdam',
    country: 'Netherlands',
    role: 'Mobility research and cross-city comparison',
    url: 'https://www.eur.nl',
    logoPlaceholder: 'EUR',
    logo: '/images/partners/eur.png',
  },
  {
    id: 'upc',
    name: 'Universitat Politècnica de Catalunya',
    country: 'Spain',
    role: 'Urban design and co-creation facilitation',
    url: 'https://www.upc.edu',
    logoPlaceholder: 'UPC',
    logo: '/images/partners/upc.png',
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
    id: 'rcc',
    name: 'Riga City Council',
    country: 'Latvia',
    role: 'Municipal partner and policy implementation',
    url: 'https://www.riga.lv',
    logoPlaceholder: 'RCC',
    logo: '/images/partners/rcc.png',
  },
  {
    id: 'rdm',
    name: 'Municipality of Rotterdam',
    country: 'Netherlands',
    role: 'Municipal partner and urban mobility policy',
    url: 'https://www.rotterdam.nl',
    logoPlaceholder: 'RDM',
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
    id: 'tpe',
    name: 'Taipei City Government',
    country: 'Taiwan',
    role: 'Community safety programmes and local coordination',
    url: 'https://english.gov.taipei',
    logoPlaceholder: 'TPE',
    logo: '/images/partners/tpe.png',
  },
];

