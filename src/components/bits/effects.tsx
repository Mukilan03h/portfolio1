import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'

/* ---------- Custom cursor: dot + lagging ring, inverts over light/dark ---------- */
export function Cursor() {
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const rx = useSpring(x, { stiffness: 180, damping: 20, mass: 0.6 })
  const ry = useSpring(y, { stiffness: 180, damping: 20, mass: 0.6 })
  const scale = useSpring(1, { stiffness: 300, damping: 20 })
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    document.body.classList.add('has-cursor')
    const move = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      scale.set((e.target as HTMLElement).closest('a,button,input,textarea,[data-hover]') ? 2.2 : 1)
    }
    window.addEventListener('pointermove', move)
    return () => {
      window.removeEventListener('pointermove', move)
      document.body.classList.remove('has-cursor')
    }
  }, [x, y, scale])
  return (
    <div className="pointer-events-none fixed inset-0 z-[100] hidden [@media(pointer:fine)]:block">
      <motion.div style={{ x, y }} className="absolute -left-1 -top-1 h-2 w-2 rounded-full bg-brand" />
      <motion.div style={{ x: rx, y: ry, scale }} className="absolute -left-5 -top-5 h-10 w-10 rounded-full border border-white mix-blend-difference" />
    </div>
  )
}

/* ---------- ClickSpark (React Bits) ---------- */
export function ClickSpark({ color = '#f26b1d', count = 9, radius = 24 }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const c = ref.current!
    const ctx = c.getContext('2d')!
    let sparks: { x: number; y: number; a: number; t: number }[] = []
    let raf = 0
    const resize = () => {
      c.width = innerWidth * devicePixelRatio
      c.height = innerHeight * devicePixelRatio
      ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0)
    }
    resize()
    addEventListener('resize', resize)
    const draw = (now: number) => {
      ctx.clearRect(0, 0, innerWidth, innerHeight)
      sparks = sparks.filter((s) => {
        const p = (now - s.t) / 450
        if (p >= 1) return false
        const e = 1 - Math.pow(1 - p, 3)
        const d = e * radius
        const len = 9 * (1 - e)
        ctx.strokeStyle = color
        ctx.lineWidth = 2
        ctx.beginPath()
        ctx.moveTo(s.x + d * Math.cos(s.a), s.y + d * Math.sin(s.a))
        ctx.lineTo(s.x + (d + len) * Math.cos(s.a), s.y + (d + len) * Math.sin(s.a))
        ctx.stroke()
        return true
      })
      raf = sparks.length ? requestAnimationFrame(draw) : 0
    }
    const click = (e: MouseEvent) => {
      const now = performance.now()
      for (let i = 0; i < count; i++) sparks.push({ x: e.clientX, y: e.clientY, a: (Math.PI * 2 * i) / count, t: now })
      if (!raf) raf = requestAnimationFrame(draw)
    }
    addEventListener('click', click)
    return () => {
      removeEventListener('click', click)
      removeEventListener('resize', resize)
      cancelAnimationFrame(raf)
    }
  }, [color, count, radius])
  return <canvas ref={ref} className="pointer-events-none fixed inset-0 z-[99] h-full w-full" />
}
