import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'

import type { Project } from '../data/projects'

type Props = {
  project: Project
}

function ProjectCard({ project }: Props) {
  const frame = useRef<HTMLDivElement>(null)

  // 0 = Bild betritt den Viewport von unten, 1 = es verlaesst ihn nach oben.
  const { scrollYProgress } = useScroll({
    target: frame,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], ['-10%', '10%'])

  return (
    <motion.a
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group block ${project.placement}`}
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      exit={{ opacity: 0, y: -24 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
    >
      <div
        ref={frame}
        className={`relative overflow-hidden rounded-lg bg-white/5 ${project.height}`}
      >
        {/* Das Bild ist hoeher als sein Rahmen, damit die Parallax-Verschiebung
            oben und unten niemals eine Luecke freilegt. */}
        <motion.div style={{ y }} className="absolute inset-x-0 top-[-15%] h-[130%]">
          <img
            src={project.still}
            alt={project.title}
            loading="lazy"
            className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />
        </motion.div>
      </div>

      <p className="font-display mt-4 text-base text-white/50 transition-colors duration-300 group-hover:text-white md:text-lg">
        {project.title}
      </p>
      <p className="mt-1 text-xs text-white/30 md:text-sm">{project.context}</p>
    </motion.a>
  )
}

export default ProjectCard
