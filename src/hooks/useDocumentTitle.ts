import { useEffect } from 'react'

/**
 * Setzt den Titel des Dokuments, also die Beschriftung des Browser-Tabs.
 *
 * Bewusst ohne Wiederherstellen des vorherigen Titels: Jede Seite sagt selbst,
 * wie sie heisst, und beim Wechsel gewinnt die neue. Mit Speichern und
 * Zuruecksetzen haengt der Titel dagegen von der Reihenfolge der Wechsel ab,
 * und wer ueber drei Seiten navigiert, landet am Ende beim falschen.
 */
function useDocumentTitle(title: string) {
  useEffect(() => {
    document.title = title
  }, [title])
}

export default useDocumentTitle
