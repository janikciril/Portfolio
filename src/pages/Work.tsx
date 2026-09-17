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
      {/* Der Abstand richtet das Raster unter dem festen Header aus und haelt
          die letzte Reihe ueber der Filterleiste. Die Seitenraender folgen dem
          Header, damit Logo und Karten auf derselben Kante liegen; zwischen
          den Karten bleiben 20px. */}
      <main className="relative z-10 min-h-dvh px-6 pt-24 pb-40 md:px-10">
        {/* Die Seite braucht eine Ueberschrift, ihr Titel steht aber schon im
            Header und in der Navigation. Sichtbar waere er doppelt, fuer
            Screenreader und die Gliederung des Dokuments fehlt er ohne. */}
        <h1 className="sr-only">Arbeiten</h1>

        {/* Der Wechsel haengt am Filternamen: Die alte Auswahl blendet komplett
            aus, danach die neue ein. */}
        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="grid w-full grid-cols-1 gap-5 md:grid-cols-2"
          >
            {visibleProjects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}

            {visibleProjects.length === 0 && (
              <p className="text-sm text-ink/40 md:col-span-2">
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
