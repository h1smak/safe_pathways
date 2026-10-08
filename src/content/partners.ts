export interface Partner {
  name: string;
  country: string;
  role: string;
  url: string;
  logoPlaceholder: string;
}

// TODO: Replace with actual partner names, logos, and URLs
export const partners: Partner[] = [
  {
    name: 'Riga Technical University',
    country: 'Latvia',
    role: 'Consortium Lead – Urban planning and co-mapping methodology',
    url: 'https://www.rtu.lv',
    logoPlaceholder: 'RTU',
  },
  {
    name: 'Erasmus University Rotterdam',
    country: 'Netherlands',
    role: 'Mobility research and cross-city comparison',
    url: 'https://www.eur.nl',
    logoPlaceholder: 'EUR',
  },
  {
    name: 'Universitat Politècnica de Catalunya',
    country: 'Spain',
    role: 'Urban design and co-creation facilitation',
    url: 'https://www.upc.edu',
    logoPlaceholder: 'UPC',
  },
  {
    name: 'National Taiwan University',
    country: 'Taiwan',
    role: 'Social trust research and Taipei case study',
    url: 'https://www.ntu.edu.tw',
    logoPlaceholder: 'NTU',
  },
  {
    name: 'Riga City Council',
    country: 'Latvia',
    role: 'Municipal partner and policy implementation',
    url: 'https://www.riga.lv',
    logoPlaceholder: 'RCC',
  },
  {
    name: 'Municipality of Rotterdam',
    country: 'Netherlands',
    role: 'Municipal partner and urban mobility policy',
    url: 'https://www.rotterdam.nl',
    logoPlaceholder: 'RDM',
  },
  {
    name: 'Ajuntament de Barcelona',
    country: 'Spain',
    role: 'Superblock programme and child-friendly city policy',
    url: 'https://www.barcelona.cat',
    logoPlaceholder: 'BCN',
  },
  {
    name: 'Taipei City Government',
    country: 'Taiwan',
    role: 'Community safety programmes and local coordination',
    url: 'https://english.gov.taipei',
    logoPlaceholder: 'TPE',
  },
];
