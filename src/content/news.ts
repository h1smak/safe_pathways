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
    title: 'SafePathways Project Officially Launches',
    date: '2026-01-15',
    type: 'news',
    excerpt: 'The SafePathways consortium held its kick-off meeting in Riga, bringing together researchers, municipal partners, and community representatives from all four cities.',
    content: `The SafePathways consortium officially launched at a two-day kick-off meeting hosted by Riga Technical University in January 2026. Representatives from all eight partner organisations gathered to align on the project's methodology, timeline, and governance.

The meeting included presentations on each city's local context, workshops on the co-mapping methodology, and planning sessions for the first phase of fieldwork. Partners also discussed ethical considerations for working with children and agreed on a robust data protection framework.

"We're thrilled to begin this important work," said the project coordinator. "By bringing together European and Taiwanese perspectives on children's mobility, we can develop solutions that truly make a difference in children's daily lives."

The first co-mapping workshops with children and parents are planned for spring 2026 in all four cities.`,
  },
  {
    id: 'riga-comapping-begins',
    title: 'Co-Mapping Workshops Begin in Riga',
    date: '2026-04-10',
    type: 'news',
    city: 'riga',
    excerpt: 'Children and parents in Centra apkaime are mapping their daily journeys, identifying safe spaces and hazards in their neighbourhood.',
    content: `The first co-mapping workshops have begun in Riga's Centra apkaime neighbourhood. Working with two local primary schools, the SafePathways team has engaged over 60 children aged 8–14 and their parents in collaborative mapping exercises.

Using child-friendly mapping tools developed by the research team, participants identified their favourite places, daily routes to school, spaces they avoid, and ideas for improvement. Initial findings highlight the importance of courtyard spaces as safe play areas and concerns about heavy traffic on major routes.

The workshops were designed to be fun and engaging, with children using coloured stickers, drawings, and storytelling to communicate their experiences. Parents participated in parallel sessions, providing their perspectives on safety and mobility.

Results from these workshops will inform the co-creation phase, where communities will design solutions together.`,
  },
  {
    id: 'taipei-study-visit',
    title: 'Study Visit to Taipei: Learning from Community Trust',
    date: '2026-05-20',
    type: 'event',
    city: 'taipei',
    excerpt: "European partners visited Taipei to observe how community trust and social networks support children's safe mobility in the Ruian subdistrict.",
    content: `A delegation of European researchers and municipal partners visited Taipei in May 2026 to learn from the Taiwanese approach to children's mobility. The five-day study visit, organised by National Taiwan University, included neighbourhood walks, school visits, and meetings with community leaders in the Ruian subdistrict.

Participants observed first-hand how shopkeepers, temple staff, and residents create a web of familiar faces that children navigate through on their daily journeys. The delegation was struck by the high level of trust between generations and the role of local businesses in children's safety.

"What we saw in Taipei challenges our assumptions about what infrastructure means," noted one Dutch researcher. "The social infrastructure – the relationships, the familiarity, the trust – is just as important as bike lanes and crosswalks."

The visit produced a detailed report on 'social safety net' practices that will inform co-creation workshops in European cities.`,
  },
  {
    id: 'rotterdam-play-streets',
    title: 'Rotterdam Tests "Play Streets" Concept',
    date: '2026-09-05',
    type: 'news',
    city: 'rotterdam',
    excerpt: 'Lombardijen piloted temporary play streets during school hours, closing select roads to through traffic and opening them to children.',
    content: `In collaboration with the Municipality of Rotterdam, the SafePathways team piloted 'play streets' in Lombardijen during September 2026. Two residential streets near local schools were temporarily closed to through traffic during school arrival and departure times, allowing children to walk, cycle, and play safely.

The pilot, which ran for two weeks, was developed through co-creation workshops with local children, parents, and teachers. Children designed colourful road markings and temporary play installations that transformed the streets during closed hours.

Initial feedback from parents and school staff has been overwhelmingly positive. "The children loved it," said one school principal. "They arrived at school calmer and more energised. And the parents who usually drive felt comfortable letting their children walk."

The municipality is now evaluating the pilot results to determine whether the concept can be scaled to other neighbourhoods.`,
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
