import { lazy, Suspense, useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react'
import { ArrowRight, Download, Mail, MapPin, Menu, X } from 'lucide-react'
import { Github, Linkedin } from '../bits/brand'
import { profile } from '../../lib/data'
import { Magnet, SplitText } from '../bits'

const RingScene = lazy(() => import('../three/RingScene'))

/* ---------- Loader ---------- */
export function Loader({ onDone }: { onDone: () => void }) {
  const [pct, setPct] = useState(0)
  useEffect(() => {
    const b = setInterval(() => setPct((v) => Math.min(v + 4 + Math.random() * 8, 100)), 45)
    const t = setTimeout(onDone, 1500)
    return () => (clearInterval(b), clearTimeout(t))
  }, [onDone])
  return (
    <motion.div
      className="fixed inset-0 z-[200] flex flex-col justify-between bg-ink p-6 text-white md:p-10"
      exit={{ y: '-100%' }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="flex justify-between font-mono text-xs text-white/50">
        <span>KARMUKILAN D K</span>
        <span>AI / ML DEVELOPER</span>
      </div>
      <div className="flex items-end justify-between">
        <span className="font-display text-[22vw] font-semibold leading-none md:text-[12rem]">
          {Math.floor(pct)}
          <span className="text-brand">%</span>
        </span>
        <span className="mb-4 hidden max-w-xs text-right text-sm text-white/50 md:block">Loading agents, embeddings and a few good ideas…</span>
      </div>
      <div className="h-px w-full bg-white/15">
        <div className="h-px bg-brand" style={{ width: `${pct}%` }} />
      </div>
    </motion.div>
  )
}

/* ---------- Nav ---------- */
const LINKS = [
  ['Experience', '#experience'],
  ['Skills', '#skills'],
  ['Projects', '#projects'],
  ['How I Build', '#build'],
  ['About', '#about'],
]
export function Nav() {
  const [open, setOpen] = useState(false)
  const [dark, setDark] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { scrollYProgress } = useScroll()

  useEffect(() => {
    // switch nav colours when it floats over a dark section
    const check = () => {
      setScrolled(scrollY > 40)
      const el = document.elementsFromPoint(innerWidth / 2, 40).find((e) => (e as HTMLElement).dataset?.theme)
      setDark((el as HTMLElement | undefined)?.dataset.theme === 'dark')
    }
    check()
    addEventListener('scroll', check, { passive: true })
    return () => removeEventListener('scroll', check)
  }, [])

  const fg = dark ? 'text-white' : 'text-ink'
  return (
    <>
      <motion.div style={{ scaleX: scrollYProgress }} className="fixed left-0 right-0 top-0 z-[70] h-[3px] origin-left bg-brand" />
      <motion.header
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${fg} ${scrolled ? (dark ? 'bg-ink/70' : 'bg-paper/70') + ' backdrop-blur-xl' : ''}`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
          <a href="#top" className="flex items-baseline font-display text-lg tracking-tight">
            <span className="text-2xl font-bold">K</span>
            <span className="font-medium">armukilan</span>
            <span className="ml-0.5 text-2xl font-bold text-brand">.</span>
          </a>
          <ul className="hidden items-center gap-8 md:flex">
            {LINKS.map(([l, h]) => (
              <li key={h}>
                <a href={h} className="group relative text-sm font-medium">
                  {l}
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-brand transition-all duration-300 group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <a href="#contact" className={`hidden rounded-full border px-6 py-2 text-sm font-medium transition md:inline-flex ${dark ? 'border-white/60 hover:bg-white hover:text-ink' : 'border-ink/70 hover:bg-ink hover:text-white'}`}>
              Contact
            </a>
            <button onClick={() => setOpen(true)} className="grid h-10 w-10 place-items-center rounded-full border border-current/30 md:hidden" aria-label="Open menu">
              <Menu size={18} />
            </button>
          </div>
        </nav>
      </motion.header>
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[80] flex flex-col bg-ink p-6 text-white"
            initial={{ clipPath: 'circle(0% at 92% 5%)' }}
            animate={{ clipPath: 'circle(150% at 92% 5%)' }}
            exit={{ clipPath: 'circle(0% at 92% 5%)' }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          >
            <button onClick={() => setOpen(false)} className="ml-auto grid h-10 w-10 place-items-center rounded-full border border-white/30" aria-label="Close menu">
              <X />
            </button>
            <ul className="mt-12 space-y-3">
              {[...LINKS, ['Contact', '#contact']].map(([l, h], i) => (
                <motion.li key={h} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.05 }}>
                  <a href={h} onClick={() => setOpen(false)} className="font-display text-5xl font-semibold">
                    {l}
                    <span className="text-brand">.</span>
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

/* ---------- Portrait: uses /profile.png when present, monogram otherwise ---------- */
function Portrait() {
  const [ok, setOk] = useState(true)
  return (
    <div className="absolute left-1/2 top-1/2 aspect-square w-[54%] -translate-x-1/2 -translate-y-[46%]">
      <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_35%_25%,#ff9a55,#f26b1d_45%,#8a3a12)] shadow-[0_30px_60px_-20px_rgba(138,58,18,0.7)]" />
      {ok ? (
        /* bottom half clipped to the circle, head allowed to rise above it */
        <div className="absolute inset-x-0 bottom-0 h-[140%] overflow-hidden rounded-b-full">
          <motion.img
            src="/profile.webp"
            alt="Karmukilan D K"
            onError={() => setOk(false)}
            initial={{ y: '18%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            transition={{ delay: 0.5, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="absolute -bottom-[3%] left-1/2 w-[128%] max-w-none -translate-x-1/2 drop-shadow-[0_20px_30px_rgba(0,0,0,0.35)]"
            draggable={false}
          />
        </div>
      ) : (
        <div className="absolute inset-0 grid place-items-center rounded-full bg-ink">
          <span className="font-display text-[5.5vw] font-bold leading-none text-white md:text-7xl">
            K<span className="text-brand">D</span>K
          </span>
        </div>
      )}
    </div>
  )
}

/* ---------- Hero ---------- */
export function Hero({ ready }: { ready: boolean }) {
  const { scrollY } = useScroll()
  const yArt = useTransform(scrollY, [0, 800], [0, -120])
  const yText = useTransform(scrollY, [0, 800], [0, 80])
  const [role, setRole] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setRole((r) => (r + 1) % profile.roles.length), 2400)
    return () => clearInterval(id)
  }, [])

  return (
    <section id="top" data-theme="light" className="relative min-h-[100svh] overflow-hidden bg-paper pt-28 md:pt-24">
      <div className="mx-auto grid min-h-[calc(100svh-6rem)] max-w-7xl items-center gap-10 px-5 md:grid-cols-[1.05fr_1fr] md:px-10">
        <motion.div style={{ y: yText }} className="order-2 md:order-1">
          {ready && (
            <>
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-6 inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white px-3.5 py-1.5 text-xs font-medium">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-brand" />
                </span>
                Open to AI/ML roles · <MapPin size={12} /> {profile.location}
              </motion.div>
              <h1 className="font-display font-semibold leading-[1.02] tracking-tight" style={{ perspective: 600 }}>
                <span className="block overflow-hidden text-4xl md:text-6xl">
                  <SplitText text="Hey, This is" delay={0.1} stagger={0.03} />
                </span>
                <span className="mt-1 block text-[13vw] leading-[0.95] sm:text-7xl lg:text-[5.6rem]">
                  <SplitText text="Karmukilan" delay={0.35} />{' '}
                  <SplitText text="D K" delay={0.7} charClassName="text-brand" />
                </span>
              </h1>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="mt-5 flex h-9 items-center text-xl md:text-2xl">
                <span className="mr-2 text-ink/60">an</span>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={role}
                    initial={{ y: 24, opacity: 0, filter: 'blur(6px)' }}
                    animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                    exit={{ y: -24, opacity: 0, filter: 'blur(6px)' }}
                    transition={{ duration: 0.45 }}
                    className="font-medium"
                  >
                    {profile.roles[role]}
                  </motion.span>
                </AnimatePresence>
              </motion.div>
              <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1 }} className="mt-5 max-w-lg text-base leading-relaxed text-ink/60 md:text-lg">
                I build RAG pipelines, multi-agent systems and document intelligence that ship to production, using Python, FastAPI, LangGraph and GPU-served LLMs.
              </motion.p>
              <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.25 }} className="mt-8 flex flex-wrap items-center gap-3">
                <Magnet>
                  <a href="#contact" className="group inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 font-medium text-white transition hover:bg-brand">
                    Let&apos;s Talk <ArrowRight size={18} className="transition group-hover:translate-x-1" />
                  </a>
                </Magnet>
                <Magnet>
                  <a href={profile.resume} download className="inline-flex items-center gap-2 rounded-full border border-ink/25 px-6 py-3.5 font-medium transition hover:border-ink hover:bg-white">
                    <Download size={17} /> Download CV
                  </a>
                </Magnet>
              </motion.div>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.45 }} className="mt-10 flex items-center gap-5 text-sm">
                {[
                  [Linkedin, profile.linkedin, 'linkedin.com/in/karmukilandk'],
                  [Github, profile.github, 'github.com/Mukilan03h'],
                  [Mail, `mailto:${profile.email}`, null],
                ].map(([Icon, href, label], i) => {
                  const I = Icon as typeof Mail
                  return (
                    <a key={i} href={href as string} target="_blank" rel="noreferrer" className="group flex items-center gap-2 text-rose transition hover:text-brand" aria-label={(label as string) ?? 'Email'}>
                      <span className="grid h-8 w-8 place-items-center rounded-full bg-rose/10 text-rose transition group-hover:bg-brand group-hover:text-white">
                        <I size={14} />
                      </span>
                      {label && i === 0 && <span className="hidden sm:inline">{label as string}</span>}
                    </a>
                  )
                })}
              </motion.div>
            </>
          )}
        </motion.div>

        <motion.div style={{ y: yArt }} className="relative order-1 mx-auto aspect-square w-full max-w-[560px] md:order-2">
          <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={ready ? { scale: 1, opacity: 1 } : {}} transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }} className="absolute inset-0">
            <Suspense fallback={<div className="absolute inset-[12%] rounded-full border-[42px] border-[#d9d9d6]" />}>{ready && <RingScene />}</Suspense>
            <Portrait />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={ready ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 1.3, duration: 0.8 }}
            className="absolute bottom-[22%] right-[2%] rounded-xl border-2 border-brand/60 bg-gradient-to-br from-brand to-brand-2 px-5 py-3 text-white shadow-[0_20px_40px_-10px_rgba(242,107,29,0.6)] backdrop-blur md:right-[4%]"
          >
            <motion.div animate={{ y: [0, -6, 0] }} transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}>
              <div className="font-display text-2xl font-bold leading-none md:text-3xl">5+</div>
              <div className="mt-1 text-xs text-white/85">AI systems shipped</div>
            </motion.div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={ready ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 1.5, duration: 0.8 }}
            className="absolute left-0 top-[20%] hidden rounded-xl border border-ink/10 bg-white/90 px-4 py-3 shadow-xl backdrop-blur sm:block"
          >
            <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }} className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-ink font-mono text-xs font-bold text-white">AI</span>
              <div>
                <div className="text-sm font-semibold">AI/ML Developer</div>
                <div className="text-xs text-ink/50">@ CubeAI Solutions</div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
