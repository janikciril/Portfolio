import type { ReactNode } from 'react'

type Props = {
  title: string
  children: ReactNode
}

/** Ein Abschnitt der Rechtsseiten (Datenschutz, Impressum): Titel und Absaetze darunter. */
function LegalSection({ title, children }: Props) {
  return (
    <section className="mt-10 md:mt-12">
      <h2 className="text-base font-medium md:text-lg">{title}</h2>
      <div className="mt-3 flex flex-col gap-3">{children}</div>
    </section>
  )
}

export default LegalSection
