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
  // Optional: weitere Bilder (z. B. einzelne Plakate). Die Projektseite zeigt
  // zuerst das Still, darunter diese Bilder. Nur fuer Projekte ohne Film.
  images?: string[]
  // Optional: Link zum YouTube-Kanal. Steht unter den Filmen, vor der Zeile.
  channelUrl?: string
  // Text des Kanal-Links. Ohne Angabe steht dort "YouTube-Kanal".
  channelLabel?: string
  // Optional: Film noch nicht oeffentlich. Die Projektseite zeigt "Coming soon"
  // ueber dem Bild und darunter diesen Text als Begruendung.
  comingSoon?: string
  still: string
  // Bewusst eine Liste: Motion Graphics oder Titeldesign koennen spaeter
  // beiden Filtern angehoeren, ohne dass sich am Datenmodell etwas aendert.
  categories: Category[]
}

const STUDY_CONTEXT = 'Multimedia Production, FH Graubünden'

export const projects: Project[] = [
  {
    slug: 'papa',
    title: 'Papa',
    context: STUDY_CONTEXT,
    // Jede Zeile der Beschreibung ist ein \n (die Projektseite setzt
    // whitespace-pre-line). Zuletzt steht jeweils, was Janik beigetragen hat.
    description: 'Geschichte eines Vaters, ein Herzensprojekt\nDP',
    // Noch kein YouTube-Link: Solange die Liste leer ist, zeigt die
    // Projektseite das Still als Platzhalter. Sobald der Film online ist,
    // hier die ID eintragen.
    youtubeIds: [],
    comingSoon:
      'Der Film wurde bei einem Kurzfilmwettbewerb eingereicht und kann deshalb noch nicht veröffentlicht werden.',
    still: '/portfolio/papa.jpg',
    categories: ['Video'],
  },
  {
    slug: 'simons-kaffeeroesterei',
    title: 'Simons Kaffee Rösterei',
    context: STUDY_CONTEXT,
    description: 'Dokumentarisches Portrait über Kaffeeröster Simon Inniger\nDP work, Lighting',
    youtubeIds: ['t-DohLAX7yw'],
    still: '/portfolio/simons-kaffeeroesterei.jpg',
    categories: ['Video'],
  },
  {
    slug: 'das-buero',
    title: 'Das Büro',
    context: STUDY_CONTEXT,
    description: 'Colorgrading Projekt\nDirection, DP work, Lighting, Editing, Colors',
    youtubeIds: ['ffdbaByq7hk'],
    still: '/portfolio/das-buero.jpg',
    categories: ['Video'],
  },
  {
    slug: 'facetten-der-freiheit',
    title: 'Facetten der Freiheit',
    context: STUDY_CONTEXT,
    description: 'Dokumentation über das Leben in Berlin\nAudio, Lighting',
    youtubeIds: ['KvPnbe4dOZQ'],
    still: '/portfolio/facetten-der-freiheit.jpg',
    categories: ['Video'],
  },
  {
    slug: 'katerzmorga',
    title: 'Katerzmorga',
    context: STUDY_CONTEXT,
    description: 'Satire Nachrichtensendung\nWriter, On-Screen Talent, DP work, Lighting, Set Design',
    youtubeIds: ['YgWX_aZ1Ktw'],
    channelUrl: 'https://www.youtube.com/@Katerzmorga',
    channelLabel: '@katerzmorga',
    still: '/portfolio/katerzmorga.png',
    categories: ['Video'],
  },
  {
    slug: 'beyond-limits',
    title: 'Beyond Limits',
    context: STUDY_CONTEXT,
    description: 'Bericht mit Lena Müller\nDP work, Lighting',
    youtubeIds: ['8NTOVYhRVQQ'],
    still: '/portfolio/beyond-limits.jpg',
    categories: ['Video'],
  },
  {
    slug: 'greenbite',
    title: 'Greenbite',
    context: STUDY_CONTEXT,
    description:
      'Plakatkampagne für das fiktive Unternehmen Greenbite,\ndas Essen auf essbarem Geschirr und Besteck verkauft',
    youtubeIds: [],
    // Das Mockup ist zugleich Vorschaubild und erstes Bild der Projektseite,
    // darunter folgen die einzelnen Plakate.
    images: [
      '/portfolio/greenbite-plakat-1.jpg',
      '/portfolio/greenbite-plakat-2.jpg',
      '/portfolio/greenbite-plakat-3.jpg',
    ],
    still: '/portfolio/greenbite.jpg',
    categories: ['Grafik'],
  },
  {
    slug: 'video-ad',
    title: 'Video Ads',
    context: 'Infinity.swiss',
    description: 'Werbevideo für Infinity.swiss\ndirected by Stefan Wittwer\nDP, Lighting',
    youtubeIds: ['MJQK5l4tj70', 'oRR8thaf_B8', 'FD27sYG1jq0'],
    still: '/portfolio/video-ad.jpg',
    categories: ['Video'],
  },
]

export function getProjectBySlug(slug: string | undefined) {
  if (!slug) return undefined

  return projects.find((project) => project.slug === slug)
}
