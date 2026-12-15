import type { MatchItem, MediaItem, NewsItem, Player, StandingItem } from '@/types';

export const MOCK_UPDATED_AT = '2026-12-15T12:00:00.000Z';

export const mockPlayers: Player[] = [
  {
    id: 'p1',
    firstName: 'Ibrahim',
    lastName: 'Ousmanou',
    number: 1,
    position: 'GARDIEN',
    nationality: 'Camerounaise',
    bio: "Dernier rempart, formé à l'académie NFC.",
    matchesPlayed: 8,
    joinedYear: 2021,
  },
  {
    id: 'p2',
    firstName: 'Emmanuel',
    lastName: 'Ndjeng',
    number: 4,
    position: 'DEFENSEUR',
    nationality: 'Camerounaise',
    bio: 'Patron de la défense centrale et capitaine de l’équipe.',
    isCaptain: true,
    matchesPlayed: 8,
    goalsScored: 1,
    joinedYear: 2020,
  },
  {
    id: 'p3',
    firstName: 'Samuel',
    lastName: 'Bassi',
    number: 9,
    position: 'ATTAQUANT',
    nationality: 'Camerounaise',
    bio: 'Attaquant de pointe et meilleur buteur du club cette saison.',
    matchesPlayed: 7,
    goalsScored: 5,
    assists: 2,
    joinedYear: 2022,
  },
  {
    id: 'p4',
    firstName: 'Abdoulaye',
    lastName: 'Hamadou',
    number: 10,
    position: 'MILIEU',
    nationality: 'Camerounaise',
    bio: 'Meneur de jeu et chef d’orchestre au milieu de terrain.',
    matchesPlayed: 8,
    goalsScored: 2,
    assists: 4,
    joinedYear: 2021,
  },
];

export const mockMatches: MatchItem[] = [
  {
    id: 'm1',
    homeTeam: 'Ngaoundéré FC',
    awayTeam: 'Ngaoundéré University FC',
    date: '2027-01-10T14:30:00.000Z',
    stadium: 'Stade Municipal de Ngaoundéré',
    competition: "Ligue Régionale de l'Adamaoua · Journée 9",
    status: 'PROGRAMME',
    matchDay: 9,
    summary: 'Le derby local de Ngaoundéré.',
  },
  {
    id: 'm2',
    homeTeam: 'Renaissance de Meiganga',
    awayTeam: 'Ngaoundéré FC',
    homeScore: 1,
    awayScore: 2,
    date: '2026-11-30T15:00:00.000Z',
    stadium: 'Stade Municipal de Meiganga',
    competition: "Ligue Régionale de l'Adamaoua · Journée 8",
    status: 'TERMINE',
    matchDay: 8,
    summary: 'Victoire 2-1 à l’extérieur.',
  },
  {
    id: 'm3',
    homeTeam: 'Ngaoundéré FC',
    awayTeam: 'FC Banyo',
    date: '2027-01-24T14:30:00.000Z',
    stadium: 'Stade Municipal de Ngaoundéré',
    competition: "Ligue Régionale de l'Adamaoua · Journée 10",
    status: 'PROGRAMME',
    matchDay: 10,
  },
  {
    id: 'm4',
    homeTeam: 'Ngaoundéré FC',
    awayTeam: 'AS Djohong',
    homeScore: 2,
    awayScore: 0,
    date: '2026-11-16T14:00:00.000Z',
    stadium: 'Stade Municipal de Ngaoundéré',
    competition: "Ligue Régionale de l'Adamaoua · Journée 7",
    status: 'TERMINE',
    matchDay: 7,
    summary: 'Succès à domicile pour le NFC.',
  },
  {
    id: 'm5',
    homeTeam: 'Étoile de Tibati',
    awayTeam: 'Ngaoundéré FC',
    date: '2027-02-07T14:30:00.000Z',
    stadium: 'Stade Municipal de Tibati',
    competition: "Ligue Régionale de l'Adamaoua · Journée 11",
    status: 'PROGRAMME',
    matchDay: 11,
  },
];

export const mockArticles: NewsItem[] = [
  {
    id: 'art-1',
    slug: 'lancement-officiel-saison-2026-2027',
    title: 'Le Ngaoundéré FC lance sa saison 2026-2027',
    summary: "Le club retrouve la Ligue Régionale de l'Adamaoua avec l'ambition de porter haut les couleurs de la ville.",
    content: "Le Ngaoundéré Football Club ouvre un nouveau chapitre de sa saison. Joueurs, staff et supporters se retrouvent autour d'un même objectif : défendre les couleurs du club et faire vivre le football dans l'Adamaoua.\n\nLe groupe poursuit sa préparation au Stade Municipal de Ngaoundéré avant les prochaines rencontres de la Ligue Régionale.",
    coverImage: '/cover img equipe.jpg',
    category: 'ACTUALITE',
    createdAt: '2026-10-01T10:00:00.000Z',
    author: 'Rédaction NFC',
  },
  {
    id: 'art-2',
    slug: 'victoire-a-meiganga',
    title: 'Le NFC s’impose à Meiganga',
    summary: 'Une victoire à l’extérieur au terme d’un derby disputé, avec un groupe solidaire jusqu’au coup de sifflet final.',
    content: 'Le Ngaoundéré FC a signé une victoire importante sur la pelouse de Renaissance de Meiganga. Menée dans une rencontre engagée, l’équipe a su réagir et repartir avec les trois points.\n\nLe prochain rendez-vous à domicile sera l’occasion de retrouver les supporters au Stade Municipal.',
    coverImage: '/stade3.jpg',
    category: 'MATCH',
    createdAt: '2026-11-30T18:00:00.000Z',
    author: 'Rédaction NFC',
  },
  {
    id: 'art-3',
    slug: 'academie-reprise-des-detections',
    title: 'L’académie prépare ses prochaines détections',
    summary: 'Le centre de formation poursuit son travail auprès des jeunes joueurs de Ngaoundéré et de la région.',
    content: 'L’Académie du Ngaoundéré FC prépare sa prochaine campagne de détections. Le club souhaite accueillir de jeunes joueurs motivés et leur proposer un cadre qui associe progression sportive, discipline et esprit collectif.\n\nLes familles peuvent transmettre une candidature depuis la page Académie du site.',
    coverImage: '/accademie1.jpg',
    category: 'ACADEMIE',
    createdAt: '2026-11-20T09:00:00.000Z',
    author: 'Rédaction NFC',
  },
  {
    id: 'art-4',
    slug: 'rendez-vous-au-stade-municipal',
    title: 'Prochain rendez-vous au Stade Municipal',
    summary: 'Le NFC retrouvera son public pour le derby face à Ngaoundéré University FC.',
    content: 'Le prochain match à domicile opposera le Ngaoundéré FC à Ngaoundéré University FC. Les supporters sont attendus nombreux au Stade Municipal pour encourager les Vert et Blanc.\n\nConsultez le calendrier pour les informations de la rencontre.',
    coverImage: '/stade2.jpg',
    category: 'MATCH',
    createdAt: '2026-12-10T12:00:00.000Z',
    author: 'Rédaction NFC',
  },
];

export const mockMedia: MediaItem[] = [
  { id: 'media-1', title: 'Le stade de Ngaoundéré', url: '/stade2.jpg', type: 'IMAGE', album: 'Au stade', createdAt: '2026-11-20' },
  { id: 'media-2', title: 'Ambiance de match', url: '/stade3.jpg', type: 'IMAGE', album: 'Jour de match', createdAt: '2026-11-30' },
  { id: 'media-3', title: 'Le terrain du NFC', url: '/stade4.jpg', type: 'IMAGE', album: 'Au stade', createdAt: '2026-10-04' },
  { id: 'media-4', title: 'Le groupe Vert et Blanc', url: '/cover img equipe.jpg', type: 'IMAGE', album: 'Équipe première', createdAt: '2026-10-01' },
  { id: 'media-5', title: 'Les jeunes de l’académie', url: '/accademie1.jpg', type: 'IMAGE', album: 'Académie', createdAt: '2026-09-15' },
];

export const mockPartners = [
  { id: 'partner-1', name: 'Fecafoot', link: null, logoUrl: '/part fecafoot.jpg' },
  { id: 'partner-2', name: 'Partenaire Mehand', link: null, logoUrl: '/part mehanda.png' },
  { id: 'partner-3', name: 'Partenaire Realasong', link: null, logoUrl: '/part realasong.png' },
  { id: 'partner-4', name: 'Partenaire KSA', link: null, logoUrl: '/part_ksa-removebg-preview.png' },
  { id: 'partner-5', name: 'Partenaire Olympique', link: null, logoUrl: '/part_olympique_M-removebg-preview.png' },
  { id: 'partner-6', name: 'Partenaire Sand', link: null, logoUrl: '/part sand.png' },
];

export const mockStanding: StandingItem & { rank: number } = {
  id: 'standing-nfc',
  rank: 3,
  position: 3,
  teamName: 'Ngaoundéré FC',
  played: 8,
  won: 5,
  drawn: 1,
  lost: 2,
  goalsFor: 14,
  goalsAgainst: 8,
  goalDifference: 6,
  points: 16,
  form: 'VNVVV',
};

export const mockClubOverview = {
  season: { id: 'season-2026-2027', label: '2026-2027' },
  nfc: mockStanding,
  nextMatch: mockMatches.find((match) => match.status === 'PROGRAMME') ?? null,
  liveMatch: null,
  settings: {} as Record<string, string>,
};

export const mockClubProfile = {
  name: 'Ngaoundéré Football Club',
  shortName: 'NFC',
  city: 'Ngaoundéré',
  region: 'Adamaoua',
  country: 'Cameroun',
  colors: 'Vert et Blanc',
  stadium: 'Stade Municipal de Ngaoundéré',
  season: '2026-2027',
  slogan: 'Porter haut les couleurs de la ville',
  presentation:
    'Le Ngaoundéré Football Club représente la ville de Ngaoundéré dans les compétitions régionales et accompagne les jeunes talents de l’Adamaoua. Le club réunit une équipe fanion, une académie de formation et une communauté de supporters autour d’un projet sportif accessible, structuré et local.',
  mission:
    'Former les joueurs, développer le football dans la région et créer des moments forts au Stade Municipal, avec discipline, solidarité et ambition.',
  values: [
    { title: 'Excellence', description: 'Progresser chaque semaine sur le plan technique, physique et mental.' },
    { title: 'Solidarité', description: 'Construire une équipe unie, fidèle à ses supporters et à sa ville.' },
    { title: 'Formation', description: 'Offrir aux jeunes une voie vers le haut niveau et la vie professionnelle.' },
  ],
  teams: [
    { title: 'Équipe première', description: 'Le groupe senior défend les couleurs du NFC en Ligue Régionale de l’Adamaoua.', label: 'SENIOR' },
    { title: 'Académie', description: 'Un parcours de formation pour les jeunes catégories, du renforcement technique à la compétition.', label: 'FORMATION' },
    { title: 'Communauté', description: 'Une passion commune portée par les supporters, partenaires et bénévoles autour du club.', label: 'SUPPORTERS' },
  ],
  milestones: [
    { year: 'SAISON 2026', title: 'Un nouveau départ', description: 'Le club retrouve les terrains régionaux avec une équipe renouvelée.' },
    { year: 'TOUS LES JOURS', title: 'Développement local', description: 'Préparation des joueurs, détection des jeunes et animation du football à Ngaoundéré.' },
    { year: '2026-2027', title: 'Objectif collectif', description: 'Faire grandir le groupe, gagner régulièrement et rapprocher le club de son public.' },
  ],
};

export type LocalResourceKey = 'articles' | 'matches' | 'players' | 'gallery' | 'partners' | 'standings' | 'club-overview';

const localResources: Record<LocalResourceKey, unknown> = {
  articles: mockArticles.map((article) => ({
    ...article,
    cover: { url: article.coverImage },
    author: { name: article.author },
    publishedAt: article.createdAt,
  })),
  matches: mockMatches,
  players: mockPlayers.map((player) => ({
    ...player,
    photoId: player.photoUrl ?? null,
    stats: {
      matchesPlayed: player.matchesPlayed,
      goalsScored: player.goalsScored,
      assists: player.assists,
    },
  })),
  gallery: mockMedia.map((media) => ({
    ...media,
    mediaType: media.type,
    player: media.playerName ? { firstName: media.playerName, lastName: '' } : null,
  })),
  partners: mockPartners,
  standings: { season: mockClubOverview.season, nfc: mockStanding },
  'club-overview': {
    nextMatch: mockClubOverview.nextMatch,
    liveMatch: mockClubOverview.liveMatch,
    settings: mockClubOverview.settings,
  },
};

export function getLocalResource<T>(key: LocalResourceKey): T {
  return localResources[key] as T;
}