/* Byte, the companion robot, in the bottom-right corner.
 * While loading he waves on the splash, then flies down into the corner and talks about
 * whichever section is on screen. His bubble folds away after each line; tap him for more.
 * The 3D scene is code-split, but starts downloading as soon as the app boots. */
import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { Bot, X } from 'lucide-react'
import { ACTS, SECTIONS, type Eyes, type SectionId } from '../../lib/robot'
import { robot, useRobot } from './store'
import { Bubble } from './Bubble'

const scene = import('./RobotScene') // begin fetching during the splash
const RobotScene = lazy(() => scene)

const FLIGHT_MS = 900
const ease = (k: number) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2)
type Pos = { x: number; y: number; s: number }

/* canvas size = the corner spot's size at each breakpoint (bigger on large screens) */
const baseFor = (w: number) => (w >= 1536 ? { w: 340, h: 380 } : w >= 768 ? { w: 270, h: 300 } : { w: 200, h: 225 })

export function Companion({ loading }: { loading: boolean }) {
  const { active, poke, happy, open, lines } = useRobot()
  const [sceneReady, setSceneReady] = useState(false)
  const [landed, setLanded] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [base] = useState(() => baseFor(window.innerWidth))
  const box = useRef<HTMLDivElement>(null)
  const loadingRef = useRef(loading)
  useEffect(() => {
    loadingRef.current = loading
  }, [loading])

  // which section is on screen
  useEffect(() => {
    if (loading) return
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && robot.setActive(e.target.id as SectionId)), {
      rootMargin: '-45% 0px -50% 0px',
    })
    SECTIONS.forEach((id) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [loading])

  // fold the bubble away a while after each line, so it doesn't sit over the page
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const onDone = useCallback(() => {
    clearTimeout(timer.current)
    timer.current = setTimeout(() => robot.setOpen(false), 9000)
  }, [])
  useEffect(() => () => clearTimeout(timer.current), [])

  // keep the canvas on its spot: the splash while loading, then fly to the corner
  useEffect(() => {
    const el = box.current!
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    let target = 'splash'
    let pos: Pos | null = null
    let flight: { from: Pos; t0: number } | null = null
    let aboveAll = true // over the splash curtain until he has landed

    const rectOf = (id: string) => {
      const r = document.querySelector<HTMLElement>(`[data-robot-slot="${id}"]`)?.getBoundingClientRect()
      return r && r.width > 0 ? r : null
    }

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick)
      if (!loadingRef.current && target === 'splash' && rectOf('corner')) {
        target = 'corner'
        if (pos && !reduce) flight = { from: { ...pos }, t0: now }
      }
      const r = rectOf(target)
      if (!r) return
      const s = Math.min(r.width / base.w, r.height / base.h)
      const want = { x: r.left + (r.width - base.w * s) / 2, y: r.top + (r.height - base.h * s) / 2, s }
      if (flight) {
        const k = Math.min((now - flight.t0) / FLIGHT_MS, 1)
        const e = ease(k)
        pos = {
          x: flight.from.x + (want.x - flight.from.x) * e,
          y: flight.from.y + (want.y - flight.from.y) * e - Math.sin(k * Math.PI) * 60,
          s: flight.from.s + (want.s - flight.from.s) * e,
        }
        if (k >= 1) flight = null
      } else pos = want
      if (target === 'corner' && !flight && aboveAll) {
        aboveAll = false
        setLanded(true)
      }
      el.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) scale(${pos.s})`
      el.style.zIndex = aboveAll ? '210' : '40'
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [base])

  const act = ACTS[active]
  const eyes: Eyes = loading || happy ? 'happy' : act.eyes
  const talking = landed && sceneReady && open && !hidden
  return (
    <>
      {/* the corner spot, with the bubble and the hide button */}
      {!loading && (
        <div
          aria-label="Byte, a robot guide to this page"
          // phones: big while he talks, small while you read (the robot follows this box's size)
          className={`pointer-events-none fixed bottom-2 right-1 z-40 transition-[width,height] duration-500 md:bottom-4 md:right-4 md:h-[300px] md:w-[270px] 2xl:h-[380px] 2xl:w-[340px] ${talking ? 'h-[225px] w-[200px]' : 'h-[135px] w-[120px]'}`}
        >
          <div data-robot-slot="corner" className="absolute inset-0" />
          {talking && (
            <div className="pointer-events-auto absolute bottom-[86%] right-2 w-[min(260px,calc(100vw-24px))] animate-[pop_0.35s_cubic-bezier(0.34,1.56,0.64,1)] md:bottom-[58%] md:right-[86%] md:w-[280px] 2xl:w-[300px]">
              <Bubble key={`${active}-${lines[active] ?? 0}`} id={active} onDone={onDone} onClose={() => robot.setOpen(false)} />
            </div>
          )}
          {landed && !hidden && (
            <button
              onClick={() => setHidden(true)}
              aria-label="Hide Byte"
              className="pointer-events-auto absolute bottom-1 right-1 z-10 grid h-6 w-6 place-items-center rounded-full bg-white/80 text-ink/50 shadow-sm ring-1 ring-ink/10 backdrop-blur transition hover:text-ink"
            >
              <X size={12} />
            </button>
          )}
        </div>
      )}
      {hidden && (
        <button
          onClick={() => setHidden(false)}
          aria-label="Bring Byte back"
          className="fixed bottom-4 right-4 z-40 grid h-12 w-12 place-items-center rounded-full bg-ink text-accent-light shadow-lg transition hover:bg-accent hover:text-white"
        >
          <Bot size={20} />
        </button>
      )}

      {/* the robot itself, moved onto the current spot */}
      <div
        ref={box}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 origin-top-left transition-opacity duration-500"
        style={{ width: base.w, height: base.h, opacity: sceneReady && !hidden ? 1 : 0 }}
      >
        <Suspense fallback={null}>
          <RobotScene pose={loading ? 'wave' : act.pose} eyes={eyes} poke={poke} paused={hidden} onReady={() => setSceneReady(true)} />
        </Suspense>
        {landed && !hidden && (
          <button
            onClick={() => robot.tap(active)}
            tabIndex={-1}
            aria-label="Tap Byte for the next fact"
            className="pointer-events-auto absolute left-1/2 top-[20%] h-[62%] w-[50%] -translate-x-1/2 cursor-pointer rounded-full"
          />
        )}
      </div>
    </>
  )
}
