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

  // Einzelne Filme und optional eine Playlist (z. B. ganzer Kanal) landen in
  // derselben Liste, damit die Darstellung gleich bleibt.
  const embeds = [
    ...project.youtubeIds.map((id, index) => ({
      key: id,
      src: `https://www.youtube-nocookie.com/embed/${id}`,
      title: index === 0 ? project.title : `${project.title} ${index + 1}`,
    })),
    ...(project.youtubePlaylistId
      ? [
          {
            key: project.youtubePlaylistId,
            src: `https://www.youtube-nocookie.com/embed/videoseries?list=${project.youtubePlaylistId}`,
            title: project.title,
          },
        ]
      : []),
  ]

  return (
    // Titel, Film und Zeile darunter sitzen auf einer Mittelachse. Die
    // Breite bleibt begrenzt, damit der Film nicht die ganze Seite fuellt.
    <main className="relative z-10 min-h-dvh px-6 pt-28 pb-24 md:px-10">
      <div className="mx-auto w-full max-w-4xl text-center">
        <h1 className="text-2xl md:text-3xl">{project.title}</h1>
        <p className="mt-2 text-[13px] text-ink/40">{project.context}</p>

        {/* 16:9 wie die Karten. Mit IDs kommen die Filme untereinander,
            sonst bleibt das Still, bis etwas hinterlegt ist. */}
        {embeds.length > 0 ? (
          <div className="mt-12 flex flex-col gap-8">
            {embeds.map((embed) => (
              <div key={embed.key} className="relative aspect-video overflow-hidden bg-ink/5">
                <iframe
                  src={embed.src}
                  title={embed.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full"
                />
              </div>
            ))}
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

        {project.description ? (
          <p className="mt-10 whitespace-pre-line text-[13px] leading-relaxed">
            {project.description}
          </p>
        ) : null}
      </div>
    </main>
  )
}

export default Project
