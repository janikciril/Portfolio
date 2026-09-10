import { useEffect, useState } from 'react'
import { motion } from 'motion/react'

import { filters, type Filter } from '../data/projects'

type Props = {
  active: Filter
  onChange: (filter: Filter) => void
}

function PortfolioFilter({ active, onChange }: Props) {
  // Erst hinter der Hero einblenden, sonst liegt die Leiste auf dem Scroll-Pfeil.
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > window.innerHeight * 0.6)

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    // Volle Breite statt zentriert per translate: Die Leiste ist zusammen
    // 447px breit und ragte damit auf jedem Handy links und rechts aus dem
    // Bild. So darf sie stattdessen in eine zweite Zeile umbrechen.
    <div className={`fixed bottom-0 left-0 z-50 w-full ${visible ? '' : 'pointer-events-none'}`}>
      <motion.div
        animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : 24 }}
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
              className={`rounded-none px-3 py-3 text-sm whitespace-nowrap transition-colors duration-300 sm:px-4 sm:py-1.5 ${
                isActive ? 'bg-red-600 text-white' : 'bg-white text-black hover:bg-white/70'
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
