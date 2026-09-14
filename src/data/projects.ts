export const categories = ['People', 'Corporate', 'Event', 'Studies'] as const

export type Category = (typeof categories)[number]

export type Filter = 'Alle' | Category

export const filters: Filter[] = ['Alle', ...categories]

export type Project = {
  title: string
  context: string
  href: string
  still: string
  // Bewusst eine Liste, weil sich die Filter ueberschneiden: "Studies"
  // beschreibt die Entstehung an der FH, "People", "Corporate" und "Event"
  // die Art der Arbeit. Ein Projekt kann also spaeter beides sein, ohne dass
  // sich am Datenmodell etwas aendern muss.
  categories: Category[]
  // Position im 12-Spalten-Raster und Bildhoehe. Bewusst als vollstaendige
  // Klassennamen, damit Tailwind sie beim Scannen des Codes findet.
  placement: string
  height: string
}

const STUDY_CONTEXT = 'Multimedia Production, FH Graubünden'

export const projects: Project[] = [
  {
    title: 'Das Büro',
    context: STUDY_CONTEXT,
    href: 'https://youtube.com',
    still: '/portfolio/still-1.jpg',
    categories: ['Studies'],
    placement: 'md:col-span-7 md:col-start-1',
    height: 'h-[38vh] md:h-[56vh]',
  },
  {
    title: 'Facetten der Freiheit',
    context: STUDY_CONTEXT,
    href: 'https://youtu.be/KvPnbe4dOZQ',
    still: '/portfolio/still-2.jpg',
    categories: ['Studies'],
    placement: 'md:col-span-4 md:col-start-9 md:mt-32',
    height: 'h-[34vh] md:h-[40vh]',
  },
  {
    title: 'Beyond Limits',
    context: STUDY_CONTEXT,
    href: 'https://youtu.be/8NTOVYhRVQQ',
    still: '/portfolio/still-3.jpg',
    categories: ['Studies'],
    placement: 'md:col-span-6 md:col-start-3',
    height: 'h-[36vh] md:h-[46vh]',
  },
]
