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
  // YouTube-ID ohne URL. Fehlt sie, zeigt die Projektseite das Still.
  youtubeId?: string
  still: string
  // Bewusst eine Liste: Motion Graphics oder Titeldesign koennen spaeter
  // beiden Filtern angehoeren, ohne dass sich am Datenmodell etwas aendert.
  categories: Category[]
}

const STUDY_CONTEXT = 'Multimedia Production, FH Graubünden'

export const projects: Project[] = [
  {
    slug: 'das-buero',
    title: 'Das Büro',
    context: STUDY_CONTEXT,
    description: 'Colorgrading Projekt',
    youtubeId: 'ffdbaByq7hk',
    still: '/portfolio/still-1.jpg',
    categories: ['Video'],
  },
  {
    slug: 'facetten-der-freiheit',
    title: 'Facetten der Freiheit',
    context: STUDY_CONTEXT,
    description: 'Dokumentation über das Leben in Berlin',
    youtubeId: 'KvPnbe4dOZQ',
    still: '/portfolio/still-2.jpg',
    categories: ['Video'],
  },
  {
    slug: 'beyond-limits',
    title: 'Beyond Limits',
    context: STUDY_CONTEXT,
    description: 'Bericht mit Lena Müller',
    youtubeId: '8NTOVYhRVQQ',
    still: '/portfolio/still-3.jpg',
    categories: ['Video'],
  },
]

export function getProjectBySlug(slug: string | undefined) {
  if (!slug) return undefined

  return projects.find((project) => project.slug === slug)
}
