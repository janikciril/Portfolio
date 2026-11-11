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
        <h1 className="text-2xl font-medium md:text-3xl">{project.title}</h1>
        <p className="mt-2 text-[13px] text-ink/40">{project.context}</p>

        {/* Noch nicht oeffentlich: Hinweis zwischen Titel und Bild. */}
        {project.comingSoon ? (
          <div className="mt-6">
            <p className="text-[13px] font-medium tracking-[0.2em] uppercase">Coming soon</p>
            <p className="mx-auto mt-2 max-w-md text-[13px] leading-snug text-ink/60">
              {project.comingSoon}
            </p>
          </div>
        ) : null}

        {/* 16:9 wie die Karten. Mit IDs kommen die Filme untereinander,
            sonst bleibt das Still, bis etwas hinterlegt ist. */}
        {project.youtubeIds.length > 0 ? (
          <div className="mt-12 flex flex-col gap-8">
            {project.youtubeIds.map((id, index) => (
              <div key={id} className="relative aspect-video overflow-hidden bg-ink/5">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${id}`}
                  title={index === 0 ? project.title : `${project.title} ${index + 1}`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full"
                />
              </div>
            ))}
          </div>
        ) : project.images ? (
          // Grafikprojekt: erst das Still in voller Form (4:3, nicht auf 16:9
          // beschnitten wie auf der Karte), darunter die einzelnen Bilder.
          <div className="mt-12 flex flex-col gap-8">
            <img src={project.still} alt={project.title} className="w-full bg-ink/5" />

            <div className="grid gap-8 sm:grid-cols-3">
              {project.images.map((src, index) => (
                <img
                  key={src}
                  src={src}
                  alt={`${project.title} Plakat ${index + 1}`}
                  loading="lazy"
                  className="aspect-[2/3] w-full bg-ink/5 object-cover"
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="relative mt-12 aspect-video overflow-hidden bg-ink/5">
            <img
              src={project.still}
              alt=""
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
          </div>
        )}

        {/* Der Kanal steht direkt unter dem Film, noch vor der Zeile. Link und
            Beschreibung teilen sich denselben Zeilenabstand und haengen eng
            aneinander, damit sie als ein Text lesen und nicht als Absaetze. */}
        {project.channelUrl ? (
          <p className="mt-10 text-[13px] leading-snug">
            <a
              href={project.channelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 transition-opacity duration-300 hover:opacity-60"
            >
              {project.channelLabel ?? 'YouTube-Kanal'}
            </a>
          </p>
        ) : null}

        {project.description ? (
          <p
            className={`${project.channelUrl ? 'mt-1' : 'mt-10'} whitespace-pre-line text-[13px] leading-snug`}
          >
            {project.description}
          </p>
        ) : null}
      </div>
    </main>
  )
}

export default Project
