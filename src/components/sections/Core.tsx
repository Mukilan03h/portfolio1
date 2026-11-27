import { useEffect, useRef, useState } from 'react'
import { motion, useScroll } from 'motion/react'
import { Check } from 'lucide-react'
import { education, experience, orbitSkills, pipeline, profile, projects, skillGroups, stats } from '../../lib/data'
import { BlurText, CountUp, GlowCard, Marquee, Reveal, SectionLabel } from '../bits'

/* ================= DARK: Experience + Skills + Education ================= */
export function DarkBlock() {
  const tl = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: tl, offset: ['start 75%', 'end 60%'] })
  return (
    <section data-theme="dark" className="rings relative overflow-hidden bg-ink text-white">
      {/* Experience */}
      <div id="experience" className="mx-auto grid max-w-7xl gap-12 px-5 py-24 md:grid-cols-[0.8fr_1.2fr] md:px-10 md:py-32">
        <div className="md:sticky md:top-28 md:self-start">
          <SectionLabel index="01">Experience</SectionLabel>
          <BlurText text="Experience" className="font-display text-5xl font-semibold md:text-6xl" />
          <Reveal className="mt-5 max-w-sm text-white/55">
            Building production AI at CubeAI: RAG, multi-agent orchestration, document intelligence and voice agents. Before that, edge computer vision at Dotsito.
          </Reveal>
          <div className="mt-10 grid grid-cols-2 gap-3">
            {stats.map((s) => (
              <div key={s.label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <CountUp to={s.value} decimals={s.decimals ?? 0} suffix={s.suffix} className="font-display text-3xl font-semibold text-brand" />
                <div className="mt-1 text-xs text-white/50">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
        <div ref={tl} className="relative pl-8">
          <div className="absolute bottom-0 left-0 top-0 w-px bg-white/10" />
          <motion.div style={{ scaleY: scrollYProgress }} className="absolute bottom-0 left-0 top-0 w-px origin-top bg-brand" />
          {experience.map((e) => (
            <Reveal key={e.company} className="relative mb-14 last:mb-0">
              <span className="absolute -left-[38px] top-1.5 grid h-5 w-5 place-items-center rounded-full border border-brand bg-ink">
                <span className={`h-2 w-2 rounded-full bg-brand ${e.current ? 'animate-pulse' : ''}`} />
              </span>
              <div className="text-sm text-white/45">{e.role}</div>
              <h3 className="mt-1 font-display text-2xl font-semibold md:text-3xl">{e.company}</h3>
              <div className="mt-1 text-sm text-white/45">
                {e.period} · {e.place}
              </div>
              <ul className="mt-5 space-y-2.5">
                {e.points.map((p) => (
                  <li key={p} className="flex gap-3 text-[15px] leading-relaxed text-white/70">
                    <span className="mt-2.5 h-1 w-3 shrink-0 bg-brand" />
                    {p}
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap gap-2">
                {e.tags.map((t) => (
                  <span key={t} className="rounded-full border border-white/15 px-3 py-1 text-xs text-white/70">{t}</span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Skills / Tools */}
      <div id="skills" className="mx-auto max-w-7xl border-t border-white/10 px-5 py-24 md:px-10 md:py-32">
        <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionLabel index="02">Tools</SectionLabel>
            <BlurText text="Skills & Tools" className="font-display text-5xl font-semibold md:text-6xl" />
            <Reveal className="mt-5 max-w-sm text-white/55">A full-stack AI toolkit, from GPU to UI. Everything here has been used in real projects.</Reveal>
          </div>
          <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((g, i) => (
              <Reveal key={g.title} delay={(i % 3) * 0.08}>
                <h3 className="font-display text-lg font-semibold">{g.title}</h3>
                <ul className="mt-3 space-y-1.5">
                  {g.items.map((s) => (
                    <li key={s} className="group flex items-center gap-2 text-sm text-white/55 transition hover:text-white">
                      <span className="h-px w-0 bg-brand transition-all duration-300 group-hover:w-4" />
                      {s}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* Education */}
      <div id="education" className="mx-auto max-w-7xl border-t border-white/10 px-5 py-20 md:px-10">
        <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionLabel index="03">Education</SectionLabel>
            <BlurText text="Education" className="font-display text-5xl font-semibold md:text-6xl" />
          </div>
          <div className="divide-y divide-white/10">
            {education.map((e, i) => (
              <Reveal key={e.degree} delay={i * 0.06} className="flex flex-col justify-between gap-2 py-5 first:pt-0 sm:flex-row sm:items-center">
                <div>
                  <h3 className={`font-display font-semibold ${i === 0 ? 'text-xl md:text-2xl' : 'text-lg'}`}>{e.degree}</h3>
                  <p className="text-sm text-white/50">{e.school}</p>
                </div>
                <div className="flex gap-4 text-sm sm:flex-col sm:items-end sm:gap-0">
                  <span className="font-semibold text-brand">{e.score}</span>
                  <span className="text-white/40">{e.period}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export function TechMarquee() {
  const half = Math.ceil(orbitSkills.length / 2)
  return (
    <div data-theme="light" className="space-y-2 overflow-hidden bg-paper py-10">
      <div className="-rotate-1 bg-ink py-3 text-white">
        <Marquee items={orbitSkills.slice(0, half)} duration={45} />
      </div>
      <div className="rotate-1 border-y border-ink/10 bg-brand py-3 text-white">
        <Marquee items={orbitSkills.slice(half)} reverse duration={50} />
      </div>
    </div>
  )
}

/* ================= LIGHT: Why choose me ================= */
const WHY = [
  'End-to-end ownership: data ingestion, retrieval, agents, APIs and UI',
  'Production RAG with grounded, cited answers and role-aware access',
  'Multi-agent orchestration with LangGraph: plan, retrieve, verify, act',
  'Private and local LLM serving on GPUs with vLLM, Ollama and NVIDIA NIM',
  'Human-in-the-loop by design: validation, review history and approvals',
]
export function WhyMe() {
  const [hover, setHover] = useState(false)
  const fan = projects.slice(0, 3)
  return (
    <section id="about" data-theme="light" className="relative overflow-hidden bg-paper py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 md:grid-cols-2 md:px-10">
        <div>
          <SectionLabel index="04">About</SectionLabel>
          <h2 className="flex items-center gap-3 font-display text-4xl font-semibold md:text-5xl">
            <span className="grid h-14 w-14 place-items-center rounded-full bg-ink text-xl text-white md:h-16 md:w-16">Why</span>
            <BlurText as="h3" text="You Choose Me" className="inline" />
          </h2>
          <Reveal className="mt-6 max-w-lg leading-relaxed text-ink/60">{profile.summary}</Reveal>
          <Reveal className="mt-4 text-sm font-medium text-rose">{profile.tagline}</Reveal>
          <ul className="mt-8 space-y-3.5">
            {WHY.map((w, i) => (
              <Reveal key={w} delay={i * 0.06}>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded bg-ink text-white">
                    <Check size={13} strokeWidth={3} />
                  </span>
                  <span className="text-[15px] text-ink/80">{w}</span>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>

        <Reveal>
          <div className="relative mx-auto h-[440px] w-full max-w-[460px]" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} data-hover>
            {fan.map((p, i) => {
              const base = (i - 1) * 9
              return (
                <motion.div
                  key={p.id}
                  className="absolute left-1/2 top-1/2 h-[360px] w-[230px] origin-bottom overflow-hidden rounded-[1.75rem] bg-ink p-5 text-white shadow-2xl"
                  style={{ x: '-50%', y: '-50%', zIndex: i }}
                  animate={{ rotate: hover ? base * 2.2 : base, x: hover ? `calc(-50% + ${(i - 1) * 130}px)` : `calc(-50% + ${(i - 1) * 40}px)` }}
                  transition={{ type: 'spring', stiffness: 160, damping: 18 }}
                >
                  <div className="absolute inset-0 opacity-70" style={{ background: `radial-gradient(circle at 30% 20%, ${p.accent}55, transparent 60%)` }} />
                  <div className="relative flex h-full flex-col">
                    <span className="font-mono text-xs text-white/50">{p.id}</span>
                    <span className="mt-auto font-display text-7xl font-bold text-white/10">{p.id}</span>
                    <h3 className="mt-2 font-display text-xl font-semibold leading-tight">{p.title}</h3>
                    <p className="mt-2 text-xs text-white/50">{p.kicker}</p>
                  </div>
                </motion.div>
              )
            })}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 4 }}
              className="absolute -bottom-2 right-0 z-10 flex items-center gap-3 rounded-xl border border-ink/10 bg-white px-4 py-3 shadow-xl"
            >
              <span className="grid h-9 w-9 place-items-center rounded-full bg-ink font-bold text-white">K</span>
              <div>
                <div className="text-sm font-semibold">Currently building</div>
                <div className="mt-1 flex gap-1.5">
                  {['RAG', 'Agents', 'Voice AI'].map((t) => (
                    <span key={t} className="rounded bg-ink/5 px-2 py-0.5 text-[10px] text-ink/70">{t}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ================= LIGHT: How I build (RAG + agents pipeline) ================= */
export function Pipeline() {
  const [active, setActive] = useState(0)
  const [auto, setAuto] = useState(true)
  useEffect(() => {
    if (!auto) return
    const id = setInterval(() => setActive((a) => (a + 1) % pipeline.length), 1600)
    return () => clearInterval(id)
  }, [auto])
  return (
    <section id="build" data-theme="light" className="relative bg-paper pb-24 md:pb-32">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="rounded-[2rem] border border-ink/10 bg-white p-6 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.25)] md:p-12">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <SectionLabel index="05">How I Build</SectionLabel>
              <BlurText text="From raw documents to grounded, agentic answers." className="max-w-3xl font-display text-3xl font-semibold leading-tight md:text-5xl" />
            </div>
            <p className="max-w-sm text-sm text-ink/55">The RAG + multi-agent architecture behind my enterprise search, document review and voice agents. Hover any stage.</p>
          </div>

          <div className="relative mt-12">
            <div className="absolute left-0 right-0 top-6 hidden h-px bg-ink/10 lg:block" />
            <motion.div className="absolute left-0 top-6 hidden h-px bg-brand lg:block" animate={{ width: `${(active / (pipeline.length - 1)) * 100}%` }} transition={{ duration: 0.6 }} />
            <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-8">
              {pipeline.map((p, i) => (
                <button
                  key={p.k}
                  onMouseEnter={() => (setAuto(false), setActive(i))}
                  onMouseLeave={() => setAuto(true)}
                  onClick={() => setActive(i)}
                  className="group relative text-left"
                >
                  <span className={`relative z-10 grid h-12 w-12 place-items-center rounded-full border font-mono text-xs transition duration-300 ${i <= active ? 'border-ink bg-ink text-white' : 'border-ink/15 bg-white text-ink/50'} ${i === active ? 'scale-110 !border-brand !bg-brand' : ''}`}>
                    0{i + 1}
                  </span>
                  <div className="mt-3 font-display text-lg font-semibold">{p.k}</div>
                  <div className={`mt-1 text-xs leading-relaxed transition ${i === active ? 'text-ink/75' : 'text-ink/40'}`}>{p.d}</div>
                </button>
              ))}
            </div>
          </div>
          <Reveal className="mt-10">
            <AgentTrace />
          </Reveal>
        </div>
      </div>
    </section>
  )
}

const TRACE = [
  ['user', 'What is the termination clause in the vendor contract?'],
  ['router', 'intent=document_qa → route: retriever_agent'],
  ['retriever', 'hybrid_search(k=24, filters={role:"legal"}) → 24 chunks'],
  ['reranker', 'cross-encoder → top 5 (0.91, 0.88, 0.84…)'],
  ['verifier', 'claims grounded in 3/3 sources ✓'],
  ['llm', 'vLLM · streaming answer with citations [1][3]'],
  ['answer', 'Either party may terminate with 30 days written notice (§12.2) [1].'],
]
function AgentTrace() {
  const [n, setN] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    let id: ReturnType<typeof setInterval> | undefined
    const io = new IntersectionObserver(([e]) => {
      clearInterval(id)
      if (e.isIntersecting) {
        setN(0)
        id = setInterval(() => setN((v) => (v >= TRACE.length + 3 ? 0 : v + 1)), 700)
      }
    })
    io.observe(ref.current!)
    return () => (io.disconnect(), clearInterval(id))
  }, [])
  return (
    <GlowCard className="overflow-hidden rounded-2xl bg-ink text-white">
      <div ref={ref}>
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" />
          <span className="ml-3 font-mono text-xs text-white/40">langgraph · enterprise-search-agent · illustrative trace</span>
        </div>
        <div className="min-h-[240px] space-y-1.5 p-5 font-mono text-[12px] md:text-sm">
          {TRACE.slice(0, n).map(([k, v], i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="flex gap-3">
              <span className={`w-20 shrink-0 ${k === 'answer' ? 'text-white' : k === 'user' ? 'text-rose' : 'text-brand'}`}>[{k}]</span>
              <span className="text-white/75">{v}</span>
            </motion.div>
          ))}
          {n < TRACE.length && <span className="caret" />}
        </div>
      </div>
    </GlowCard>
  )
}
