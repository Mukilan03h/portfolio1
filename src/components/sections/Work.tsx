import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { ArrowUpRight, Check, Copy, Download, GraduationCap, Mail, Phone } from 'lucide-react'
import { education, profile, projects } from '../../lib/data'
import { Magnet, MaskText, Reveal } from '../bits'
import { Github, Linkedin } from '../bits/brand'
import { Label } from './Core'
import { TechLogo } from '../bits/TechLogo'

/* ================= Projects: architecture built from the real tools ================= */
function Flow({ flow, accent }: { flow: [string, string][]; accent: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [step, setStep] = useState(0)
  useEffect(() => {
    let id: ReturnType<typeof setInterval> | undefined
    const io = new IntersectionObserver(([e]) => {
      clearInterval(id)
      if (e.isIntersecting) id = setInterval(() => setStep((v) => (v + 1) % flow.length), 900)
    })
    io.observe(ref.current!)
    return () => (io.disconnect(), clearInterval(id))
  }, [flow.length])
  return (
    <div ref={ref} className="grid grid-cols-3 gap-x-2 gap-y-5">
      {flow.map(([k, label], i) => {
        const on = i === step
        const done = i < step
        return (
          <div key={i} className="relative flex flex-col items-center text-center">
            {i % 3 !== 2 && i < flow.length - 1 && (
              <span className="absolute left-[calc(50%+26px)] right-[calc(-50%+26px)] top-[22px] h-px bg-white/15">
                <span className="absolute inset-y-0 left-0 bg-accent-light transition-all duration-700" style={{ width: done || on ? '100%' : '0%' }} />
              </span>
            )}
            <span
              className="relative grid h-11 w-11 place-items-center rounded-xl border transition-all duration-500"
              style={{ borderColor: on ? accent : 'rgba(255,255,255,0.12)', background: on ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.04)', boxShadow: on ? `0 0 24px -2px ${accent}` : 'none', color: 'rgba(255,255,255,0.85)' }}
            >
              <TechLogo id={k} size={20} color={on} />
            </span>
            <span className={`mt-2 text-[11px] leading-tight transition ${on ? 'text-white' : 'text-white/60'}`}>{label}</span>
          </div>
        )
      })}
    </div>
  )
}

function ProjectCard({ p, i }: { p: (typeof projects)[number]; i: number }) {
  return (
    <Reveal delay={(i % 2) * 0.08}>
      <article className="group">
        <div className="relative overflow-hidden rounded-[24px] bg-ink p-6 md:p-7">
          <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full opacity-20 blur-3xl transition duration-700 group-hover:opacity-40" style={{ background: p.accent }} />
          <div className="relative flex items-center justify-between font-mono text-[11px] text-white/60">
            <span>
              {p.id} · {p.kicker}
            </span>
            <span className="rounded-full bg-white/10 px-2 py-0.5 text-white/70">architecture</span>
          </div>
          <div className="relative mt-7">
            <Flow flow={p.flow} accent={p.accent} />
          </div>
        </div>
        <div className="mt-5 flex items-start justify-between gap-4">
          <h3 className="text-xl font-semibold tracking-tight md:text-2xl">{p.title}</h3>
          <span className="mt-1 shrink-0 rounded-full bg-accent-soft px-2.5 py-1 text-xs font-medium text-accent-2">{p.metric}</span>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-ink/60">{p.blurb}</p>
      </article>
    </Reveal>
  )
}

export function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-[1280px] px-5 py-24 md:px-12 md:py-32">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <Label>Projects</Label>
          <MaskText className="mt-3 text-4xl font-semibold tracking-tight md:text-6xl" text="Selected work" />
        </div>
        <Reveal className="max-w-sm text-ink/60">Enterprise systems, so the code is private. Each card shows the real pipeline and the tools it runs on.</Reveal>
      </div>
      <div className="mt-12 grid gap-x-6 gap-y-14 md:grid-cols-2">
        {projects.map((p, i) => (
          <ProjectCard key={p.id} p={p} i={i} />
        ))}
      </div>
    </section>
  )
}

/* ================= Education ================= */
export function Education() {
  return (
    <section id="education" className="mx-auto grid max-w-[1280px] gap-8 px-5 pb-24 md:grid-cols-[1fr_2fr] md:px-12 md:pb-32">
      <div>
        <Label>Education</Label>
        <MaskText className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl" text="Where I studied" />
      </div>
      <div className="grid gap-3">
        {education.map((e, i) => (
          <Reveal key={e.degree} delay={i * 0.06}>
            <div className={`flex flex-col justify-between gap-3 rounded-2xl p-6 sm:flex-row sm:items-center ${i === 0 ? 'bg-ink text-white' : 'bg-mist'}`}>
              <div className="flex items-start gap-4">
                <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-full ${i === 0 ? 'bg-accent text-white' : 'bg-white'}`}>
                  <GraduationCap size={18} />
                </span>
                <div>
                  <h3 className="font-semibold md:text-lg">{e.degree}</h3>
                  <p className={`text-sm ${i === 0 ? 'text-white/55' : 'text-ink/65'}`}>{e.school}</p>
                </div>
              </div>
              <div className="flex gap-4 text-sm sm:flex-col sm:items-end sm:gap-0">
                <span className={`font-semibold ${i === 0 ? 'text-accent-light' : ''}`}>{e.score}</span>
                <span className={i === 0 ? 'text-white/60' : 'text-ink/65'}>{e.period}</span>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

/* ================= Contact + footer ================= */
export function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      location.href = `mailto:${profile.email}`
    }
  }
  const links = [
    { I: Linkedin, l: 'LinkedIn', v: 'in/karmukilandk', h: profile.linkedin },
    { I: Github, l: 'GitHub', v: 'Mukilan03h', h: profile.github },
    { I: Phone, l: 'Phone', v: profile.phone, h: profile.phoneHref },
    { I: Download, l: 'Resume', v: 'PDF, 2 pages', h: profile.resume },
  ]
  return (
    <section id="contact" className="mx-auto max-w-[1280px] px-3 pb-3 md:px-6 md:pb-6">
      <div className="dots overflow-hidden rounded-[28px] bg-ink text-white">
        <div className="px-6 pb-12 pt-20 md:px-12 md:pt-28">
          <Label dark>Contact</Label>
          <MaskText text="Let's build something *intelligent.*" accentClass="text-accent-light" className="mt-4 max-w-4xl text-5xl font-semibold leading-[1.02] tracking-tight md:text-8xl" />
          <Reveal delay={0.2} className="mt-6 max-w-lg text-white/60">
            Open to AI/ML, agentic AI and RAG roles. The fastest way to reach me is email.
          </Reveal>
          <Reveal delay={0.3} className="mt-10 flex flex-wrap items-center gap-3">
            <Magnet>
              <a href={`mailto:${profile.email}`} className="group inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3.5 text-sm font-medium text-white sm:px-6 sm:text-base transition hover:bg-white hover:text-ink">
                <Mail size={17} /> {profile.email}
                <ArrowUpRight size={17} className="transition group-hover:rotate-45" />
              </a>
            </Magnet>
            <button onClick={copy} aria-label="Copy email" className="grid h-12 w-12 place-items-center rounded-full border border-white/15 transition hover:border-white">
              {copied ? <Check size={17} className="text-accent-light" /> : <Copy size={17} />}
            </button>
          </Reveal>
          <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {links.map(({ I, l, v, h }, i) => (
              <Reveal key={l} delay={0.08 * i}>
                <a
                  href={h}
                  target={h.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  download={l === 'Resume' ? true : undefined}
                  className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition duration-300 hover:-translate-y-1 hover:border-accent-light/50 hover:bg-white/[0.06]"
                >
                  <span className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 transition group-hover:bg-accent">
                      <I size={17} />
                    </span>
                    <span>
                      <span className="block text-xs text-white/60">{l}</span>
                      <span className="block text-sm">{v}</span>
                    </span>
                  </span>
                  <ArrowUpRight size={16} className="text-white/60 transition group-hover:rotate-45 group-hover:text-white" />
                </a>
              </Reveal>
            ))}
          </div>
        </div>
        <Footer />
      </div>
    </section>
  )
}

/* footer: oversized name that drifts with the scroll */
function Footer() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const x = useTransform(scrollYProgress, [0, 1], ['18%', '0%'])
  const [year, setYear] = useState(2026)
  useEffect(() => setYear(new Date().getFullYear()), [])
  return (
    <footer ref={ref} className="border-t border-white/10">
      <div className="overflow-hidden px-6 pt-8 md:px-12">
        <motion.div style={{ x }} className="select-none whitespace-nowrap text-[17vw] font-semibold leading-[0.85] tracking-tighter text-white/[0.07] md:text-[12.5rem]" aria-hidden>
          Karmukilan D K
        </motion.div>
      </div>
      <div className="flex flex-col items-center justify-between gap-3 px-6 py-6 text-sm text-white/60 md:flex-row md:px-12">
        <span>© {year} Karmukilan D K · {profile.location}</span>
        <a href="#top" className="transition hover:text-white">
          Back to top ↑
        </a>
      </div>
    </footer>
  )
}
