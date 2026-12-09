/* What Byte says about the current section, typed out. Remount (key) to retype. */
import { useEffect, useState } from 'react'
import clsx from 'clsx'
import { X } from 'lucide-react'
import { ACTS, type SectionId } from '../../lib/robot'
import { robot, useRobot } from './store'

function useTyped(text: string) {
  const [st, setSt] = useState({ text: '', n: 0 })
  const instant = matchMedia('(prefers-reduced-motion: reduce)').matches
  useEffect(() => {
    if (instant) return
    const id = setInterval(() => setSt((s) => (s.text !== text ? { text, n: 1 } : s.n >= text.length ? s : { text, n: s.n + 1 })), 18)
    return () => clearInterval(id)
  }, [text, instant])
  return instant ? text : text.slice(0, st.text === text ? st.n : 0)
}

export function Bubble({ id, compact, onDone, onClose }: { id: SectionId; compact?: boolean; onDone?: () => void; onClose?: () => void }) {
  const { lines } = useRobot()
  const act = ACTS[id]
  const text = act.lines[(lines[id] ?? 0) % act.lines.length]
  const typed = useTyped(text)
  const done = typed.length === text.length
  useEffect(() => {
    if (done) onDone?.()
  }, [done, onDone])
  return (
    <div className={clsx('relative w-full', !compact && 'rounded-2xl bg-ink px-4 py-3 text-white shadow-[0_12px_40px_rgba(13,13,13,0.18)]')}>
      <div className="mb-1 flex items-center justify-between">
        <p className={clsx('font-mono text-[10px] uppercase tracking-[0.18em]', compact ? 'text-accent' : 'text-accent-light')}>Byte · {id === 'top' ? 'hello' : id}</p>
        {onClose && (
          <button onClick={onClose} aria-label="Close speech bubble" className="-mr-2 grid h-6 w-6 place-items-center rounded-full text-white/50 transition hover:bg-white/10 hover:text-white">
            <X size={12} />
          </button>
        )}
      </div>
      {/* the full line reserves the height; the typed copy sits on top of it */}
      <p className={clsx('relative leading-snug', compact ? 'text-[13px]' : 'text-[13.5px] md:text-sm 2xl:text-[15px]')}>
        <span className="invisible">{text}</span>
        <span aria-hidden className="absolute inset-0">
          {typed}
          {!done && <span className="caret" />}
        </span>
        <span className="sr-only" aria-live="polite">
          {text}
        </span>
      </p>
      {act.lines.length > 1 && !compact && (
        <button onClick={() => robot.tap(id)} className="mt-2 text-xs text-white/50 transition hover:text-white">
          Tap Byte for more →
        </button>
      )}
    </div>
  )
}
