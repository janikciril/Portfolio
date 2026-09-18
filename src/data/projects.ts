export const categories = ['Video', 'Grafik'] as const

export type Category = (typeof categories)[number]

export type Filter = 'Alle' | Category

export const filters: Filter[] = ['Alle', ...categories]

export type Project = {
  title: string
  context: string
  href: string
  still: string
  // Bewusst eine Liste: Motion Graphics oder Titeldesign koennen spaeter
  // beiden Filtern angehoeren, ohne dass sich am Datenmodell etwas aendert.
  categories: Category[]
}

const STUDY_CONTEXT = 'Multimedia Production, FH Graubünden'

export const projects: Project[] = [
  {
    title: 'Das Büro',
    context: STUDY_CONTEXT,
    href: 'https://youtube.com',
    still: '/portfolio/still-1.jpg',
    categories: ['Video'],
  },
  {
    title: 'Facetten der Freiheit',
    context: STUDY_CONTEXT,
    href: 'https://youtu.be/KvPnbe4dOZQ',
    still: '/portfolio/still-2.jpg',
    categories: ['Video'],
  },
  {
    title: 'Beyond Limits',
    context: STUDY_CONTEXT,
    href: 'https://youtu.be/8NTOVYhRVQQ',
    still: '/portfolio/still-3.jpg',
    categories: ['Video'],
  },
]
