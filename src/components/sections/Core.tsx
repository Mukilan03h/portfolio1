import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, ArrowUpRight, Plus } from 'lucide-react'
import {
  siDocker, siFastapi, siGit, siHuggingface, siLangchain, siLinux, siN8n, siNextdotjs, siNvidia, siOllama,
  siPandas, siPostgresql, siPython, siPytorch, siReact, siScikitlearn, type SimpleIcon,
} from 'simple-icons'
import { experience, services, skillGroups } from '../../lib/data'
import { Reveal } from '../bits'

gsap.registerPlugin(ScrollTrigger)

export function Label({ children }: { children: React.ReactNode }) {
  return <p className="text-sm text-ink/60">({children})</p>
}

/* ---------- About: paragraph darkens word by word as you scroll ---------- */
const ABOUT =
  "Welcome to my portfolio! I'm Karmukilan, an AI/ML developer who builds AI that actually ships: retrieval-augmented generation, multi-agent systems with LangGraph, document intelligence and the FastAPI services that wire them into real enterprise software, from data ingestion to GPU-served models to the interface people use."

export function About() {
  const ref = useRef<HTMLParagraphElement>(null)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current!.querySelectorAll('span'),
        { color: '#c9c9c9' },
        { color: '#0d0d0d', stagger: 0.04, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top 80%', end: 'bottom 50%', scrub: true } },
      )
    })
    return () => ctx.revert()
  }, [])
  return (
    <section id="about" className="mx-auto grid max-w-[1280px] gap-8 px-5 py-24 md:grid-cols-[1fr_2fr] md:px-12 md:py-36">
      <div className="flex items-start gap-2">
        <span className="relative mt-1.5 flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime-2 opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-lime-2" />
        </span>
        <Label>Available for Work</Label>
      </div>
      <div>
        <p ref={ref} className="max-w-3xl text-2xl font-medium leading-snug tracking-tight md:text-[2rem] md:leading-[1.25]">
          {ABOUT.split(' ').map((w, i) => (
            <span key={i}>{w} </span>
          ))}
        </p>
        <Reveal className="mt-8">
          <a href="#projects" className="group inline-flex items-center gap-2 border-b border-ink pb-0.5 text-sm font-medium">
            See my latest work
            <span className="grid h-5 w-5 place-items-center rounded-full border border-ink transition group-hover:bg-lime">
              <ArrowRight size={11} />
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------- Services ---------- */
export function Services() {
  return (
    <section id="services" className="mx-auto max-w-[1280px] px-3 md:px-6">
      <div className="rounded-[28px] bg-mist px-5 py-16 md:px-12 md:py-24">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <Label>What I do</Label>
            <Reveal>
              <h2 className="mt-3 max-w-xl text-4xl font-semibold leading-tight tracking-tight md:text-6xl">AI systems, end to end.</h2>
            </Reveal>
          </div>
          <Reveal className="max-w-sm text-ink/60">From the first PDF ingested to the answer on screen, I design and build each layer.</Reveal>
        </div>
        <div className="mt-12 divide-y divide-ink/10 border-y border-ink/10">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.04}>
              <div className="group relative grid items-center gap-2 overflow-hidden py-6 md:grid-cols-[80px_1.1fr_1.4fr_48px] md:gap-6 md:py-8">
                <span className="absolute inset-0 -z-0 origin-bottom scale-y-0 rounded-2xl bg-lime transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-y-100" />
                <span className="relative font-mono text-sm text-ink/40 md:pl-4">0{i + 1}</span>
                <h3 className="relative text-2xl font-semibold tracking-tight md:text-3xl">{s.title}</h3>
                <p className="relative text-ink/60 transition group-hover:text-ink/80">{s.text}</p>
                <span className="relative hidden h-11 w-11 place-items-center rounded-full border border-ink/15 transition group-hover:rotate-45 group-hover:border-ink group-hover:bg-ink group-hover:text-lime md:grid">
                  <ArrowUpRight size={18} />
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- Logo marquee ---------- */
const LOGOS: SimpleIcon[] = [siPython, siFastapi, siLangchain, siPytorch, siHuggingface, siNvidia, siOllama, siPostgresql, siDocker, siLinux, siN8n, siReact, siNextdotjs, siScikitlearn, siPandas, siGit]
export function LogoMarquee() {
  const row = [...LOGOS, ...LOGOS]
  return (
    <div className="mx-auto max-w-[1280px] overflow-hidden px-5 py-16 [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)] md:px-12">
      <div className="marquee items-center gap-12" style={{ '--dur': '45s' } as React.CSSProperties}>
        {row.map((ic, i) => (
          <span key={i} className="flex shrink-0 items-center gap-2.5 text-ink/45 transition hover:text-ink">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
              <path d={ic.path} />
            </svg>
            <span className="text-lg font-medium">{ic.title}</span>
          </span>
        ))}
      </div>
    </div>
  )
}

/* ---------- Experience: expandable rows ---------- */
export function Experience() {
  const [open, setOpen] = useState(0)
  return (
    <section id="experience" className="mx-auto grid max-w-[1280px] gap-8 px-5 py-24 md:grid-cols-[1fr_2fr] md:px-12 md:py-32">
      <div>
        <Label>Experience</Label>
        <Reveal>
          <h2 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">Where I&apos;ve worked</h2>
        </Reveal>
      </div>
      <div className="border-t border-ink/10">
        {experience.map((e, i) => (
          <Reveal key={e.company} delay={i * 0.06} className="border-b border-ink/10">
            <button onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center justify-between gap-4 py-7 text-left">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">{e.company}</h3>
                  {e.current && <span className="rounded-full bg-lime px-2.5 py-0.5 text-xs font-medium">Current</span>}
                </div>
                <p className="mt-1 text-ink/55">
                  {e.role} · {e.period} · {e.place}
                </p>
              </div>
              <motion.span animate={{ rotate: open === i ? 45 : 0 }} className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-mist">
                <Plus size={18} />
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {open === i && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }} className="overflow-hidden">
                  <ul className="space-y-2.5 pb-6">
                    {e.points.map((p) => (
                      <li key={p} className="flex gap-3 text-ink/70">
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-lime-2" />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2 pb-8">
                    {e.tags.map((t) => (
                      <span key={t} className="rounded-full bg-mist px-3 py-1 text-xs">{t}</span>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </Reveal>
        ))}

        <div className="mt-14">
          <Label>Toolkit</Label>
          <div className="mt-5 grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {skillGroups.map((g) => (
              <Reveal key={g.title}>
                <h4 className="font-semibold">{g.title}</h4>
                <p className="mt-1 text-sm leading-relaxed text-ink/55">{g.items.join(' · ')}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
