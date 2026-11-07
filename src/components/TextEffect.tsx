import { memo } from 'react'
import { motion } from 'motion/react'
import type { TargetAndTransition, Variants } from 'motion/react'

/**
 * Text, der Wort fuer Wort (oder Buchstabe fuer Buchstabe, Zeile fuer Zeile)
 * einblendet. Uebernommen aus motion-primitives (TextEffect) und auf das
 * beschnitten, was dieses Projekt braucht: Das Projekt hat weder shadcn noch
 * den @/-Alias, und Ein- und Ausblenden per AnimatePresence kommt nicht vor.
 *
 * Einstellungen, die man zum Ausprobieren braucht:
 * - preset: wie ein Segment erscheint (fade-in-blur, blur, scale, fade, slide)
 * - speedReveal: je hoeher, desto schneller folgt ein Segment dem vorigen
 * - speedSegment: je hoeher, desto kuerzer blendet ein einzelnes Segment ein
 * - delay: Wartezeit in Sekunden, bevor das erste Segment startet
 */

export type PresetType = 'blur' | 'fade-in-blur' | 'scale' | 'fade' | 'slide'

export type PerType = 'word' | 'char' | 'line'

export type TextEffectProps = {
  children: string
  per?: PerType
  as?: 'p' | 'h1' | 'h2' | 'h3' | 'span' | 'div'
  className?: string
  preset?: PresetType
  /** Sekunden bis zum ersten Segment. */
  delay?: number
  speedReveal?: number
  speedSegment?: number
  /** Feuert, wenn der letzte Buchstabe oder das letzte Wort fertig ist. */
  onAnimationComplete?: () => void
}

/** Abstand zwischen zwei Segmenten in Sekunden, bei speedReveal 1. */
const STAGGER: Record<PerType, number> = {
  char: 0.03,
  word: 0.05,
  line: 0.1,
}

/** Start und Ziel eines einzelnen Segments je Preset. */
const PRESETS: Record<PresetType, { hidden: TargetAndTransition; visible: TargetAndTransition }> = {
  blur: {
    hidden: { opacity: 0, filter: 'blur(12px)' },
    visible: { opacity: 1, filter: 'blur(0px)' },
  },
  'fade-in-blur': {
    hidden: { opacity: 0, y: 20, filter: 'blur(12px)' },
    visible: { opacity: 1, y: 0, filter: 'blur(0px)' },
  },
  scale: {
    hidden: { opacity: 0, scale: 0 },
    visible: { opacity: 1, scale: 1 },
  },
  fade: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  },
  slide: {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  },
}

/**
 * Zerlegt den Text. Bei Woertern und Buchstaben bleiben die Leerzeichen als
 * eigene Segmente erhalten, damit der Satz nach dem Einblenden unveraendert
 * aussieht.
 */
function splitText(text: string, per: PerType) {
  if (per === 'line') return text.split('\n')

  return text.split(/(\s+)/)
}

type SegmentProps = {
  segment: string
  variants: Variants
  per: PerType
}

const Segment = memo(function Segment({ segment, variants, per }: SegmentProps) {
  if (per === 'line') {
    return (
      <motion.span variants={variants} className="block">
        {segment}
      </motion.span>
    )
  }

  if (per === 'word') {
    return (
      // aria-hidden: Der volle Text steht einmal unsichtbar fuer Screenreader
      // im Element, die einzelnen Woerter wuerden sonst doppelt vorgelesen.
      <motion.span aria-hidden="true" variants={variants} className="inline-block whitespace-pre">
        {segment}
      </motion.span>
    )
  }

  return (
    <motion.span className="inline-block whitespace-pre">
      {segment.split('').map((char, index) => (
        <motion.span
          key={`char-${index}`}
          aria-hidden="true"
          variants={variants}
          className="inline-block whitespace-pre"
        >
          {char}
        </motion.span>
      ))}
    </motion.span>
  )
})

function TextEffect({
  children,
  per = 'word',
  as = 'p',
  className,
  preset = 'fade',
  delay = 0,
  speedReveal = 1,
  speedSegment = 1,
  onAnimationComplete,
}: TextEffectProps) {
  const MotionTag = motion[as] as typeof motion.div

  const container: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: STAGGER[per] / speedReveal,
        delayChildren: delay,
      },
    },
  }

  const item: Variants = {
    hidden: PRESETS[preset].hidden,
    visible: {
      ...PRESETS[preset].visible,
      transition: { duration: 0.3 / speedSegment },
    },
  }

  return (
    <MotionTag
      initial="hidden"
      animate="visible"
      variants={container}
      className={className}
      onAnimationComplete={onAnimationComplete}
    >
      {per !== 'line' ? <span className="sr-only">{children}</span> : null}

      {splitText(children, per).map((segment, index) => (
        <Segment key={`${per}-${index}-${segment}`} segment={segment} variants={item} per={per} />
      ))}
    </MotionTag>
  )
}

export default TextEffect
