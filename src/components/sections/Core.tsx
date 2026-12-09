import { useEffect, useRef } from 'react'
import { motion, useScroll } from 'motion/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight, GraduationCap } from 'lucide-react'
import { education, experience, focus } from '../../lib/data'
import { STACK, TECH } from '../../lib/tech'
import { MaskText, Reveal } from '../bits'
import { TechLogo } from '../bits/TechLogo'

gsap.registerPlugin(ScrollTrigger)

export function Label({ children, dark }: { children: React.ReactNode; dark?: boolean }) {
  return <p className={`font-mono text-xs uppercase tracking-[0.18em] ${dark ? 'text-white/60' : 'text-ink/65'}`}>// {children}</p>
}

/* ---------- About: who I am + what I do (the only place the themes are listed) ---------- */
const LEAD = "I'm Karmukilan, an AI/ML developer specialising in agentic systems, LLM engineering and enterprise AI."

export function About() {
  const ref = useRef<HTMLParagraphElement>(null)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current!.querySelectorAll('span'),
        { color: '#c9ccd3' },
        { color: '#0d0d0d', stagger: 0.05, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top 85%', end: 'bottom 60%', scrub: true } },
      )
    })
    return () => ctx.revert()
  }, [])
  return (
    <section id="about" className="mx-auto max-w-[1280px] min-[1600px]:max-w-[1520px] px-5 pt-16 md:px-12 md:pt-24">
      <div className="grid gap-8 md:grid-cols-[1.15fr_1fr] md:gap-16">
        <div>
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            <Label>About me</Label>
          </div>
          <MaskText as="h2" text="Engineering intelligence. Beyond the *chatbot.*" className="mt-5 text-5xl font-semibold leading-[1.02] tracking-tight md:text-[4.5rem] min-[1600px]:text-[5.5rem]" />
        </div>
        <div className="flex flex-col justify-end">
          <p ref={ref} className="text-xl font-medium leading-snug tracking-tight md:text-2xl">
            {LEAD.split(' ').map((w, i) => (
              <span key={i}>{w} </span>
            ))}
          </p>
          <Reveal delay={0.1} className="mt-5 text-[17px] leading-relaxed text-ink/65 md:text-lg">
            I care about AI that is capable, reliable and efficient, from the infrastructure up to the interface. That means giving the unglamorous parts as much attention as the model: evaluation, latency, fallbacks and the human review steps that make a system trustworthy.
          </Reveal>
          <Reveal delay={0.2} className="mt-8">
            <a href="#projects" className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-white transition hover:bg-accent">
              Explore my projects
              <ArrowUpRight size={16} className="transition group-hover:rotate-45" />
            </a>
          </Reveal>
        </div>
      </div>

      <div className="mt-12 grid gap-px overflow-hidden rounded-[24px] md:mt-16 border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-3">
        {focus.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: '-10% 0px' }}
            transition={{ delay: (i % 3) * 0.08, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="group relative bg-white p-7 md:p-8"
          >
            <span className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100" />
            <span className="font-mono text-xs text-accent">0{i + 1}</span>
            <h3 className="mt-3 text-xl font-semibold tracking-tight md:text-2xl">{f.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-ink/65">{f.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

/* ---------- Tech stack: one row per group, each tool once ---------- */
export function TechStack() {
  return (
    <section id="stack" className="mx-auto mt-16 max-w-[1280px] min-[1600px]:max-w-[1520px] px-3 md:mt-24 md:px-6">
      <div className="rounded-[28px] bg-mist px-5 py-12 md:px-12 md:py-16">
        <Label>Tech stack</Label>
        <MaskText className="mt-3 text-4xl font-semibold tracking-tight md:text-6xl" text="Tools I ship with" />
        <div className="mt-8 grid border-t border-ink/10 lg:grid-cols-2 lg:gap-x-12 [&>*]:border-b [&>*]:border-ink/10">
          {STACK.map((g, gi) => (
            <div key={g.title} className="grid gap-3 py-5 sm:grid-cols-[150px_1fr] sm:items-center">
              <Reveal delay={gi * 0.03} y={16}>
                <h3 className="font-semibold">{g.title}</h3>
              </Reveal>
              <div className="flex flex-wrap gap-2.5">
                {g.keys.map((k, ki) => (
                  <motion.span
                    key={k}
                    initial={{ opacity: 0, scale: 0.7, y: 10 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: false, margin: '-8% 0px' }}
                    transition={{ delay: 0.1 + ki * 0.06, type: 'spring', stiffness: 280, damping: 20 }}
                    whileHover={{ y: -3 }}
                    className="flex items-center gap-2.5 rounded-full bg-white py-1.5 pl-1.5 pr-4 shadow-[0_1px_2px_rgba(0,0,0,0.05)] ring-1 ring-ink/5 transition-shadow hover:shadow-md"
                  >
                    <TechLogo id={k} size={18} />
                    <span className="text-sm font-medium">{TECH[k].name}</span>
                  </motion.span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- Experience: open timeline, education as the last entry ---------- */
export function Experience() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] })
  return (
    <section id="experience" className="mx-auto max-w-[1280px] min-[1600px]:max-w-[1520px] px-5 pt-16 md:px-12 md:pt-24">
      <Label>Experience</Label>
      <MaskText className="mt-3 text-4xl font-semibold tracking-tight md:text-6xl" text="Where I've worked" />
      <div ref={ref} className="relative mt-10">
        <div className="absolute bottom-0 left-[7px] top-2 w-px bg-ink/10 md:left-[203px]" />
        <motion.div style={{ scaleY: scrollYProgress }} className="absolute bottom-0 left-[7px] top-2 w-px origin-top bg-accent md:left-[203px]" />
        {experience.map((e) => (
          <div key={e.company} className="relative grid gap-3 pb-10 pl-8 md:grid-cols-[180px_1fr] md:gap-12 md:pl-0">
            <span className="absolute left-0 top-1.5 grid h-[15px] w-[15px] place-items-center rounded-full border border-accent bg-white md:left-[196px]">
              <span className={`h-[7px] w-[7px] rounded-full bg-accent ${e.current ? 'animate-pulse' : ''}`} />
            </span>
            <Reveal y={16} className="font-mono text-sm text-ink/65 md:pt-0.5 md:text-right">
              {e.period}
            </Reveal>
            <Reveal delay={0.08} className="md:pl-8">
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">{e.company}</h3>
                {e.current && <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-medium text-accent-2">Current</span>}
              </div>
              <p className="mt-1 text-ink/65">
                {e.role} · {e.place}
              </p>
              <ul className="mt-5 max-w-3xl space-y-2.5">
                {e.points.map((p) => (
                  <li key={p} className="flex gap-3 text-ink/75">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {p}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        ))}
        <div className="relative grid gap-3 pl-8 md:grid-cols-[180px_1fr] md:gap-12 md:pl-0">
          <span className="absolute left-0 top-1.5 grid h-[15px] w-[15px] place-items-center rounded-full border border-ink/30 bg-white md:left-[196px]">
            <GraduationCap size={9} className="text-ink/60" />
          </span>
          <Reveal y={16} className="font-mono text-sm text-ink/65 md:pt-0.5 md:text-right">
            {education.period}
          </Reveal>
          <Reveal delay={0.08} className="md:pl-8">
            <h3 className="text-xl font-semibold tracking-tight md:text-2xl">{education.degree}</h3>
            <p className="mt-1 text-ink/65">
              {education.school} · <span className="font-medium text-ink">{education.score}</span>
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
