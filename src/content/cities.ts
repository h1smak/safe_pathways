interface TeamMember {
  name: string;
  role: string;
  portrait?: string;
}

export interface CityData {
  team?: TeamMember[];
  galleryAlt?: Record<number, string>;
  slug: string;
  name: string;
  neighbourhood: string;
  country: string;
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
    // OpenStreetMap node 1411640177 (Centrs)
    lat: 56.9581275,
    lng: 24.123267,
    color: '#4680ad',
    icon: '🏛️',
    image: '/images/cities/riga.png',
  },
  {
    slug: 'rotterdam',
    team: [
      { name: 'Thomas Verbeek', role: 'Researcher' },
      { name: 'Marthe van Gils', role: 'Researcher' },
    ],
    name: 'Rotterdam',
    neighbourhood: 'Lombardijen',
    country: 'Netherlands',
    // OpenStreetMap node 918952984 (Lombardijen)
    lat: 51.8776807,
    lng: 4.5210899,
    color: '#e2de80',
    icon: '🚲',
    image: '/images/cities/rotterdam.png',
  },
  {
    slug: 'barcelona',
    galleryAlt: {
      1: 'A wide pavement beside a Barcelona school and a tree-lined play area',
      2: 'Young cyclists with backpacks riding in a group along a Barcelona street',
      3: 'Benches and bicycle stands along a shaded pavement',
      4: 'Project partners gathered on a terrace overlooking trees',
      5: 'Two workshop participants reviewing street photographs',
      6: 'Researchers discussing photographs laid out on a table',
      7: 'Small groups working on sketches during a workshop',
      8: 'Study tour participants listening to a presentation outdoors',
      9: 'Researchers discussing ideas around a meeting table',
      10: 'Workshop participants sitting in groups during a presentation',
    },
    team: [
      { name: 'Maria Giné-Garriga', role: 'Researcher', portrait: 'images/cities/barcelona/team/maria.webp' },
      { name: 'Sacra Morejón Torné', role: 'Researcher', portrait: 'images/cities/barcelona/team/sacra.webp' },
      { name: 'Wilbert den Hoed', role: 'Researcher', portrait: 'images/cities/barcelona/team/wilbert.webp' },
      { name: 'Gemma Simón-i-Mas', role: 'Researcher', portrait: 'images/cities/barcelona/team/gemma.webp' },
    ],
    name: 'Barcelona',
    neighbourhood: "La Dreta de l'Eixample",
    country: 'Spain',
    // OpenStreetMap node 3170159038 (la Dreta de l’Eixample)
    lat: 41.3968401,
    lng: 2.1687519,
    color: '#fadcc4',
    icon: '🌇',
    image: '/images/cities/barcelona/card.webp',
  },
  {
    slug: 'taipei',
    team: [
      { name: 'Francis Chia Hui Lin', role: 'Researcher / Principal Investigator', portrait: 'images/cities/taipei/team/1.webp' },
      { name: 'Cay Chi-Hui Chen', role: 'Researcher', portrait: 'images/cities/taipei/team/2.webp' },
      { name: 'Ethan Yu Tao Huang', role: 'Research Assistant', portrait: 'images/cities/taipei/team/3.webp' },
      { name: 'Hazel Wei Ying Chang', role: 'Research Assistant', portrait: 'images/cities/taipei/team/4.webp' },
      { name: 'Yi Xian Chang', role: 'Research Assistant', portrait: 'images/cities/taipei/team/5.webp' },
      { name: 'Meng-Yu Guo', role: 'Research Assistant', portrait: 'images/cities/taipei/team/6.webp' },
      { name: 'Olivia Sin Ying Lui', role: 'Research Assistant', portrait: 'images/cities/taipei/team/7.webp' },
      { name: 'YunTse Huang', role: 'Research Assistant', portrait: 'images/cities/taipei/team/8.webp' },
      { name: 'Cynthia Ming-Yueh Mao', role: 'Former Research Assistant', portrait: 'images/cities/taipei/team/9.webp' },
      { name: 'Jeff Yu-Hsuan Shih', role: 'Former Research Assistant', portrait: 'images/cities/taipei/team/10.webp' },
    ],
    name: 'Taipei',
    neighbourhood: 'Ruian Subdistrict',
    country: 'Taiwan',
    // Approximate area-weighted centre of Ruian’s eight villages (TGOS 2012 village boundaries)
    lat: 25.03128,
    lng: 121.54354,
    color: '#ffdca6',
    icon: '🏮',
    image: '/images/cities/taipei/card.webp',
  },
];

