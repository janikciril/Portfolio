export const categories = ['Video', 'Grafik'] as const

export type Category = (typeof categories)[number]

export type Filter = 'Alle' | Category

export const filters: Filter[] = ['Alle', ...categories]

export type Project = {
  slug: string
  title: string
  context: string
  // Kurze Zeile unter dem Video auf der Projektseite.
  description: string
  // YouTube-IDs ohne URL. Ist die Liste leer, zeigt die Projektseite das Still.
  youtubeIds: string[]
  // Optional: ID einer YouTube-Playlist (z. B. alle Uploads eines Kanals).
  // Wird nach den einzelnen Filmen als Embed angezeigt.
  youtubePlaylistId?: string
  still: string
  // Bewusst eine Liste: Motion Graphics oder Titeldesign koennen spaeter
  // beiden Filtern angehoeren, ohne dass sich am Datenmodell etwas aendert.
  categories: Category[]
}

const STUDY_CONTEXT = 'Multimedia Production, FH Graubünden'

export const projects: Project[] = [
  {
    slug: 'video-ad',
    title: 'Video Ads',
    context: 'Infinity.swiss',
    description: 'Werbevideo für Infinity.swiss\ndirected by Stefan Wittwer',
    youtubeIds: ['MJQK5l4tj70', 'oRR8thaf_B8', 'FD27sYG1jq0'],
    still: '/portfolio/video-ad.jpg',
    categories: ['Video'],
  },
  {
    slug: 'das-buero',
    title: 'Das Büro',
    context: STUDY_CONTEXT,
    description: 'Colorgrading Projekt',
    youtubeIds: ['ffdbaByq7hk'],
    still: '/portfolio/still-1.jpg',
    categories: ['Video'],
  },
  {
    slug: 'facetten-der-freiheit',
    title: 'Facetten der Freiheit',
    context: STUDY_CONTEXT,
    description: 'Dokumentation über das Leben in Berlin',
    youtubeIds: ['KvPnbe4dOZQ'],
    still: '/portfolio/still-2.jpg',
    categories: ['Video'],
  },
  {
    slug: 'beyond-limits',
    title: 'Beyond Limits',
    context: STUDY_CONTEXT,
    description: 'Bericht mit Lena Müller',
    youtubeIds: ['8NTOVYhRVQQ'],
    still: '/portfolio/still-3.jpg',
    categories: ['Video'],
  },
  {
    slug: 'katerzmorga',
    title: 'Katerzmorga',
    context: STUDY_CONTEXT,
    description: 'Satire Nachrichtensendung',
    youtubeIds: [],
    // Uploads-Playlist des Kanals @Katerzmorga: Kanal-ID UCAnkJr288H4Py9zj9BtG4bQ
    // mit UC durch UU ersetzt. Neue Folgen erscheinen dadurch automatisch.
    youtubePlaylistId: 'UUAnkJr288H4Py9zj9BtG4bQ',
    still: '/portfolio/katerzmorga.png',
    categories: ['Video'],
  },
]

export function getProjectBySlug(slug: string | undefined) {
  if (!slug) return undefined

  return projects.find((project) => project.slug === slug)
}
