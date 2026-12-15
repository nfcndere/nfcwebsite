import type { LeagueStandingRow, MatchItem, MediaItem, NewsItem, Player, StaffMember, StandingItem } from '@/types';

export const MOCK_UPDATED_AT = '2026-12-15T12:00:00.000Z';

export const mockPlayers: Player[] = [
  { id: 'p-arafat', firstName: 'Arafat', lastName: '' },
  { id: 'p-aoudi-ibi', firstName: 'Aoudi', lastName: 'IBI' },
  { id: 'p-nana-harouna-pique', firstName: 'Nana', lastName: 'Harouna Piqué' },
  { id: 'p-ramadan-diallo', firstName: 'Ramadan', lastName: 'Diallo' },
  { id: 'p-toukour', firstName: 'Toukour', lastName: '' },
  { id: 'p-guimbous', firstName: 'Guimbous', lastName: '' },
  { id: 'p-sandi', firstName: 'Sandi', lastName: '' },
  { id: 'p-kadiri', firstName: 'Kadiri', lastName: '' },
  { id: 'p-baba', firstName: 'Baba', lastName: '' },
  { id: 'p-dilane', firstName: 'Dilane', lastName: '' },
  { id: 'p-bachar', firstName: 'Bachar', lastName: '' },
  { id: 'p-babale', firstName: 'Babale', lastName: '' },
  { id: 'p-bokassa', firstName: 'Bokassa', lastName: '' },
  { id: 'p-aliou', firstName: 'Aliou', lastName: '' },
  { id: 'p-fabilou', firstName: 'Fabilou', lastName: '' },
  { id: 'p-awalou', firstName: 'Awalou', lastName: '' },
  { id: 'p-abdel', firstName: 'Abdel', lastName: '' },
  { id: 'p-awal-alaba', firstName: 'Awal', lastName: 'Alaba' },
];

export const mockMatches: MatchItem[] = [
  {
    id: 'm-j1',
    homeTeam: 'Ngaoundéré FC',
    awayTeam: 'Avenir FC Meiganga',
    homeScore: 2,
    awayScore: 1,
    date: '2026-12-05T14:00:00.000Z',
    stadium: 'Stade Ndoumbé Oumar (Ngaoundéré)',
    competition: 'Super Ligue Régionale Adamaoua · Phase Aller · Journée 1',
    status: 'TERMINE',
    matchDay: 1,
    summary: 'Victoire 2-1 du Ngaoundéré FC face à Avenir FC Meiganga.',
  },
  {
    id: 'm-j2',
    homeTeam: 'Ngaoundéré FC',
    awayTeam: 'Girondins ATH',
    homeScore: 2,
    awayScore: 0,
    date: '2026-12-13T14:00:00.000Z',
    stadium: 'Stade Ndoumbé Oumar (Ngaoundéré)',
    competition: 'Super Ligue Régionale Adamaoua · Phase Aller · Journée 2',
    status: 'TERMINE',
    matchDay: 2,
    timeKnown: false,
    summary: 'Victoire 2-0 du Ngaoundéré FC face aux Girondins ATH.',
  },
  {
    id: 'm-j3',
    homeTeam: 'Ndikwe SA',
    awayTeam: 'Ngaoundéré FC',
    date: '2026-12-20T14:00:00.000Z',
    stadium: 'Stade Ndoumbé Oumar (Ngaoundéré)',
    competition: 'Super Ligue Régionale Adamaoua · Phase Aller · Journée 3',
    status: 'PROGRAMME',
    matchDay: 3,
    timeKnown: false,
  },
  {
    id: 'm-j4',
    homeTeam: 'Ngaoundéré FC',
    awayTeam: 'Derkeen Nyambaka',
    date: '2026-12-24T14:00:00.000Z',
    stadium: 'Stade Ndoumbé Oumar (Ngaoundéré)',
    competition: 'Super Ligue Régionale Adamaoua · Phase Aller · Journée 4',
    status: 'PROGRAMME',
    matchDay: 4,
    timeKnown: false,
  },
  {
    id: 'm-j5',
    homeTeam: 'AS Olympique',
    awayTeam: 'Ngaoundéré FC',
    date: '2027-01-06T14:00:00.000Z',
    stadium: 'Meiganga',
    competition: 'Super Ligue Régionale Adamaoua · Phase Aller · Journée 5',
    status: 'PROGRAMME',
    matchDay: 5,
    timeKnown: false,
  },
  {
    id: 'm-j6',
    homeTeam: 'Young Boys FC',
    awayTeam: 'Ngaoundéré FC',
    date: '2027-01-10T14:00:00.000Z',
    stadium: 'Stade Ndoumbé Oumar (Ngaoundéré)',
    competition: 'Super Ligue Régionale Adamaoua · Phase Aller · Journée 6',
    status: 'PROGRAMME',
    matchDay: 6,
    timeKnown: false,
  },
  {
    id: 'm-j7',
    homeTeam: 'Mont Ngaoundéré FC',
    awayTeam: 'Ngaoundéré FC',
    date: '2027-01-16T14:00:00.000Z',
    stadium: 'Stade Ndoumbé Oumar (Ngaoundéré)',
    competition: 'Super Ligue Régionale Adamaoua · Phase Aller · Journée 7',
    status: 'PROGRAMME',
    matchDay: 7,
    timeKnown: false,
  },
  {
    id: 'm-j8',
    homeTeam: 'Ngaoundéré FC',
    awayTeam: 'EXEMPT',
    date: '2027-01-23T14:00:00.000Z',
    competition: 'Super Ligue Régionale Adamaoua · Phase Aller · Journée 8',
    status: 'ANNULE',
    matchDay: 8,
    timeKnown: false,
    isBye: true,
    summary: 'Le Ngaoundéré FC est exempt lors de la 8e journée.',
  },
  {
    id: 'm-j9',
    homeTeam: 'Ngaoundéré FC',
    awayTeam: 'Les Amis FC',
    date: '2027-01-30T14:00:00.000Z',
    stadium: 'Stade Ndoumbé Oumar (Ngaoundéré)',
    competition: 'Super Ligue Régionale Adamaoua · Phase Aller · Journée 9',
    status: 'PROGRAMME',
    matchDay: 9,
    timeKnown: false,
  },
];

export const mockArticles: NewsItem[] = [
  {
    id: 'art-1',
    slug: 'victoire-2-0-girondins-ath',
    title: 'Le NFC s’impose 2-0 face aux Girondins ATH',
    summary: 'Une victoire nette à domicile lors de la deuxième journée de la phase aller.',
    content: 'Le Ngaoundéré FC a remporté sa rencontre face aux Girondins ATH sur le score de 2-0. Cette victoire confirme la bonne entame de saison des Vert et Blanc après le succès obtenu lors de la première journée.\n\nLe groupe poursuit sa préparation pour la prochaine rencontre de la Super Ligue Régionale Adamaoua.',
    coverImage: '/WhatsApp Image 2026-12-15 at 09.36.12.jpeg',
    category: 'MATCH',
    createdAt: '2026-12-13T18:00:00.000Z',
    author: 'Rédaction NFC',
  },
  {
    id: 'art-2',
    slug: 'victoire-2-1-avenir-meiganga',
    title: 'Première victoire : 2-1 contre Avenir FC Meiganga',
    summary: 'Le NFC ouvre sa saison par une victoire au Stade Ndoumbé Oumar.',
    content: 'Le Ngaoundéré FC a débuté sa saison 2026-2027 avec une victoire 2-1 face à Avenir FC Meiganga. Le succès a été obtenu lors de la première journée de la phase aller.\n\nCette réussite donne trois points au club avant la rencontre contre les Girondins ATH.',
    coverImage: '/WhatsApp Image 2026-12-15 at 09.36.13.jpeg',
    category: 'MATCH',
    createdAt: '2026-12-05T18:00:00.000Z',
    author: 'Rédaction NFC',
  },
  {
    id: 'art-3',
    slug: 'academie-formation-jeunes',
    title: 'L’académie poursuit la formation des jeunes',
    summary: 'Une démarche locale pour accompagner les jeunes joueurs de l’Adamaoua.',
    content: 'L’Académie du Ngaoundéré FC accompagne les jeunes joueurs dans leur progression sportive, éducative et humaine. Les candidatures peuvent être transmises depuis la page Académie du site.\n\nLes informations sur les prochaines détections seront publiées dès confirmation par le club.',
    coverImage: '/accademie1.jpg',
    category: 'ACADEMIE',
    createdAt: '2026-12-10T09:00:00.000Z',
    author: 'Rédaction NFC',
  },
  {
    id: 'art-4',
    slug: 'calendrier-phase-aller',
    title: 'Le calendrier complet de la phase aller',
    summary: 'Neuf journées, neuf clubs et une nouvelle saison pour le NFC.',
    content: 'La Super Ligue Régionale Adamaoua 2026-2027 se déroule en neuf journées pour la phase aller. Le Ngaoundéré FC affrontera huit clubs participants et bénéficiera d’un exempt lors de la huitième journée.\n\nConsultez la page Calendrier pour connaître les dates, lieux et rencontres communiqués.',
    coverImage: '/WhatsApp Image 2026-12-15 at 09.36.13 (2).jpeg',
    category: 'MATCH',
    createdAt: '2026-12-15T12:00:00.000Z',
    author: 'Rédaction NFC',
  },
];

export const mockMedia: MediaItem[] = [
  { id: 'media-1', title: 'Le stade de Ngaoundéré', url: '/stade2.jpg', type: 'IMAGE', album: 'Au stade', createdAt: '2026-11-20' },
  { id: 'media-2', title: 'Ambiance de match', url: '/stade3.jpg', type: 'IMAGE', album: 'Jour de match', createdAt: '2026-11-30' },
  { id: 'media-3', title: 'Le terrain du NFC', url: '/stade4.jpg', type: 'IMAGE', album: 'Au stade', createdAt: '2026-10-04' },
  { id: 'media-4', title: 'Le groupe Vert et Blanc', url: '/cover img equipe.jpg', type: 'IMAGE', album: 'Équipe première', createdAt: '2026-10-01' },
  { id: 'media-5', title: 'Les jeunes de l’académie', url: '/accademie1.jpg', type: 'IMAGE', album: 'Académie', createdAt: '2026-09-15' },
  { id: 'media-6', title: 'Le groupe Vert et Blanc', url: '/WhatsApp Image 2026-12-15 at 09.36.12.jpeg', type: 'IMAGE', album: 'Équipe première', createdAt: '2026-12-15' },
  { id: 'media-7', title: 'Préparation du groupe', url: '/WhatsApp Image 2026-12-15 at 09.36.12 (1).jpeg', type: 'IMAGE', album: 'Équipe première', createdAt: '2026-12-15' },
  { id: 'media-8', title: 'Les joueurs de dos', url: '/WhatsApp Image 2026-12-15 at 09.36.13.jpeg', type: 'IMAGE', album: 'Équipe première', createdAt: '2026-12-15' },
  { id: 'media-9', title: 'Entraînement au ballon', url: '/WhatsApp Image 2026-12-15 at 09.36.13 (1).jpeg', type: 'IMAGE', album: 'Entraînement', createdAt: '2026-12-15' },
  { id: 'media-10', title: 'Une touche de balle', url: '/WhatsApp Image 2026-12-15 at 09.36.13 (2).jpeg', type: 'IMAGE', album: 'Entraînement', createdAt: '2026-12-15' },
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
  rank: 1,
  position: 1,
  teamName: 'Ngaoundéré FC',
  played: 2,
  won: 2,
  drawn: 0,
  lost: 0,
  goalsFor: 4,
  goalsAgainst: 1,
  goalDifference: 3,
  points: 6,
  form: 'VV',
};

export const mockTechnicalStaff: StaffMember[] = [
  {
    id: 'staff-coach-principal',
    initials: 'BB',
    fullName: 'Baba Basile',
    role: 'Coach principal',
    detail: 'Encadrement technique de l’équipe première',
    bgColor: 'green',
  },
  {
    id: 'staff-coach-adjoint',
    initials: 'AJO',
    fullName: 'Ali Jean Otis',
    role: 'Coach adjoint',
    detail: 'Préparation et accompagnement du groupe',
    bgColor: 'dark',
  },
];

export const mockLeagueStandings: LeagueStandingRow[] = [
  { position: 1, teamName: 'Ngaoundéré FC', played: 2, won: 2, drawn: 0, lost: 0, goalsFor: 4, goalsAgainst: 1, goalDifference: 3, points: 6 },
  { position: 2, teamName: 'Girondins ATH', played: 2, won: 1, drawn: 0, lost: 1, goalsFor: 2, goalsAgainst: 2, goalDifference: 0, points: 3 },
  { position: 3, teamName: 'Derkeen Nyambaka', played: 1, won: 0, drawn: 1, lost: 0, goalsFor: 2, goalsAgainst: 2, goalDifference: 0, points: 1 },
  { position: 4, teamName: 'AS Olympique', played: 1, won: 0, drawn: 1, lost: 0, goalsFor: 2, goalsAgainst: 2, goalDifference: 0, points: 1 },
  { position: 5, teamName: 'Amis FC', played: 0, won: null, drawn: null, lost: null, goalsFor: null, goalsAgainst: null, goalDifference: null, points: 0 },
  { position: 6, teamName: 'Ndikwe SA', played: 0, won: null, drawn: null, lost: null, goalsFor: null, goalsAgainst: null, goalDifference: null, points: 0 },
  { position: 7, teamName: 'Young Boys FC', played: 0, won: null, drawn: null, lost: null, goalsFor: null, goalsAgainst: null, goalDifference: null, points: 0 },
  { position: 8, teamName: 'Avenir FC Meiganga', played: 1, won: 0, drawn: 0, lost: 1, goalsFor: 1, goalsAgainst: 2, goalDifference: -1, points: 0 },
  { position: 9, teamName: 'Mont Ngaoundéré FC', played: 1, won: 0, drawn: 0, lost: 1, goalsFor: 0, goalsAgainst: 2, goalDifference: -2, points: 0 },
];

export const mockClubOverview = {
  season: { id: 'season-2026-2027', label: '2026-2027' },
  nfc: mockStanding,
  standings: mockLeagueStandings,
  technicalStaff: mockTechnicalStaff,
  nextMatch: mockMatches.find((match) => match.status === 'PROGRAMME' && new Date(match.date).getTime() > Date.now()) ?? null,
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
  stadium: 'Stade Ndoumbé Oumar (Ngaoundéré)',
  season: '2026-2027',
  competition: 'Super Ligue Régionale Adamaoua',
  phase: 'Phase Aller',
  matchdays: 9,
  clubsCount: 9,
  slogan: 'L’Étoile de l’Adamaoua',
  presentation:
    'Le Ngaoundéré Football Club représente la ville de Ngaoundéré dans les compétitions régionales et accompagne les jeunes talents de l’Adamaoua. Le club réunit une équipe fanion, une académie de formation et une communauté de supporters autour d’un projet sportif accessible, structuré et local.',
  mission:
    'Former les joueurs, développer le football dans la région et créer des moments forts au Stade Ndoumbé Oumar, avec discipline, solidarité et ambition.',
  values: [
    { title: 'Excellence', description: 'Progresser chaque semaine sur le plan technique, physique et mental.' },
    { title: 'Solidarité', description: 'Construire une équipe unie, fidèle à ses supporters et à sa ville.' },
    { title: 'Formation', description: 'Offrir aux jeunes une voie vers le haut niveau et la vie professionnelle.' },
  ],
  teams: [
    { title: 'Équipe première', description: 'Le groupe senior défend les couleurs du NFC en Super Ligue Régionale Adamaoua.', label: 'SENIOR' },
    { title: 'Académie', description: 'Un parcours de formation pour les jeunes catégories, du renforcement technique à la compétition.', label: 'FORMATION' },
    { title: 'Communauté', description: 'Une passion commune portée par les supporters, partenaires et bénévoles autour du club.', label: 'SUPPORTERS' },
  ],
  milestones: [
    { year: 'SAISON 2026-2027', title: 'Une saison structurée', description: 'Une phase aller de neuf journées avec neuf clubs participants.' },
    { year: 'TOUS LES JOURS', title: 'Développement local', description: 'Préparation des joueurs, détection des jeunes et animation du football à Ngaoundéré.' },
    { year: 'OBJECTIF COLLECTIF', title: 'Grandir ensemble', description: 'Faire progresser le groupe, gagner régulièrement et rapprocher le club de son public.' },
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