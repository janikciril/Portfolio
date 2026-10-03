import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'

import type { Project } from '../data/projects'

type Props = {
  project: Project
}

const MotionLink = motion.create(Link)

function usesTapToPeek() {
  // Schmale Ansicht zaehlt als Mobil, auch wenn der Desktop-Zeiger hovert.
  // Ohne feinen Hover (Telefon, Tablet) gilt dasselbe.
  return (
    window.matchMedia('(max-width: 767px)').matches ||
    !window.matchMedia('(hover: hover) and (pointer: fine)').matches
  )
}

function ProjectCard({ project }: Props) {
  const rootRef = useRef<HTMLDivElement>(null)
  const [peeked, setPeeked] = useState(false)

  useEffect(() => {
    if (!peeked) return

    const close = (event: PointerEvent) => {
      if (rootRef.current?.contains(event.target as Node)) return
      setPeeked(false)
    }

    document.addEventListener('pointerdown', close)
    return () => document.removeEventListener('pointerdown', close)
  }, [peeked])

  return (
    <div ref={rootRef} className={`group relative ${peeked ? 'is-peeked' : ''}`}>
      <MotionLink
        to={`/arbeiten/${project.slug}`}
        className="relative block focus-visible:outline-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        onClick={(event) => {
          // Auf dem Telefon gibt es keinen Hover. Der erste Tap zeigt
          // dasselbe Overlay wie der Zeiger, der zweite oeffnet das Projekt.
          if (!usesTapToPeek() || peeked) return
          event.preventDefault()
          setPeeked(true)
        }}
      >
        {/* Jede Karte ist 16:9, unabhaengig vom Original. object-cover schneidet
            das Still mittig zu, damit die Flaeche vollstaendig gefuellt ist. */}
        <div className="relative aspect-video overflow-hidden bg-ink/5">
          <img
            src={project.still}
            alt=""
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />

          {/* Titel und Kontext liegen im Bild und bleiben unsichtbar, bis
              die Karte den Zeiger, den Fokus oder auf Touch den ersten Tap
              bekommt. Die Abdunklung und der Text kommen gemeinsam, der Text
              steigt zusaetzlich in die Mitte. */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100 group-focus-within:opacity-100 group-[.is-peeked]:opacity-100">
            <div className="absolute inset-0 bg-black/20" />
            <div className="relative w-full translate-y-[30%] px-2.5 text-center transition-transform duration-500 ease-out group-hover:translate-y-0 group-focus-within:translate-y-0 group-[.is-peeked]:translate-y-0">
              <h2 className="text-[13px] font-normal leading-[1.25] text-white [text-shadow:0_1px_10px_rgba(0,0,0,0.45)]">
                {project.title}
              </h2>
              <p className="mt-1 text-[13px] font-normal leading-[1.6] text-white [text-shadow:0_1px_10px_rgba(0,0,0,0.45)]">
                {project.context}
              </p>
            </div>
          </div>
        </div>
      </MotionLink>
    </div>
  )
}

export default ProjectCard
