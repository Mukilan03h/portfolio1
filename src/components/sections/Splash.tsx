import { useEffect, useState } from 'react'
import { motion } from 'motion/react'

/* Splash: initial + name reveal with a counter, then a two-layer curtain lifts away. */
const NAME = 'Karmukilan D K'

export function Splash({ onDone, robot }: { onDone: () => void; robot?: boolean }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    const start = performance.now()
    let raf = 0
    const tick = (t: number) => {
      const p = Math.min((t - start) / 1500, 1)
      setN(Math.round((1 - Math.pow(1 - p, 3)) * 100))
      if (p < 1) raf = requestAnimationFrame(tick)
      else setTimeout(onDone, 250)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [onDone])

  return (
    <motion.div className="fixed inset-0 z-[200]" exit={{ pointerEvents: 'none' }}>
      {/* blue under-layer, trails the black one */}
      <motion.div className="absolute inset-0 bg-accent" exit={{ y: '-100%' }} transition={{ duration: 0.9, delay: 0.12, ease: [0.76, 0, 0.24, 1] }} />
      <motion.div
        className="dots absolute inset-0 flex flex-col items-center justify-center bg-ink text-white"
        exit={{ y: '-100%' }}
        transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
      >
        {/* Byte stands here while loading (rendered by the companion, above this layer) */}
        {robot ? <div data-robot-slot="splash" className="h-[200px] w-[180px] md:h-[270px] md:w-[240px] 2xl:h-[340px] 2xl:w-[300px]" /> : (
        <motion.div
          initial={{ scale: 0, rotate: -90 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 14 }}
          className="grid h-20 w-20 place-items-center rounded-full bg-accent text-4xl font-semibold shadow-[0_0_60px_-5px_rgba(47,107,255,0.8)]"
        >
          K
        </motion.div>
        )}
        <div className="mt-8 flex overflow-hidden text-3xl font-semibold tracking-tight md:text-5xl" aria-label={NAME}>
          {NAME.split('').map((c, i) => (
            <motion.span key={i} aria-hidden initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ delay: 0.25 + i * 0.035, duration: 0.6, ease: [0.22, 1, 0.36, 1] }} className="inline-block">
              {c === ' ' ? ' ' : c}
            </motion.span>
          ))}
        </div>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} className="mt-3 font-mono text-xs uppercase tracking-[0.3em] text-white/60">
          AI/ML Developer
        </motion.p>
        <div className="absolute inset-x-6 bottom-8 flex items-end justify-between md:inset-x-12 md:bottom-12">
          <span className="font-mono text-xs text-white/60">Loading portfolio</span>
          <span className="text-6xl font-semibold tabular-nums leading-none md:text-8xl">
            {n}
            <span className="text-accent-light">%</span>
          </span>
        </div>
        <div className="absolute inset-x-0 bottom-0 h-1 bg-white/10">
          <div className="h-full bg-accent" style={{ width: `${n}%` }} />
        </div>
      </motion.div>
    </motion.div>
  )
}
