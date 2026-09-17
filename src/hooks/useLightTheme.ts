import { useLayoutEffect } from 'react'

/**
 * Stellt die Seite auf das helle Theme um, solange die aufrufende Komponente
 * steht: weisse Flaeche, dunkler Text.
 *
 * Gesetzt wird nur ein Attribut. Die Farben selbst stehen in index.css hinter
 * `[data-theme='light']` und definieren dort die Tokens --color-canvas und
 * --color-ink um, aus denen jede Komponente ihre Farben zieht. Header,
 * Navigation und Menue-Overlay folgen deshalb von selbst.
 *
 * Das Attribut sitzt auf <html> und nicht auf der Seite: Die Hintergrundfarbe
 * kommt von body, und der Header liegt fest im Viewport ausserhalb der Seite.
 * Beide erreicht nur eine Umdefinition ganz oben.
 *
 * useLayoutEffect und nicht useEffect: Der Wechsel von einer dunklen Seite ist
 * ein Klick ohne Neuladen. Ein useEffect liefe erst nach dem Zeichnen, die
 * Seite wuerde also fuer einen Frame dunkel aufblitzen.
 */
function useLightTheme() {
  useLayoutEffect(() => {
    const root = document.documentElement
    root.dataset.theme = 'light'

    return () => {
      delete root.dataset.theme
    }
  }, [])
}

export default useLightTheme
