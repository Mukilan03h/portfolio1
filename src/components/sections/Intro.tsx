import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useMotionValueEvent, useScroll, useSpring, useTransform } from 'motion/react'
import { ArrowUpRight, Mail, Menu, X } from 'lucide-react'
import { TechLogo } from '../bits/TechLogo'
import { Github, Linkedin } from '../bits/brand'
import { TECH } from '../../lib/tech'
import { profile } from '../../lib/data'
import { CountUp, SplitText } from '../bits'

/* ---------- Nav: centered pill group, blue active state ---------- */
const LINKS = [
  ['Home', '#top'],
  ['About', '#about'],
  ['Stack', '#stack'],
  ['Work', '#experience'],
  ['Projects', '#projects'],
  ['Contact', '#contact'],
]
export function Nav() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#top')
  const [hidden, setHidden] = useState(false)
  const { scrollY } = useScroll()
  useMotionValueEvent(scrollY, 'change', (y) => setHidden(y > 160 && y > (scrollY.getPrevious() ?? 0)))
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive('#' + e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    LINKS.forEach(([, h]) => {
      const el = document.querySelector(h)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])
  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: hidden ? -90 : 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl"
      >
        <nav className="mx-auto flex max-w-[1280px] items-center justify-between px-4 py-4 md:px-6">
          <a href="#top" aria-label="Home" className="grid h-10 w-10 place-items-center rounded-full bg-ink font-semibold text-accent-light">
            K
          </a>
          <ul className="hidden items-center gap-1 rounded-full bg-mist p-1 md:flex">
            {LINKS.map(([l, h]) => (
              <li key={h}>
                <a href={h} className={`relative block rounded-full px-4 py-1.5 text-sm transition ${active === h ? 'text-white' : 'text-ink/60 hover:text-ink'}`}>
                  {active === h && <motion.span layoutId="nav-pill" className="absolute inset-0 -z-0 rounded-full bg-accent" transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }} />}
                  <span className="relative">{l}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <a href={`mailto:${profile.email}`} className="hidden items-center gap-1.5 rounded-full border border-ink/15 px-4 py-2 text-sm transition hover:border-ink md:inline-flex">
              <Mail size={15} /> Let&apos;s talk
            </a>
            <button onClick={() => setOpen(true)} className="grid h-10 w-10 place-items-center rounded-full bg-mist md:hidden" aria-label="Open menu">
              <Menu size={18} />
            </button>
          </div>
        </nav>
      </motion.header>
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[80] flex flex-col bg-ink p-6 text-white"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button onClick={() => setOpen(false)} className="ml-auto grid h-10 w-10 place-items-center rounded-full bg-white/10" aria-label="Close menu">
              <X />
            </button>
            <ul className="mt-12 space-y-4">
              {LINKS.map(([l, h], i) => (
                <motion.li key={h} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 * i }}>
                  <a href={h} onClick={() => setOpen(false)} className="text-5xl font-semibold">
                    {l}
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

/* ---------- "EXP in" tool card ---------- */
const EXP = ['python', 'fastapi', 'langgraph', 'langchain', 'vllm', 'nvidia', 'huggingface', 'docker', 'postgresql']
function ExpCard() {
  const [on, setOn] = useState(2)
  useEffect(() => {
    const id = setInterval(() => setOn((v) => (v + 1) % EXP.length), 1800)
    return () => clearInterval(id)
  }, [])
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-md">
      <div className="text-center text-xs text-white/70">EXP in :</div>
      <div className="mt-3 grid grid-cols-3 gap-2.5">
        {EXP.map((k, i) => (
          <motion.span
            key={k}
            title={TECH[k].name}
            animate={{ scale: on === i ? 1.12 : 1, boxShadow: on === i ? '0 0 0 2px #7ea6ff, 0 8px 24px -6px rgba(126,166,255,0.8)' : '0 0 0 0px rgba(0,0,0,0)' }}
            transition={{ duration: 0.35 }}
            className="rounded-[28%]"
          >
            <TechLogo id={k} size={20} />
          </motion.span>
        ))}
      </div>
    </div>
  )
}

function Role() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % profile.roles.length), 2600)
    return () => clearInterval(id)
  }, [])
  return (
    <AnimatePresence mode="wait">
      <motion.span key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3 }} className="caret inline-block text-white">
        {profile.roles[i].toLowerCase()}
      </motion.span>
    </AnimatePresence>
  )
}

/* ---------- Hero: dark rounded panel ---------- */
const STATS = [
  { v: 2, s: '+', l: 'Years of experience' },
  { v: 5, s: '+', l: 'AI systems shipped' },
  { v: 8.6, s: '', l: 'CGPA, B.Tech AI & DS', d: 1 },
]

export function Hero() {
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const px = useSpring(useTransform(mx, [-1, 1], [-14, 14]), { stiffness: 80, damping: 20 })
  const py = useSpring(useTransform(my, [-1, 1], [-8, 8]), { stiffness: 80, damping: 20 })
  const gx = useTransform(mx, [-1, 1], ['35%', '65%'])
  const gy = useTransform(my, [-1, 1], ['25%', '45%'])
  const glow = useTransform([gx, gy], ([x, y]) => `radial-gradient(520px circle at ${x} ${y}, rgba(47,107,255,0.22), transparent 60%)`)
  const { scrollY } = useScroll()
  const scale = useTransform(scrollY, [0, 600], [1, 0.97])
  const photoY = useTransform(scrollY, [0, 700], [0, 90])
  const photoAll = useTransform(() => py.get() + photoY.get())
  const textY = useTransform(scrollY, [0, 700], [0, -70])
  const textO = useTransform(scrollY, [0, 450], [1, 0])

  return (
    <section id="top" className="mx-auto max-w-[1280px] px-3 md:px-6">
      <motion.div
        style={{ scale }}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect()
          mx.set(((e.clientX - r.left) / r.width) * 2 - 1)
          my.set(((e.clientY - r.top) / r.height) * 2 - 1)
        }}
        className="dots relative isolate flex min-h-[760px] flex-col overflow-hidden rounded-[28px] bg-ink text-white md:h-[min(780px,calc(100svh-96px))] md:min-h-[620px]"
      >
        <motion.div className="pointer-events-none absolute inset-0 -z-10" style={{ background: glow }} />

        {/* portrait */}
        <motion.div style={{ x: px, y: photoAll }} className="pointer-events-none absolute bottom-0 left-1/2 -z-10 h-[60%] w-auto -translate-x-1/2 md:left-[63%] md:h-[92%] lg:left-[64%]">
          <div className="absolute left-1/2 top-[8%] h-[70%] w-[90%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,0.13),transparent)] blur-2xl" />
          <motion.img
            src="/profile.webp"
            alt="Karmukilan D K"
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative h-full w-auto max-w-none object-contain brightness-[0.92] contrast-[1.05]"
            draggable={false}
          />
        </motion.div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[38%] bg-gradient-to-t from-ink via-ink/70 to-transparent" />

        {/* top-right tools */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }} className="absolute right-5 top-5 hidden md:block lg:right-8 lg:top-8">
          <ExpCard />
        </motion.div>

        {/* copy */}
        <motion.div style={{ y: textY, opacity: textO }} className="relative px-6 pt-14 md:px-12 md:pt-0 md:my-auto">
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="text-lg text-accent-light">
            Hey <span className="inline-block origin-[70%_70%] animate-[wave_2.4s_ease-in-out_1s_infinite]">👋</span> I&apos;m Karmukilan
          </motion.p>
          <h1 className="mt-3 text-[clamp(2.9rem,7vw,6rem)] font-semibold leading-[0.98] tracking-tight" style={{ perspective: 600 }}>
            <span className="block">
              <SplitText text="AI/ML" delay={0.45} />
            </span>
            <span className="block">
              <SplitText text="Developer" delay={0.6} />
            </span>
          </h1>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }} className="mt-5 font-mono text-sm text-white/60 md:text-base">
            <span className="text-accent-light">$</span> whoami <span className="text-white/30">→</span> <Role />
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }} className="mt-8 flex items-center gap-4">
            <a href="#contact" className="group inline-flex items-center gap-1.5 rounded-full bg-accent px-6 py-2.5 text-sm font-medium text-white transition hover:bg-white">
              Hire Me <ArrowUpRight size={16} className="transition group-hover:rotate-45" />
            </a>
            <a href={profile.resume} download className="text-sm text-white/60 underline-offset-4 transition hover:text-white hover:underline">
              Download CV
            </a>
          </motion.div>
        </motion.div>

        {/* bottom row */}
        <div className="relative mt-auto grid gap-8 px-6 pb-8 md:grid-cols-[1fr_auto] md:items-end md:px-12 md:pb-10">
          <div className="hidden items-center gap-2 md:flex">
            {[
              [Linkedin, profile.linkedin, 'LinkedIn'],
              [Github, profile.github, 'GitHub'],
              [Mail, `mailto:${profile.email}`, 'Email'],
            ].map(([Icon, href, label], i) => {
              const Ico = Icon as typeof Mail
              return (
                <motion.a
                  key={label as string}
                  href={href as string}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label as string}
                  initial={{ opacity: 0, y: 16, scale: 0.6 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: 1.15 + i * 0.08, type: 'spring', stiffness: 300, damping: 18 }}
                  whileHover={{ y: -4, scale: 1.08 }}
                  className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-accent-light hover:bg-accent hover:text-white"
                >
                  <Ico size={17} />
                </motion.a>
              )
            })}
          </div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.25 }} className="grid grid-cols-3 gap-4 md:gap-10">
            {STATS.map((s) => (
              <div key={s.l} className="border-b border-white/20 pb-2 md:w-36">
                <CountUp to={s.v} decimals={s.d ?? 0} suffix={s.s} className="text-3xl font-medium md:text-4xl" />
                <div className="mt-1 text-xs text-white/55">{s.l}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
