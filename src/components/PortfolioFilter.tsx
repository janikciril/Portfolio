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
    // Die Positionierung bleibt auf einem eigenen Element: Motion schreibt sein
    // transform inline und wuerde -translate-x-1/2 sonst ueberschreiben.
    <div
      className={`fixed bottom-8 left-1/2 z-50 -translate-x-1/2 ${
        visible ? '' : 'pointer-events-none'
      }`}
    >
      <motion.div
        animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : 24 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="flex items-center gap-2 px-4"
      >
        {filters.map((filter) => {
          const isActive = filter === active

          return (
            <button
              key={filter}
              type="button"
              onClick={() => onChange(filter)}
              aria-pressed={isActive}
              className={`rounded-none px-4 py-1.5 text-sm whitespace-nowrap transition-colors duration-300 ${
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
