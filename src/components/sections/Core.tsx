import { Fragment, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, Check, Copy, Plus } from 'lucide-react'
import { experience, services } from '../../lib/data'
import { MARQUEE, STACK, TECH } from '../../lib/tech'
import { MaskText, Reveal } from '../bits'
import { TechLogo } from '../bits/TechLogo'

gsap.registerPlugin(ScrollTrigger)

export function Label({ children, dark }: { children: React.ReactNode; dark?: boolean }) {
  return <p className={`font-mono text-xs uppercase tracking-[0.18em] ${dark ? 'text-white/60' : 'text-ink/65'}`}>// {children}</p>
}

/* ---------- About ---------- */
const ABOUT =
  "Welcome to my portfolio! I'm Karmukilan, an AI/ML developer who builds AI that actually ships: retrieval-augmented generation, multi-agent systems with LangGraph, document intelligence and the FastAPI services that wire them into real enterprise software, from data ingestion to GPU-served models to the interface people use."

export function About() {
  const ref = useRef<HTMLParagraphElement>(null)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current!.querySelectorAll('span'),
        { color: '#c9ccd3' },
        { color: '#0d0d0d', stagger: 0.04, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top 80%', end: 'bottom 50%', scrub: true } },
      )
    })
    return () => ctx.revert()
  }, [])
  return (
    <section id="about" className="mx-auto grid max-w-[1280px] gap-8 px-5 py-24 md:grid-cols-[1fr_2fr] md:px-12 md:py-32">
      <div className="flex items-start gap-2">
        <span className="relative mt-1 flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
        </span>
        <Label>Available for work</Label>
      </div>
      <div>
        <p ref={ref} className="max-w-3xl text-2xl font-medium leading-snug tracking-tight md:text-[2rem] md:leading-[1.25]">
          {ABOUT.split(' ').map((w, i) => (
            <span key={i}>{w} </span>
          ))}
        </p>
        <Reveal className="mt-8 flex flex-wrap items-center gap-6">
          <a href="#projects" className="group inline-flex items-center gap-2 border-b border-ink pb-0.5 text-sm font-medium">
            See my latest work
            <span className="grid h-5 w-5 place-items-center rounded-full border border-ink transition group-hover:border-accent group-hover:bg-accent group-hover:text-white">
              <ArrowRight size={11} />
            </span>
          </a>
          <div className="flex items-center gap-3 text-ink/65">
            {['python', 'fastapi', 'langgraph', 'vllm', 'docker'].map((k) => (
              <TechLogo key={k} id={k} size={18} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------- Services with the tools behind each ---------- */
const SERVICE_TECH = [
  ['langchain', 'embeddings', 'opensearch', 'reranker'],
  ['langgraph', 'langchain', 'mcp', 'openai'],
  ['ocr', 'pymupdf', 'json', 'postgresql'],
  ['voice', 'langgraph', 'rest', 'fastapi'],
  ['vllm', 'ollama', 'nvidia', 'cuda'],
  ['fastapi', 'docker', 'raspberrypi', 'tpu'],
]
export function Services() {
  return (
    <section id="services" className="mx-auto max-w-[1280px] px-3 md:px-6">
      <div className="rounded-[28px] bg-mist px-5 py-16 md:px-12 md:py-24">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <Label>What I build</Label>
            <MaskText className="mt-3 max-w-xl text-4xl font-semibold leading-tight tracking-tight md:text-6xl" text="AI systems, end to end." />
          </div>
          <Reveal className="max-w-sm text-ink/60">From the first PDF ingested to the answer on screen, I design and build each layer.</Reveal>
        </div>
        <div className="mt-12 divide-y divide-ink/10 border-y border-ink/10">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.04}>
              <div className="group relative grid items-center gap-3 py-6 md:grid-cols-[64px_1fr_1.3fr_auto] md:gap-6 md:py-8">
                <span className="absolute inset-0 origin-bottom scale-y-0 rounded-2xl bg-white shadow-[0_10px_40px_-20px_rgba(47,107,255,0.5)] transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-y-100" />
                <span className="relative font-mono text-sm text-accent md:pl-4">0{i + 1}</span>
                <h3 className="relative text-2xl font-semibold tracking-tight md:text-[1.7rem]">{s.title}</h3>
                <p className="relative text-ink/60">{s.text}</p>
                <div className="relative flex gap-2 md:pr-4">
                  {SERVICE_TECH[i].map((k) => (
                    <span key={k} title={TECH[k].name} className="grid h-10 w-10 place-items-center rounded-xl border border-ink/10 bg-white text-ink/70 transition group-hover:border-transparent">
                      <TechLogo id={k} size={18} color />
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- Tech stack: real logos ---------- */
export function TechStack() {
  const row = [...MARQUEE, ...MARQUEE]
  return (
    <section id="stack" className="mx-auto max-w-[1280px] px-5 py-24 md:px-12 md:py-32">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <Label>Tech stack</Label>
          <MaskText className="mt-3 text-4xl font-semibold tracking-tight md:text-6xl" text="Tools I ship with" />
        </div>
        <Reveal className="max-w-sm text-ink/60">Everything here is on my resume and used in real work.</Reveal>
      </div>

      <div className="mt-10 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
        <div className="marquee gap-3 py-2" style={{ '--dur': '50s' } as React.CSSProperties}>
          {row.map((k, i) => (
            <span key={i} className="flex shrink-0 items-center gap-2.5 rounded-full border border-ink/10 bg-white px-4 py-2.5">
              <TechLogo id={k} size={18} color />
              <span className="text-sm font-medium">{TECH[k].name}</span>
            </span>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {STACK.map((g, gi) => (
          <Reveal key={g.title} delay={(gi % 4) * 0.05}>
            <div className="h-full rounded-2xl border border-ink/10 p-5 transition hover:border-accent/40 hover:shadow-[0_20px_50px_-30px_rgba(47,107,255,0.6)]">
              <h3 className="font-semibold">{g.title}</h3>
              <div className="mt-4 grid grid-cols-3 gap-2">
                {g.keys.map((k, ki) => (
                  <motion.div
                    key={k}
                    initial={{ opacity: 0, scale: 0.6, y: 12 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: true, margin: '-8% 0px' }}
                    transition={{ delay: 0.15 + ki * 0.06, type: 'spring', stiffness: 260, damping: 18 }}
                    className="group flex flex-col items-center gap-2 rounded-xl bg-mist px-1 py-3 text-center transition-colors hover:bg-white hover:shadow-md"
                  >
                    <span className="text-ink/60 transition group-hover:-translate-y-0.5 group-hover:scale-110">
                      <TechLogo id={k} size={24} color />
                    </span>
                    <span className="line-clamp-1 text-[11px] text-ink/65">{TECH[k].name}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

/* ---------- Code window: patterns from my work (simplified) ---------- */
const FILES: Record<string, string> = {
  'agent.py': `# LangGraph: route -> retrieve -> verify -> answer
from langgraph.graph import StateGraph, END

graph = StateGraph(AgentState)
graph.add_node("router", route_intent)
graph.add_node("retrieve", hybrid_retrieve)   # semantic + keyword
graph.add_node("verify", check_grounding)     # every claim needs a source
graph.add_node("answer", generate_with_citations)

graph.set_entry_point("router")
graph.add_conditional_edges("router", pick_path, {"docs": "retrieve", "human": END})
graph.add_edge("retrieve", "verify")
graph.add_conditional_edges("verify", grounded, {True: "answer", False: "retrieve"})
graph.add_edge("answer", END)

agent = graph.compile(checkpointer=memory)`,
  'rag.py': `# Hybrid retrieval with role-aware filters and reranking
def hybrid_retrieve(state: AgentState) -> AgentState:
    q = state["question"]
    filters = {"allowed_roles": state["user"].roles}
    dense = vector_index.search(embed(q), k=24, filters=filters)
    sparse = keyword_index.search(q, k=24, filters=filters)
    hits = reranker.rank(q, fuse(dense, sparse))[:5]
    return {**state, "evidence": hits}`,
  'api.py': `# FastAPI service in front of the agent, served on GPU via vLLM
from fastapi import FastAPI, Depends

app = FastAPI(title="enterprise-search")

@app.post("/ask")
async def ask(req: AskRequest, user=Depends(current_user)):
    result = await agent.ainvoke({"question": req.q, "user": user})
    return {"answer": result["answer"], "sources": result["evidence"]}`,
}
const KW = /\b(from|import|def|return|async|await|for|in|if|else|True|False|None|lambda|with|as)\b/
function highlight(line: string) {
  const out: React.ReactNode[] = []
  const re = /(#.*$)|("[^"]*"|'[^']*')|(@\w+(?:\.\w+)*)|\b(\d+)\b|\b([A-Za-z_]\w*)(?=\()|\b(from|import|def|return|async|await|for|in|if|else|True|False|None|with|as)\b/g
  let last = 0
  let m: RegExpExecArray | null
  while ((m = re.exec(line))) {
    if (m.index > last) out.push(line.slice(last, m.index))
    const [t] = m
    const cls = m[1] ? 'text-white/60 italic' : m[2] ? 'text-emerald-300' : m[3] ? 'text-amber-300' : m[4] ? 'text-orange-300' : m[5] ? 'text-sky-300' : KW.test(t) ? 'text-fuchsia-300' : ''
    out.push(
      <span key={m.index} className={cls}>
        {t}
      </span>,
    )
    last = m.index + t.length
  }
  if (last < line.length) out.push(line.slice(last))
  return out
}

export function CodeShowcase() {
  const [tab, setTab] = useState('agent.py')
  const [copied, setCopied] = useState(false)
  const lines = FILES[tab].split('\n')
  return (
    <section id="code" className="mx-auto max-w-[1280px] px-3 md:px-6">
      <div className="grid gap-10 rounded-[28px] bg-ink px-5 py-16 text-white md:px-12 md:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:items-center [&>*]:min-w-0">
        <div>
          <Label dark>How I build</Label>
          <MaskText className="mt-3 text-4xl font-semibold leading-tight tracking-tight md:text-5xl" text="Agents that check their *sources.*" accentClass="text-accent-light" />
          <Reveal className="mt-5 max-w-md text-white/60">
            The pattern behind my enterprise search and document agents: route the question, retrieve with access control, verify grounding, then answer with citations, all behind a FastAPI service.
          </Reveal>
          <Reveal className="mt-8 flex flex-wrap gap-2">
            {['langgraph', 'langchain', 'opensearch', 'fastapi', 'vllm'].map((k) => (
              <span key={k} className="flex items-center gap-2 rounded-full bg-white/[0.06] px-3 py-1.5 text-sm text-white/80">
                <TechLogo id={k} size={15} /> {TECH[k].name}
              </span>
            ))}
          </Reveal>
          <p className="mt-6 font-mono text-[11px] text-white/60">Simplified examples. Production code is private.</p>
        </div>
        <Reveal>
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0b1020] shadow-[0_40px_100px_-40px_rgba(47,107,255,0.6)]">
            <div className="flex items-center justify-between border-b border-white/10 pr-3">
              <div className="flex">
                {Object.keys(FILES).map((f) => (
                  <button key={f} onClick={() => setTab(f)} className={`relative flex items-center gap-2 px-4 py-3 font-mono text-xs transition ${tab === f ? 'text-white' : 'text-white/60 hover:text-white/70'}`}>
                    <TechLogo id="python" size={12} color />
                    {f}
                    {tab === f && <motion.span layoutId="code-tab" className="absolute inset-x-0 bottom-0 h-0.5 bg-accent" />}
                  </button>
                ))}
              </div>
              <button
                onClick={() => {
                  navigator.clipboard?.writeText(FILES[tab]).then(() => {
                    setCopied(true)
                    setTimeout(() => setCopied(false), 1400)
                  })
                }}
                className="grid h-8 w-8 place-items-center rounded-lg text-white/60 transition hover:bg-white/10 hover:text-white"
                aria-label="Copy code"
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
              </button>
            </div>
            <AnimatePresence mode="wait">
              <motion.pre key={tab} tabIndex={0} aria-label={`${tab} example`} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-x-auto p-5 font-mono text-[12.5px] leading-[1.75] text-white/85">
                {lines.map((l, i) => (
                  <Fragment key={i}>
                    <span data-n={i + 1} className="mr-5 inline-block w-5 select-none text-right text-white/25 before:content-[attr(data-n)]" />
                    {highlight(l)}
                    {'\n'}
                  </Fragment>
                ))}
              </motion.pre>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------- Experience ---------- */
const TAG_TECH: Record<string, string> = { LangGraph: 'langgraph', RAG: 'embeddings', FastAPI: 'fastapi', vLLM: 'vllm', PostgreSQL: 'postgresql', Docker: 'docker', 'Next.js': 'nextjs', 'Raspberry Pi': 'raspberrypi', Python: 'python', TPU: 'tpu', 'Computer Vision': 'cv', 'Edge AI': 'tpu' }
export function Experience() {
  const [open, setOpen] = useState(0)
  return (
    <section id="experience" className="mx-auto grid max-w-[1280px] gap-8 px-5 py-24 md:grid-cols-[1fr_2fr] md:px-12 md:py-32">
      <div>
        <Label>Experience</Label>
        <MaskText className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl" text="Where I've worked" />
      </div>
      <div className="border-t border-ink/10">
        {experience.map((e, i) => (
          <Reveal key={e.company} delay={i * 0.06} className="border-b border-ink/10">
            <button onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center justify-between gap-4 py-7 text-left">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">{e.company}</h3>
                  {e.current && <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-medium text-accent-2">Current</span>}
                </div>
                <p className="mt-1 text-ink/65">
                  {e.role} · {e.period} · {e.place}
                </p>
              </div>
              <motion.span animate={{ rotate: open === i ? 45 : 0 }} className={`grid h-11 w-11 shrink-0 place-items-center rounded-full transition ${open === i ? 'bg-accent text-white' : 'bg-mist'}`}>
                <Plus size={18} />
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {open === i && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }} className="overflow-hidden">
                  <ul className="space-y-2.5 pb-6">
                    {e.points.map((p) => (
                      <li key={p} className="flex gap-3 text-ink/70">
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2 pb-8">
                    {e.tags.map((t) => (
                      <span key={t} className="flex items-center gap-1.5 rounded-full border border-ink/10 px-3 py-1 text-xs">
                        {TAG_TECH[t] && <TechLogo id={TAG_TECH[t]} size={13} color />}
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
