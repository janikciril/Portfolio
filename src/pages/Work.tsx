import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

import PortfolioFilter from '../components/PortfolioFilter'
import ProjectCard from '../components/ProjectCard'
import useDocumentTitle from '../hooks/useDocumentTitle'
import useLightTheme from '../hooks/useLightTheme'
import { projects, type Filter } from '../data/projects'

function Work() {
  const [filter, setFilter] = useState<Filter>('Alle')

  useLightTheme()
  useDocumentTitle('Arbeiten – Janik Honegger')

  const visibleProjects = useMemo(
    () => (filter === 'Alle' ? projects : projects.filter((p) => p.categories.includes(filter))),
    [filter],
  )

  return (
    <>
      {/* pt haelt das Raster unter dem festen Header, pb ueber der Filterleiste,
          die am unteren Rand liegt. */}
      <main className="relative z-10 min-h-dvh px-6 pt-32 pb-40 md:px-10">
        {/* Die Seite braucht eine Ueberschrift, ihr Titel steht aber schon im
            Header und in der Navigation. Sichtbar waere er doppelt, fuer
            Screenreader und die Gliederung des Dokuments fehlt er ohne. */}
        <h1 className="sr-only">Arbeiten</h1>

        {/* Der Wechsel haengt am Filternamen: Die alte Auswahl blendet komplett
            aus, danach die neue ein. Das vermeidet die Sprünge, die entstehen,
            wenn einzelne Karten aus dem versetzten Raster herausfallen. */}
        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="grid w-full grid-cols-1 gap-y-20 md:grid-cols-12 md:gap-y-24"
          >
            {visibleProjects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}

            {visibleProjects.length === 0 && (
              <p className="text-sm text-ink/40 md:col-span-12">
                In dieser Kategorie gibt es noch keine Projekte.
              </p>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <PortfolioFilter active={filter} onChange={setFilter} />
    </>
  )
}

export default Work
