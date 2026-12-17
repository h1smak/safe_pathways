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
    role: 'Consortium coordinator; leads project management, dissemination, and the Knowledge Hub',
    url: 'https://www.rtu.lv',
    logoPlaceholder: 'RTU',
    logo: '/images/partners/rtu.png',
  },
  {
    id: 'tud',
    name: 'TU Delft',
    country: 'Netherlands',
    role: 'Leads co-mapping and the Rotterdam case study; co-leads co-creation',
    url: 'https://www.tudelft.nl',
    logoPlaceholder: 'TUD',
    logo: '/images/partners/tud.png',
  },
  {
    id: 'url',
    name: 'Blanquerna-Universitat Ramon Llull',
    country: 'Spain',
    role: 'Leads the conceptual and policy research and the Barcelona case study, and co-leads co-creation',
    url: 'https://www.blanquerna.edu/en/research',
    logoPlaceholder: 'URL',
    logo: '/images/partners/url.png',
  },
  {
    id: 'ntu',
    name: 'National Taiwan University',
    country: 'Taiwan',
    role: 'Leads cross-cultural analysis and the Taipei case study',
    url: 'https://www.ntu.edu.tw',
    logoPlaceholder: 'NTU',
    logo: '/images/partners/ntu.png',
  },
  {
    id: 'rlg',
    name: 'Riga Local Government',
    country: 'Latvia',
    role: 'Cooperation partner for the Riga case study and municipal planning',
    url: 'https://www.riga.lv',
    logoPlaceholder: 'RLG',
    logo: '/images/partners/rlg.png',
  },
  {
    id: 'rdm',
    name: 'Gemeente Rotterdam',
    country: 'Netherlands',
    role: 'Cooperation partner for the Lombardijen case study and local mobility planning',
    url: 'https://www.rotterdam.nl',
    logoPlaceholder: 'ROT',
    logo: '/images/partners/rdm.png',
  },
  {
    id: 'bcn',
    name: 'Ajuntament de Barcelona',
    country: 'Spain',
    role: 'Cooperation partner supporting Barcelona case study activities through Foment de Ciutat',
    url: 'https://www.barcelona.cat',
    logoPlaceholder: 'BCN',
    logo: '/images/partners/bcn.png',
  },
  {
    id: 'daan',
    name: "Taipei Municipal Da'an Junior High School",
    country: 'Taiwan',
    role: 'Cooperation partner for school-based research in Ruian, Taipei',
    url: 'https://www.tajh.tp.edu.tw',
    logoPlaceholder: "DA'AN",
    logo: '/images/partners/daan.png',
  },
];



