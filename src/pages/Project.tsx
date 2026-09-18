import { Navigate, useParams } from 'react-router-dom'

import useDocumentTitle from '../hooks/useDocumentTitle'
import useLightTheme from '../hooks/useLightTheme'
import { getProjectBySlug } from '../data/projects'

function Project() {
  const { slug } = useParams()
  const project = getProjectBySlug(slug)

  useLightTheme()
  useDocumentTitle(project ? `${project.title} – Janik Honegger` : 'Arbeiten – Janik Honegger')

  if (!project) {
    return <Navigate to="/arbeiten" replace />
  }

  return (
    // Titel, Film und Zeile darunter sitzen auf einer Mittelachse. Die
    // Breite bleibt begrenzt, damit der Film nicht die ganze Seite fuellt.
    <main className="relative z-10 min-h-dvh px-6 pt-28 pb-24 md:px-10">
      <div className="mx-auto w-full max-w-4xl text-center">
        <h1 className="text-2xl md:text-3xl">{project.title}</h1>
        <p className="mt-2 text-[13px] text-ink/40">{project.context}</p>

        {/* 16:9 wie die Karten. Mit ID kommt YouTube ohne Tracking-Domain,
            sonst bleibt das Still, bis ein Film hinterlegt ist. */}
        <div className="relative mt-12 aspect-video overflow-hidden bg-ink/5">
          {project.youtubeId ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${project.youtubeId}`}
              title={project.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="absolute inset-0 h-full w-full"
            />
          ) : (
            <img
              src={project.still}
              alt=""
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
          )}
        </div>

        {project.description ? (
          <p className="mt-10 text-[13px] leading-relaxed">{project.description}</p>
        ) : null}
      </div>
    </main>
  )
}

export default Project
