import type { ReactNode } from 'react'

type Props = {
  href: string
  children: ReactNode
  /** Oeffnet in einem neuen Tab, ohne dass die Gegenseite etwas ueber uns erfaehrt. */
  external?: boolean
}

/** Link im Fliesstext der Rechtsseiten: unterstrichen, beim Hover leicht abgedunkelt. */
function TextLink({ href, children, external = false }: Props) {
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className="underline underline-offset-4 transition-opacity duration-300 hover:opacity-60"
    >
      {children}
    </a>
  )
}

export default TextLink
