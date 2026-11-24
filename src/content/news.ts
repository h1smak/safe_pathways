export interface NewsAttachment {
  title: string;
  src: string;
  /** Optional display metadata, e.g. PDF and 2.4 MB. */
  format?: string;
  size?: string;
  description?: string;
}

export type NewsContentBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'heading'; text: string }
  | { type: 'image'; src: string; alt: string; caption?: string }
  | { type: 'file'; file: NewsAttachment };

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  type: 'news' | 'event' | 'publication';
  city?: string;
  excerpt: string;
  content: string | NewsContentBlock[];
  image?: string;
  imageAlt?: string;
  imageCaption?: string;
  attachments?: NewsAttachment[];
}

// TODO: Replace with actual news items as the project progresses
export const newsItems: NewsItem[] = [
  {
    id: 'project-kickoff',
    title: 'SafePathways Online Kick-off: Objectives and Partner Roles',
    date: '2026-01-21',
    type: 'news',
    excerpt: 'The online kick-off on 21 January 2026 introduced the project objectives, four case study neighbourhoods, partner roles, and work packages.',
    content: `An online SafePathways consortium kick-off took place on 21 January 2026. The meeting materials introduced the project’s focus on the physical and social conditions shaping children’s everyday mobility in Riga, Rotterdam, Barcelona, and Taipei.

The agenda covered partner roles, the seven work packages, the research approach, and plans for meetings and activities in 2026. Riga Technical University coordinates the consortium; TU Delft leads co-mapping, Universitat Ramon Llull leads concepts and policies, and National Taiwan University leads cross-cultural analysis.

The project approach combines literature and policy review, co-mapping, and co-creation with children, parents, and teachers. The kick-off materials describe design guidelines and policy recommendations as intended outputs.`,
  },
  {
    id: 'riga-comapping-begins',
    title: 'Children Map Everyday Journeys at Riga Workshop',
    date: '2026-10-02',
    type: 'news',
    city: 'riga',
    excerpt: 'A workshop at V. Zālītis primary school used mental maps and group mapping to explore children’s journeys to school and places they like or dislike.',
    content: `On 2 October 2026, the Riga team ran a co-mapping workshop at V. Zālītis primary school. Children marked their home neighbourhoods on a city map and drew individual mental maps of their route and mode of travel to school.

Working in five groups, they marked liked and disliked places on maps of an 800-metre area around the school, then briefly presented their maps to classmates. Individual mental maps were also displayed together.

The workshop reflection records that most children did not live in the Centre neighbourhood, and some lived outside Riga. Some places marked by children were beyond the 800-metre area shown on the maps.

The WP3 co-mapping approach uses children’s routes and experiences as a basis for collective interpretation and priorities for change.`,
  },
  {
    id: 'taipei-study-visit',
    title: 'Taipei Consortium Meeting and Ruian Study Tour Programme',
    date: '2026-10-19',
    type: 'event',
    city: 'taipei',
    excerpt: 'The October 2026 programme scheduled consortium workshops at NTU, a walking and cycling tour in Ruian, and a public seminar at Da’an Junior High School.',
    content: `The Taipei consortium meeting agenda scheduled activities from 18 to 24 October, including arrival and departure days. Working sessions were planned at National Taiwan University’s Graduate Institute of Building and Planning on 19 and 20 October.

The programme included updates on concepts and policies, benchmarking, co-mapping in the four case studies, co-creation, and cross-cultural analysis. It also scheduled a collective methodological experiment for WP5.

For 21 October, the agenda set out a walking and cycling tour in Ruian subdistrict, including observation of children’s dismissal time, followed by a public seminar at Taipei Municipal Da’an Junior High School. The seminar programme included city perspectives and contributions from Taiwanese road-safety organisations.

The agenda lists planned activities and does not report attendance or visit outcomes.`,
  },
  {
    id: 'rotterdam-play-streets',
    title: 'Rotterdam School Street Pilots: Lessons for School Environments',
    date: '2026-10-21',
    type: 'news',
    city: 'rotterdam',
    excerpt: 'The Rotterdam city-perspectives presentation describes municipal School Street pilots from 2024, with mixed outcomes and lessons about local context and traffic displacement.',
    content: `The Rotterdam city-perspectives presentation prepared for the Taipei consortium meeting describes School Street pilots at three primary schools in 2024. Temporary restrictions on motor vehicles during drop-off and pick-up times aimed to improve perceived traffic safety and support independent walking and cycling.

The presentation reports mixed outcomes: two School Streets were introduced, while one was discontinued because of insufficient local support. It identifies street configuration, neighbourhood support, and sustained school involvement as important conditions.

Implementation challenges included traffic displacement to surrounding streets, inconsistent compliance, and limited behavioural change. The presentation describes School Streets as a last-resort intervention when other infrastructure and behavioural measures have proved insufficient.

These are municipal pilot experiences presented as context for SafePathways research, rather than a SafePathways pilot in Lombardijen.`,
  },
  {
    id: 'barcelona-superblock-children',
    title: 'Children\'s Voices Shape Barcelona\'s Next Superblock',
    date: '2026-10-01',
    type: 'news',
    city: 'barcelona',
    excerpt: 'Young residents of the Eixample contributed designs for child-friendly adaptations to Barcelona\'s expanding superblock programme.',
    content: `Children living in La Dreta de l'Eixample have been actively contributing to the next phase of Barcelona's superblock programme through SafePathways co-creation workshops. Over 40 children aged 7–15 participated in design workshops where they proposed adaptations specifically addressing children's needs.

Key proposals include 'pocket playgrounds' at the chamfered corners of Eixample blocks, sensory paths with textured pavements connecting schools to parks, and a network of 'safe haven' shops marked with a special sign where children can seek help if needed.

The Ajuntament de Barcelona has expressed strong interest in incorporating these child-centred proposals into upcoming superblock implementations, recognising that children's perspectives bring unique insights to urban planning.`,
  },
  {
    id: 'academic-conference-presentation',
    title: 'SafePathways Presents at European Mobility Conference',
    date: '2026-11-15',
    type: 'publication',
    excerpt: 'The research team presented preliminary cross-city findings at the European Conference on Sustainable Urban Mobility in Brussels.',
    content: `SafePathways researchers presented preliminary findings from the first year of the project at the European Conference on Sustainable Urban Mobility (ECSUM) in Brussels. The presentation, titled "Trust, Design, and Children's Active Mobility: A Cross-Cultural Perspective," drew significant interest from academics, practitioners, and policymakers.

The presentation highlighted early findings from co-mapping exercises across all four cities, focusing on the contrast between physical infrastructure approaches in Europe and social trust models in Taiwan. Key insights included the importance of familiar faces along school routes, the role of intermediate spaces (courtyards, alleys, play streets) in children's mobility, and the potential for blending physical and social interventions.

A working paper based on the presentation is expected to be published in early 2027.`,
  },
];
