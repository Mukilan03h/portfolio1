/* React Bits / 21st.dev–style primitives, implemented locally so the bundle stays lean. */
import { useEffect, useRef, useState, type ReactNode, type CSSProperties, type MouseEvent } from 'react'
import { motion, useInView, useMotionValue, useSpring, useTransform, animate } from 'motion/react'
import clsx from 'clsx'

/* ---------- SplitText: per-character rise + blur ---------- */
export function SplitText({ text, className, charClassName, delay = 0, stagger = 0.035 }: { text: string; className?: string; charClassName?: string; delay?: number; stagger?: number }) {
  return (
    <span className={clsx('inline-block', className)}>
      <span className="sr-only">{text}</span>
      {text.split('').map((ch, i) => (
        <motion.span
          key={i}
          aria-hidden
          className={clsx('inline-block will-change-transform', charClassName)}
          initial={{ y: '110%', opacity: 0, filter: 'blur(12px)', rotateX: -80 }}
          animate={{ y: '0%', opacity: 1, filter: 'blur(0px)', rotateX: 0 }}
          transition={{ delay: delay + i * stagger, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          {ch === ' ' ? ' ' : ch}
        </motion.span>
      ))}
    </span>
  )
}

/* ---------- BlurText: per-word reveal on scroll ---------- */
export function BlurText({ text, className, as: Tag = 'h2' }: { text: string; className?: string; as?: 'h2' | 'h3' | 'p' }) {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { margin: '-10% 0px' })
  const words = text.split(' ')
  return (
    <Tag ref={ref as never} className={className}>
      {words.map((w, i) => (
        <motion.span
          key={i}
          className="inline-block mr-[0.25em]"
          initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
          animate={inView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : { opacity: 0, y: 30, filter: 'blur(10px)' }}
          transition={{ delay: i * 0.06, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          {w}
        </motion.span>
      ))}
    </Tag>
  )
}

/* ---------- DecryptedText: scrambles into the target text ---------- */
const GLYPHS = '!<>-_\\/[]{}—=+*^?#01アイウエオカキクケコ'
export function DecryptedText({ text, className, speed = 28 }: { text: string; className?: string; speed?: number }) {
  const [out, setOut] = useState(text)
  useEffect(() => {
    let frame = 0
    const total = text.length * 2 + 8
    const id = setInterval(() => {
      frame++
      const revealed = Math.floor((frame / total) * text.length)
      setOut(
        text
          .split('')
          .map((c, i) => (i < revealed || c === ' ' ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
          .join(''),
      )
      if (frame >= total) {
        setOut(text)
        clearInterval(id)
      }
    }, speed)
    return () => clearInterval(id)
  }, [text, speed])
  return <span className={className}>{out}</span>
}

/* ---------- RotatingRoles: cycles DecryptedText ---------- */
export function RotatingText({ items, className, interval = 2600 }: { items: string[]; className?: string; interval?: number }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % items.length), interval)
    return () => clearInterval(id)
  }, [items.length, interval])
  return <DecryptedText key={i} text={items[i]} className={className} />
}

/* ---------- CountUp ---------- */
export function CountUp({ to, decimals = 0, suffix = '', className }: { to: number; decimals?: number; suffix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  useEffect(() => {
    if (!inView || !ref.current) return
    const node = ref.current
    const c = animate(0, to, {
      duration: 2.2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => (node.textContent = v.toFixed(decimals) + suffix),
    })
    return () => c.stop()
  }, [inView, to, decimals, suffix])
  return (
    <span ref={ref} className={className}>
      {(0).toFixed(decimals)}
      {suffix}
    </span>
  )
}

/* ---------- Magnet: element follows cursor slightly ---------- */
export function Magnet({ children, strength = 0.35, className }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useSpring(0, { stiffness: 200, damping: 15 })
  const y = useSpring(0, { stiffness: 200, damping: 15 })
  const onMove = (e: MouseEvent) => {
    const r = ref.current!.getBoundingClientRect()
    x.set((e.clientX - (r.left + r.width / 2)) * strength)
    y.set((e.clientY - (r.top + r.height / 2)) * strength)
  }
  return (
    <motion.div ref={ref} style={{ x, y }} onMouseMove={onMove} onMouseLeave={() => (x.set(0), y.set(0))} className={clsx('inline-block', className)}>
      {children}
    </motion.div>
  )
}

/* ---------- GlowCard: border glow follows pointer (21st.dev glowing-effect) ---------- */
export function GlowCard({ children, className, style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null)
  const onMove = (e: MouseEvent) => {
    const r = ref.current!.getBoundingClientRect()
    ref.current!.style.setProperty('--x', `${e.clientX - r.left}px`)
    ref.current!.style.setProperty('--y', `${e.clientY - r.top}px`)
  }
  return (
    <div ref={ref} onMouseMove={onMove} className={clsx('glow-card', className)} style={style}>
      {children}
    </div>
  )
}

/* ---------- TiltCard: 3D perspective tilt ---------- */
export function TiltCard({ children, className, max = 10 }: { children: ReactNode; className?: string; max?: number }) {
  const mx = useMotionValue(0.5)
  const my = useMotionValue(0.5)
  const rx = useSpring(useTransform(my, [0, 1], [max, -max]), { stiffness: 150, damping: 18 })
  const ry = useSpring(useTransform(mx, [0, 1], [-max, max]), { stiffness: 150, damping: 18 })
  return (
    <motion.div
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000, transformStyle: 'preserve-3d' }}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        mx.set((e.clientX - r.left) / r.width)
        my.set((e.clientY - r.top) / r.height)
      }}
      onMouseLeave={() => (mx.set(0.5), my.set(0.5))}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/* ---------- Reveal: generic fade-up on scroll ---------- */
export function Reveal({ children, delay = 0, className, y = 40 }: { children: ReactNode; delay?: number; className?: string; y?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: y * 1.4, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: false, margin: '-6% 0px' }}
      transition={{ delay, duration: 1, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}

/* ---------- SectionLabel ---------- */
export function SectionLabel({ index, children }: { index: string; children: ReactNode }) {
  return (
    <div className="mb-5 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.3em] text-accent">
      <span className="opacity-50">{index}</span>
      <span className="h-px w-10 bg-accent" />
      {children}
    </div>
  )
}

/* ---------- Marquee ---------- */
export function Marquee({ items, reverse, duration = 40 }: { items: string[]; reverse?: boolean; duration?: number }) {
  const row = [...items, ...items]
  return (
    <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
      <div className={clsx('marquee gap-4 py-2', reverse && 'reverse')} style={{ '--dur': `${duration}s` } as CSSProperties}>
        {row.map((t, i) => (
          <span key={i} className="flex shrink-0 items-center gap-4 font-display text-2xl font-medium md:text-4xl">
            {t}
            <span className="text-xl text-accent">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}

/* ---------- MaskText: words slide up from behind a mask. Wrap accent words in *stars*. ---------- */
export function MaskText({ text, className, as: Tag = 'h2', delay = 0, accentClass = 'text-accent' }: { text: string; className?: string; as?: 'h1' | 'h2' | 'h3' | 'p'; delay?: number; accentClass?: string }) {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { margin: '-12% 0px' })
  const words = text.split(' ')
  return (
    <Tag ref={ref as never} className={className}>
      <span className="sr-only">{text.replace(/\*/g, '')}</span>
      {words.map((w, i) => {
        const accent = w.startsWith('*')
        const clean = w.replace(/\*/g, '')
        return (
          <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.08em] align-bottom">
            <motion.span
              className={clsx('inline-block', accent && accentClass)}
              initial={{ y: '105%' }}
              animate={inView ? { y: '0%' } : { y: '105%' }}
              transition={{ delay: delay + i * 0.05, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              {clean}
              {i < words.length - 1 ? ' ' : ''}
            </motion.span>
          </span>
        )
      })}
    </Tag>
  )
}
