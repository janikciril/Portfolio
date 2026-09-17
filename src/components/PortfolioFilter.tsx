import { motion } from 'motion/react'

import { filters, type Filter } from '../data/projects'

type Props = {
  active: Filter
  onChange: (filter: Filter) => void
}

function PortfolioFilter({ active, onChange }: Props) {
  return (
    // Volle Breite statt zentriert per translate: Die Leiste ist zusammen
    // 447px breit und ragte damit auf jedem Handy links und rechts aus dem
    // Bild. So darf sie stattdessen in eine zweite Zeile umbrechen.
    <div className="fixed bottom-0 left-0 z-50 w-full">
      {/* Sofort da, nur einmal eingeblendet. Die Leiste hing frueher am
          Scrollstand, weil sie sonst auf dem Pfeil der Hero lag; die steht
          inzwischen auf einer eigenen Seite. */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        // pb haelt den Abstand von 2rem und legt auf iPhones die Hoehe des
        // Home-Indikators oben drauf, damit die Leiste nicht darunter liegt.
        className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-2 px-6 pb-[calc(2rem+env(safe-area-inset-bottom))] md:px-10"
      >
        {filters.map((filter) => {
          const isActive = filter === active

          return (
            <button
              key={filter}
              type="button"
              onClick={() => onChange(filter)}
              aria-pressed={isActive}
              // py-3 ergibt auf Mobile 44px Hoehe und damit eine Tap-Flaeche,
              // die den Richtwerten entspricht; ab sm wieder die kompakte Form.
              //
              // Beide Zustaende sind gefuellte Flaechen und tragen die
              // Seitenfarbe als Schrift, also ausgestanzt. Nur die Fuellung
              // unterscheidet sie. Der aktive Knopf stand vorher auf text-ink,
              // was auf dem Rot bei 14px nur 4,01:1 ergab; ausgestanzt sind es
              // 4,72:1 und damit ueber der Anforderung.
              className={`rounded-none px-3 py-3 text-sm whitespace-nowrap text-canvas transition-colors duration-300 sm:px-4 sm:py-1.5 ${
                isActive ? 'bg-accent' : 'bg-ink hover:bg-ink/70'
              }`}
            >
              {filter}
            </button>
          )
        })}
      </motion.div>
    </div>
  )
}

export default PortfolioFilter
