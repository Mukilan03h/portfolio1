import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight, Bot, MessageCircle, Phone, Send, Upload, X } from 'lucide-react'
import { education, experience, profile, projects, skillGroups } from '../../lib/data'
import { BlurText, Magnet, Reveal, SectionLabel, TiltCard } from '../bits'
import { Github, Linkedin } from '../bits/brand'

gsap.registerPlugin(ScrollTrigger)

/* ================= DARK: Projects, horizontal pinned scroll ================= */
function ProjectCard({ p }: { p: (typeof projects)[number] }) {
  return (
    <TiltCard max={5} className="h-full">
      <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-white/10 bg-ink-2 p-7 md:p-9">
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full opacity-40 blur-3xl transition duration-700 group-hover:opacity-70" style={{ background: p.accent }} />
        <div className="relative flex items-center justify-between">
          <span className="font-mono text-xs uppercase tracking-widest text-brand">{p.kicker}</span>
          <span className="grid h-10 w-10 place-items-center rounded-full border border-white/15 transition duration-500 group-hover:rotate-45 group-hover:border-brand group-hover:bg-brand">
            <ArrowUpRight size={18} />
          </span>
        </div>
        <span className="outline-text relative mt-6 font-display text-8xl font-bold leading-none text-white/25 md:text-9xl">{p.id}</span>
        <h3 className="relative mt-auto font-display text-2xl font-semibold leading-tight md:text-3xl">{p.title}</h3>
        <p className="relative mt-3 text-sm leading-relaxed text-white/55">{p.blurb}</p>
        <div className="relative mt-5 flex flex-wrap gap-2">
          {p.stack.map((s) => (
            <span key={s} className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/65">{s}</span>
          ))}
        </div>
      </article>
    </TiltCard>
  )
}

export function Projects() {
  const wrap = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(min-width: 1024px)', () => {
      const dist = () => track.current!.scrollWidth - innerWidth + 80
      gsap.to(track.current, {
        x: () => -dist(),
        ease: 'none',
        scrollTrigger: { trigger: wrap.current, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 1, invalidateOnRefresh: true },
      })
    })
    return () => mm.revert()
  }, [])
  return (
    <section id="projects" data-theme="dark" className="relative bg-ink text-white">
      <div ref={wrap} className="overflow-hidden py-24 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:py-0">
        <div className="mx-auto mb-12 flex w-full max-w-7xl flex-col justify-between gap-4 px-5 md:flex-row md:items-end md:px-10">
          <div>
            <SectionLabel index="06">Projects</SectionLabel>
            <BlurText text="Selected Work" className="font-display text-5xl font-semibold md:text-7xl" />
          </div>
          <p className="max-w-sm text-sm text-white/50">Enterprise systems, so the code is private. Here's what each one does and how it's built. Scroll to explore →</p>
        </div>
        <div ref={track} className="flex flex-col gap-5 px-5 md:px-10 lg:w-max lg:flex-row lg:pl-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))]">
          {projects.map((p) => (
            <div key={p.id} className="lg:h-[62vh] lg:w-[460px]">
              <ProjectCard p={p} />
            </div>
          ))}
          <a href="#contact" className="group flex min-h-[200px] items-center justify-center rounded-[1.75rem] border border-dashed border-white/20 p-10 text-center transition hover:border-brand lg:h-[62vh] lg:w-[360px]">
            <span>
              <span className="block font-display text-3xl font-semibold">Have a project?</span>
              <span className="mt-3 inline-flex items-center gap-2 text-brand">
                Let&apos;s build it <ArrowUpRight size={18} className="transition group-hover:rotate-45" />
              </span>
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}

/* ================= DARK: Contact + footer ================= */
export function Contact() {
  const [f, setF] = useState({ name: '', email: '', phone: '', message: '' })
  const [sent, setSent] = useState(false)
  const submit = (e: FormEvent) => {
    e.preventDefault()
    const body = `${f.message}\n\n— ${f.name}\n${f.email}${f.phone ? '\n' + f.phone : ''}`
    location.href = `mailto:${profile.email}?subject=${encodeURIComponent('Portfolio enquiry from ' + f.name)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }
  const field = 'w-full border-b border-ink/20 bg-transparent py-2.5 text-sm outline-none transition placeholder:text-ink/40 focus:border-brand'
  return (
    <section id="contact" data-theme="dark" className="relative overflow-hidden bg-ink text-white">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 md:grid-cols-2 md:px-10 md:py-32">
        <div className="relative flex flex-col items-center text-center md:items-start md:text-left">
          <div className="spot absolute left-1/2 top-0 h-[420px] w-[420px] -translate-x-1/2 md:left-[30%]" />
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative grid h-36 w-36 place-items-center rounded-full bg-gradient-to-b from-[#2b2b2b] to-ink shadow-[0_0_80px_10px_rgba(255,255,255,0.08)] md:ml-[calc(30%-4.5rem)]"
          >
            <span className="font-display text-5xl font-bold">
              K<span className="text-brand">.</span>
            </span>
          </motion.div>
          <SectionLabel index="07">
            <span>Contact</span>
          </SectionLabel>
          <BlurText text="Got a project?" className="relative font-display text-5xl font-semibold md:text-7xl" />
          <Reveal className="relative mt-5 max-w-md text-white/55">
            Hiring for agentic AI, RAG or LLM platform work? Or have an idea that needs an AI engineer? Tell me about it.
          </Reveal>
          <Reveal className="relative mt-8 flex flex-wrap justify-center gap-3 md:justify-start">
            {[
              [Linkedin, profile.linkedin, 'LinkedIn'],
              [Github, profile.github, 'GitHub'],
              [Phone, profile.phoneHref, profile.phone],
            ].map(([Icon, href, label]) => {
              const I = Icon as typeof Phone
              return (
                <Magnet key={label as string}>
                  <a href={href as string} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm transition hover:border-brand hover:text-brand">
                    <I size={15} /> {label as string}
                  </a>
                </Magnet>
              )
            })}
          </Reveal>
        </div>

        <Reveal>
          <motion.form
            onSubmit={submit}
            className="relative mx-auto w-full max-w-md rounded-2xl border-b-4 border-brand bg-gradient-to-b from-white to-[#e9e9e6] p-8 text-ink shadow-[0_40px_80px_-20px_rgba(0,0,0,0.8)]"
          >
            <h3 className="text-center font-display text-2xl font-semibold text-brand">Let&apos;s Talk</h3>
            <div className="mt-6 space-y-5">
              <input required placeholder="Name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} className={field} />
              <input required type="email" placeholder="E-mail" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} className={field} />
              <input placeholder="Phone" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} className={field} />
              <textarea required rows={4} placeholder="Message" value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} className={field + ' resize-none'} />
            </div>
            <div className="mt-7 flex items-center justify-between gap-3">
              <a href={profile.resume} download className="inline-flex items-center gap-2 text-sm text-ink/70 transition hover:text-brand">
                <Upload size={15} className="rotate-180" /> My resume
              </a>
              <button className="group inline-flex items-center gap-2 rounded-md bg-ink px-5 py-2.5 text-sm font-medium text-white transition hover:bg-brand">
                {sent ? 'Opening mail…' : 'Send Message'} <Send size={14} className="transition group-hover:translate-x-0.5" />
              </button>
            </div>
          </motion.form>
        </Reveal>
      </div>

      <footer className="border-t border-white/10">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:grid-cols-2 md:grid-cols-4 md:px-10">
          <div>
            <a href="#top" className="flex items-baseline font-display text-lg">
              <span className="text-2xl font-bold">K</span>
              <span className="font-medium">armukilan</span>
              <span className="text-2xl font-bold text-brand">.</span>
            </a>
            <p className="mt-3 max-w-[16rem] text-sm text-white/45">AI/ML Developer building agentic AI, RAG and document intelligence systems.</p>
          </div>
          <div>
            <h4 className="text-sm font-semibold">Address</h4>
            <p className="mt-3 text-sm text-white/45">{profile.location}</p>
          </div>
          <div>
            <h4 className="text-sm font-semibold">Any Question</h4>
            <a href={`mailto:${profile.email}`} className="mt-3 block text-sm text-white/45 transition hover:text-brand">{profile.email}</a>
            <a href={profile.phoneHref} className="mt-1 block text-sm text-white/45 transition hover:text-brand">{profile.phone}</a>
          </div>
          <div>
            <h4 className="text-sm font-semibold">Follow</h4>
            <div className="mt-3 flex gap-2">
              {[
                [Linkedin, profile.linkedin, 'LinkedIn'],
                [Github, profile.github, 'GitHub'],
              ].map(([Icon, href, label]) => {
                const I = Icon as typeof Phone
                return (
                  <a key={label as string} href={href as string} target="_blank" rel="noreferrer" aria-label={label as string} className="grid h-9 w-9 place-items-center rounded-full bg-white/10 transition hover:bg-brand">
                    <I size={15} />
                  </a>
                )
              })}
            </div>
          </div>
        </div>
        <div className="select-none overflow-hidden text-center font-display text-[18vw] font-bold leading-[0.8] tracking-tighter text-white/[0.04]">KARMUKILAN</div>
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-2 border-t border-white/10 px-5 py-5 text-xs text-white/35 md:flex-row md:px-10">
          <span>© {new Date().getFullYear()} Karmukilan D K</span>
          <span>React · Three.js · R3F · GSAP · Motion · Lenis</span>
        </div>
      </footer>
    </section>
  )
}

/* ================= Chat buddy: client-side retrieval over the resume ================= */
type Doc = { src: string; text: string }
function buildCorpus(): Doc[] {
  const d: Doc[] = [
    { src: 'Profile', text: `${profile.name} is an ${profile.title} based in ${profile.location}. ${profile.summary}` },
    { src: 'Contact', text: `Email ${profile.email}, phone ${profile.phone}. LinkedIn: ${profile.linkedin}. GitHub: ${profile.github}. Open to AI/ML, agentic AI and RAG roles. Reach out to hire or collaborate.` },
  ]
  experience.forEach((e) => {
    d.push({ src: e.company, text: `${e.role} at ${e.company} (${e.period}, ${e.place}). Work experience job.` })
    e.points.forEach((p) => d.push({ src: e.company, text: p }))
  })
  projects.forEach((p) => d.push({ src: p.title, text: `${p.title}: ${p.blurb} Stack: ${p.stack.join(', ')}.` }))
  skillGroups.forEach((g) => d.push({ src: `Skills · ${g.title}`, text: `${g.title} skills: ${g.items.join(', ')}.` }))
  education.forEach((e) => d.push({ src: 'Education', text: `${e.degree} at ${e.school}, ${e.period}, ${e.score}. Education study college degree.` }))
  return d
}
const STOP = new Set('the a an is are what which who how does do did his he him of in on to for and or with about me tell you your has have can any at by from i'.split(' '))
const tok = (s: string) => s.toLowerCase().replace(/[^a-z0-9+#.\s]/g, ' ').split(/\s+/).filter((w) => w.length > 1 && !STOP.has(w))

function useRetriever() {
  return useMemo(() => {
    const docs = buildCorpus().map((d) => ({ ...d, toks: tok(d.text + ' ' + d.src) }))
    const df = new Map<string, number>()
    docs.forEach((d) => new Set(d.toks).forEach((t) => df.set(t, (df.get(t) ?? 0) + 1)))
    const N = docs.length
    const avg = docs.reduce((a, d) => a + d.toks.length, 0) / N
    return (q: string, k = 3) =>
      docs
        .map((d) => {
          let s = 0
          tok(q).forEach((t) => {
            const tf = d.toks.filter((x) => x === t || (t.length > 3 && x.startsWith(t.slice(0, -1)))).length
            if (!tf) return
            const n = df.get(t) ?? 0
            s += Math.log(1 + (N - n + 0.5) / (n + 0.5)) * ((tf * 2.2) / (tf + 1.2 * (0.25 + 0.75 * (d.toks.length / avg))))
          })
          return { d, s }
        })
        .filter((r) => r.s > 0)
        .sort((a, b) => b.s - a.s)
        .slice(0, k)
  }, [])
}

type Msg = { role: 'user' | 'ai'; text: string; sources?: string[] }
const SUGGEST = ['What does he do at CubeAI?', 'Experience with RAG?', 'LLM serving tools?', 'Edge AI work?', 'How to contact?']

export function ChatBuddy() {
  const [open, setOpen] = useState(false)
  const retrieve = useRetriever()
  const [msgs, setMsgs] = useState<Msg[]>([
    { role: 'ai', text: "Hi! I'm Karmukilan's portfolio assistant. I answer from his resume using retrieval, and every answer cites its sources. Ask me anything." },
  ])
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => {
    box.current?.scrollTo({ top: box.current.scrollHeight, behavior: 'smooth' })
  }, [msgs])

  const ask = (q: string) => {
    if (!q.trim() || busy) return
    setInput('')
    setBusy(true)
    const hits = retrieve(q)
    const answer = hits.length
      ? hits.map((h) => h.d.text).join(' ')
      : "I couldn't find that in the resume. Try RAG, agents, FastAPI, vLLM, projects, experience or education, or email him directly."
    setMsgs((m) => [...m, { role: 'user', text: q }, { role: 'ai', text: '', sources: [...new Set(hits.map((h) => h.d.src))] }])
    let i = 0
    const id = setInterval(() => {
      i += 3
      setMsgs((m) => {
        const c = [...m]
        c[c.length - 1] = { ...c[c.length - 1], text: answer.slice(0, i) }
        return c
      })
      if (i >= answer.length) {
        clearInterval(id)
        setBusy(false)
      }
    }, 14)
  }

  return (
    <>
      <motion.button
        onClick={() => setOpen((o) => !o)}
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2.4 }}
        className="fixed bottom-5 right-5 z-[90] flex items-center gap-2 rounded-full bg-ink py-2 pl-2 pr-5 text-sm font-medium text-white shadow-2xl ring-1 ring-white/10 transition hover:bg-brand"
      >
        <span className="relative grid h-9 w-9 place-items-center rounded-full bg-brand">
          {open ? <X size={16} /> : <MessageCircle size={16} />}
          {!open && <span className="absolute inset-0 animate-ping rounded-full bg-brand/40" />}
        </span>
        Chat buddy
      </motion.button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
            className="fixed bottom-20 right-4 z-[90] flex h-[min(560px,75vh)] w-[min(400px,calc(100vw-2rem))] origin-bottom-right flex-col overflow-hidden rounded-2xl border border-ink/10 bg-white text-ink shadow-[0_30px_80px_-20px_rgba(0,0,0,0.5)]"
          >
            <div className="flex items-center gap-3 bg-ink px-5 py-4 text-white">
              <span className="relative grid h-9 w-9 place-items-center rounded-full bg-brand">
                <Bot size={18} />
                <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-ink bg-emerald-400" />
              </span>
              <div>
                <div className="text-sm font-semibold">KDK · portfolio agent</div>
                <div className="font-mono text-[10px] text-white/45">retrieval: bm25 · k=3 · grounded</div>
              </div>
            </div>
            <div ref={box} data-lenis-prevent className="flex-1 space-y-3 overflow-y-auto bg-paper p-4">
              {msgs.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : ''}`}>
                  <div className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${m.role === 'user' ? 'bg-ink text-white' : 'bg-white text-ink/80 shadow-sm'}`}>
                    {m.text || <span className="caret" />}
                    {m.sources && m.sources.length > 0 && m.text && (
                      <div className="mt-2 flex flex-wrap gap-1">
                        {m.sources.map((s, k) => (
                          <span key={s} className="rounded bg-brand/10 px-1.5 py-0.5 font-mono text-[10px] text-brand">
                            [{k + 1}] {s}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {msgs.length === 1 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {SUGGEST.map((s) => (
                    <button key={s} onClick={() => ask(s)} className="rounded-full border border-ink/15 bg-white px-3 py-1 text-xs transition hover:border-brand hover:text-brand">
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <form onSubmit={(e) => (e.preventDefault(), ask(input))} className="flex gap-2 border-t border-ink/10 p-3">
              <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask about skills, projects…" className="flex-1 rounded-lg bg-paper px-3 py-2.5 text-sm outline-none focus:ring-1 focus:ring-brand" />
              <button disabled={busy} className="grid h-10 w-10 place-items-center rounded-lg bg-ink text-white transition hover:bg-brand disabled:opacity-40" aria-label="Send">
                <Send size={15} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
