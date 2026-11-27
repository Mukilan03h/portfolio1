import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Bot, Check, Copy, Cpu, GraduationCap, MessageCircle, Send, X } from 'lucide-react'
import { education, profile, projects } from '../../lib/data'
import { REFUSAL, SYSTEM, TOOLS, localRoute, offTopic, runTool, smallTalk, type Answer, type ToolCall } from '../../lib/assistant'
import { Reveal } from '../bits'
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
          <Reveal>
            <h2 className="mt-3 text-4xl font-semibold tracking-tight md:text-6xl">Selected work</h2>
          </Reveal>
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

/* ================= GitHub: live public stats ================= */
const LANG_COLORS: Record<string, string> = { TypeScript: '#3178c6', Python: '#3572A5', JavaScript: '#f1e05a', Kotlin: '#A97BFF', Rust: '#dea584', Go: '#00ADD8', HTML: '#e34c26', CSS: '#563d7c', Java: '#b07219', Dart: '#00B4AB', Shell: '#89e051' }
type GH = { repos: number; followers: number; langs: [string, number][]; active30: number }
function useGitHub(user: string) {
  const [data, setData] = useState<GH | null>(null)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    const key = 'gh:' + user
    try {
      const c = sessionStorage.getItem(key)
      if (c) return setData(JSON.parse(c))
    } catch {
      /* no storage */
    }
    Promise.all([
      fetch(`https://api.github.com/users/${user}`).then((r) => (r.ok ? r.json() : Promise.reject(r.status))),
      fetch(`https://api.github.com/users/${user}/repos?per_page=100&sort=pushed`).then((r) => (r.ok ? r.json() : Promise.reject(r.status))),
    ])
      .then(([u, repos]: [{ public_repos: number; followers: number }, { language: string | null; pushed_at: string; fork: boolean }[]]) => {
        const counts = new Map<string, number>()
        repos.filter((r) => !r.fork && r.language).forEach((r) => counts.set(r.language!, (counts.get(r.language!) ?? 0) + 1))
        const month = Date.now() - 30 * 864e5
        const d: GH = {
          repos: u.public_repos,
          followers: u.followers,
          langs: [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6),
          active30: repos.filter((r) => Date.parse(r.pushed_at) > month).length,
        }
        setData(d)
        try {
          sessionStorage.setItem(key, JSON.stringify(d))
        } catch {
          /* ignore */
        }
      })
      .catch(() => setFailed(true))
  }, [user])
  return { data, failed }
}

export function GitHubSection() {
  const user = profile.github.split('/').pop()!
  const { data, failed } = useGitHub(user)
  const total = data?.langs.reduce((a, [, n]) => a + n, 0) ?? 1
  return (
    <section id="github" className="mx-auto max-w-[1280px] px-5 pb-24 md:px-12 md:pb-32">
      <Reveal>
        <a href={profile.github} target="_blank" rel="noreferrer" className="group grid gap-8 rounded-[24px] border border-ink/10 p-6 transition hover:border-accent/40 hover:shadow-[0_30px_70px_-40px_rgba(47,107,255,0.6)] md:grid-cols-[1fr_1.4fr] md:p-10">
          <div>
            <Label>Open source</Label>
            <div className="mt-4 flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-ink text-white">
                <Github size={22} />
              </span>
              <div>
                <div className="text-xl font-semibold">github.com/{user}</div>
                <div className="text-sm text-ink/65">Live from the GitHub API</div>
              </div>
            </div>
            <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-accent">
              View profile <ArrowUpRight size={15} className="transition group-hover:rotate-45" />
            </span>
          </div>
          <div>
            <div className="grid grid-cols-3 gap-3">
              {[
                ['Public repos', data?.repos],
                ['Pushed in 30 days', data?.active30],
                ['Followers', data?.followers],
              ].map(([l, v]) => (
                <div key={l as string} className="rounded-2xl bg-mist p-4">
                  <div className="text-3xl font-semibold tabular-nums">{v ?? (failed ? '—' : <span className="inline-block h-7 w-10 animate-pulse rounded bg-ink/10" />)}</div>
                  <div className="mt-1 text-xs text-ink/65">{l as string}</div>
                </div>
              ))}
            </div>
            <div className="mt-5">
              <div className="flex h-2.5 overflow-hidden rounded-full bg-mist">
                {data?.langs.map(([l, n]) => (
                  <span key={l} style={{ width: `${(n / total) * 100}%`, background: LANG_COLORS[l] ?? '#9ca3af' }} />
                ))}
              </div>
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-ink/60">
                {data?.langs.map(([l, n]) => (
                  <span key={l} className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full" style={{ background: LANG_COLORS[l] ?? '#9ca3af' }} />
                    {l} {Math.round((n / total) * 100)}%
                  </span>
                ))}
                {failed && <span>GitHub stats are unavailable right now. Open the profile to browse repositories.</span>}
              </div>
            </div>
          </div>
        </a>
      </Reveal>
    </section>
  )
}

/* ================= Education ================= */
export function Education() {
  return (
    <section id="education" className="mx-auto grid max-w-[1280px] gap-8 px-5 pb-24 md:grid-cols-[1fr_2fr] md:px-12 md:pb-32">
      <div>
        <Label>Education</Label>
        <Reveal>
          <h2 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">Where I studied</h2>
        </Reveal>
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
  const [f, setF] = useState({ name: '', email: '', message: '' })
  const [copied, setCopied] = useState(false)
  const submit = (e: FormEvent) => {
    e.preventDefault()
    location.href = `mailto:${profile.email}?subject=${encodeURIComponent('Portfolio enquiry from ' + f.name)}&body=${encodeURIComponent(`${f.message}\n\n— ${f.name}\n${f.email}`)}`
  }
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      location.href = `mailto:${profile.email}`
    }
  }
  const field = 'w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/60 focus:border-accent'
  return (
    <section id="contact" className="mx-auto max-w-[1280px] px-3 pb-3 md:px-6 md:pb-6">
      <div className="dots overflow-hidden rounded-[28px] bg-ink text-white">
        <div className="grid gap-12 px-6 py-16 md:grid-cols-2 md:px-12 md:py-24">
          <div>
            <p className="text-sm text-white/55">(Contact)</p>
            <Reveal>
              <h2 className="mt-3 text-5xl font-semibold leading-[1] tracking-tight md:text-7xl">
                Let&apos;s work <span className="text-accent-light">together.</span>
              </h2>
            </Reveal>
            <Reveal className="mt-6 max-w-md text-white/60">Hiring for agentic AI, RAG or LLM platform work, or have an idea that needs an AI engineer? Send a note.</Reveal>
            <Reveal className="mt-8 flex flex-wrap items-center gap-3">
              <button onClick={copy} className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-white transition hover:bg-white">
                {copied ? <Check size={15} /> : <Copy size={15} />} {copied ? 'Copied' : profile.email}
              </button>
              <a href={profile.phoneHref} className="rounded-full border border-white/15 px-5 py-2.5 text-sm transition hover:border-white">
                {profile.phone}
              </a>
            </Reveal>
            <Reveal className="mt-10 flex items-center gap-4">
              <img src="/profile.webp" alt="" className="h-14 w-14 rounded-full bg-white/10 object-cover object-top" />
              <div className="text-sm">
                <div className="font-medium">{profile.name}</div>
                <div className="text-white/60">Usually replies within a day</div>
              </div>
            </Reveal>
          </div>
          <Reveal>
            <form onSubmit={submit} className="space-y-3 rounded-[22px] border border-white/10 bg-white/[0.03] p-5 md:p-7">
              <input required placeholder="Your name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} className={field} />
              <input required type="email" placeholder="Email address" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} className={field} />
              <textarea required rows={5} placeholder="Tell me about the project or role" value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} className={field + ' resize-none'} />
              <button className="group flex w-full items-center justify-center gap-2 rounded-xl bg-white py-3 text-sm font-medium text-white transition hover:bg-accent">
                Send message <Send size={14} className="transition group-hover:translate-x-0.5" />
              </button>
              <p className="text-center text-xs text-white/60">Opens your email app with the message filled in.</p>
            </form>
          </Reveal>
        </div>
        <footer className="border-t border-white/10 px-6 py-6 md:px-12">
          <div className="flex flex-col items-center justify-between gap-4 text-sm text-white/60 md:flex-row">
            <span>© {new Date().getFullYear()} Karmukilan D K · {profile.location}</span>
            <div className="flex items-center gap-2">
              {[
                [Linkedin, profile.linkedin, 'LinkedIn'],
                [Github, profile.github, 'GitHub'],
              ].map(([Icon, href, label]) => {
                const I = Icon as typeof Linkedin
                return (
                  <a key={label as string} href={href as string} target="_blank" rel="noreferrer" aria-label={label as string} className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-white transition hover:bg-accent hover:text-white">
                    <I size={15} />
                  </a>
                )
              })}
              <a href={profile.resume} download className="ml-1 rounded-full bg-white/10 px-4 py-2 text-white transition hover:bg-accent hover:text-white">
                Resume
              </a>
            </div>
          </div>
        </footer>
      </div>
    </section>
  )
}

/* ================= Chat buddy: Cactus Needle 3 on-device, scoped to Karmukilan ================= */
type Msg = { role: 'user' | 'ai'; text: string; meta?: Omit<Answer, 'text'> }
type Status = 'off' | 'loading' | 'ready' | 'error'
const SUGGEST = ['What does he do at CubeAI?', 'Does he know LangGraph?', 'Tell me about the voice agents', 'Where did he study?', 'How can I hire him?']

function useNeedle() {
  const worker = useRef<Worker | null>(null)
  const pending = useRef(new Map<number, (v: { data?: Record<string, unknown>; error?: string }) => void>())
  const [status, setStatus] = useState<Status>('off')
  const [progress, setProgress] = useState({ value: 0, label: '' })
  const [error, setError] = useState('')
  const seq = useRef(0)

  const load = useCallback(() => {
    if (worker.current) return
    if (typeof WebAssembly === 'undefined' || typeof BigInt64Array === 'undefined') {
      setStatus('error')
      setError('This browser cannot run WebAssembly models.')
      return
    }
    const w = new Worker(new URL('../../lib/needle.worker.ts', import.meta.url), { type: 'module' })
    worker.current = w
    setStatus('loading')
    w.onmessage = (e) => {
      const m = e.data
      if (m.type === 'progress') setProgress({ value: m.value, label: m.label })
      else if (m.type === 'ready') setStatus('ready')
      else if (m.type === 'result') pending.current.get(m.id)?.({ data: m.data })
      else if (m.type === 'error') {
        if (m.id != null && pending.current.has(m.id)) pending.current.get(m.id)!({ error: m.message })
        else {
          setStatus('error')
          setError(m.message)
          w.terminate()
          worker.current = null
        }
      }
    }
    w.postMessage({ type: 'init', system: SYSTEM, tools: JSON.stringify(TOOLS) })
  }, [])

  const complete = useCallback(
    (text: string) =>
      new Promise<{ data?: Record<string, unknown>; error?: string }>((resolve) => {
        const id = ++seq.current
        pending.current.set(id, (v) => (pending.current.delete(id), resolve(v)))
        worker.current!.postMessage({ type: 'complete', id, text })
      }),
    [],
  )
  useEffect(() => () => worker.current?.terminate(), [])
  return { status, progress, error, load, complete }
}

const fmtCall = (c: ToolCall) => {
  const args = Object.entries(c.arguments ?? {})
    .filter(([, v]) => v !== '' && v != null)
    .map(([k, v]) => `${k}: ${JSON.stringify(v).slice(0, 28)}`)
  return `${c.name}(${args.join(', ')})`
}

export function ChatBuddy() {
  const [open, setOpen] = useState(false)
  const needle = useNeedle()
  const [msgs, setMsgs] = useState<Msg[]>([
    { role: 'ai', text: "Hi! I'm Karmukilan's portfolio assistant. I only answer questions about him: his work, projects, skills, education and how to reach him." },
  ])
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => {
    box.current?.scrollTo({ top: box.current.scrollHeight, behavior: 'smooth' })
  }, [msgs, needle.status])

  /* start Needle 3 as soon as the page has finished loading (skipped on data-saver connections) */
  const { load } = needle
  useEffect(() => {
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
    if (conn?.saveData) return
    let idle = 0
    const start = () => {
      const ric = (window as Window & { requestIdleCallback?: (cb: () => void, o?: object) => number }).requestIdleCallback
      idle = ric ? ric(load, { timeout: 2500 }) : window.setTimeout(load, 800)
    }
    if (document.readyState === 'complete') start()
    else window.addEventListener('load', start, { once: true })
    return () => {
      window.removeEventListener('load', start)
      clearTimeout(idle)
    }
  }, [load])

  /* Routing, tuned on a live run of Needle 3 base:
   * the keyword router decides first (it's precise on resume questions); Needle 3 handles
   * phrasings the router misses, but only when it is confident, since the un-fine-tuned
   * model sometimes maps off-topic questions to a tool. */
  const respond = async (q: string): Promise<Answer> => {
    const chat = smallTalk(q)
    if (chat) return { text: chat, calls: [], engine: 'local' }
    if (offTopic(q)) return { text: REFUSAL, calls: [], refused: true, engine: 'local' }
    const local = localRoute(q)
    let needleCalls: ToolCall[] = []
    let meta: Omit<Answer, 'text' | 'calls'> = { engine: 'local' }
    if (needle.status === 'ready') {
      const r = await needle.complete(q)
      if (r.data) {
        const d = r.data as { function_calls?: ToolCall[]; confidence?: number | null; decode_tps?: number }
        const known = new Set(TOOLS.map((t) => t.name))
        needleCalls = (d.function_calls ?? []).filter((c) => known.has(c.name)).slice(0, 2)
        meta = { engine: 'needle', confidence: d.confidence ?? undefined, tps: d.decode_tps ?? undefined }
      } else console.warn('Needle 3 failed, using local router:', r.error)
    }
    if (local.length) {
      const agrees = needleCalls.some((c) => c.name === local[0].name)
      return { text: local.map((c) => runTool(c, q)).join('\n\n'), calls: local, ...(agrees ? meta : { engine: 'local' as const }) }
    }
    if (needleCalls.length && (meta.confidence ?? 0) >= 0.5) return { text: needleCalls.map((c) => runTool(c, q)).filter(Boolean).join('\n\n'), calls: needleCalls, ...meta }
    return { text: REFUSAL, calls: [], refused: true, ...meta }
  }

  const ask = async (q: string) => {
    if (!q.trim() || busy) return
    setInput('')
    setBusy(true)
    setMsgs((m) => [...m, { role: 'user', text: q }, { role: 'ai', text: '' }])
    const { text, ...meta } = await respond(q)
    let i = 0
    const id = setInterval(() => {
      i += 4
      setMsgs((m) => {
        const c = [...m]
        c[c.length - 1] = { role: 'ai', text: text.slice(0, i), meta: i >= text.length ? meta : undefined }
        return c
      })
      if (i >= text.length) {
        clearInterval(id)
        setBusy(false)
      }
    }, 12)
  }

  return (
    <>
      <motion.button
        onClick={() => setOpen((o) => !o)}
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2.4 }}
        className="fixed bottom-5 right-5 z-[90] flex items-center gap-2 rounded-full bg-ink py-2 pl-2 pr-5 text-sm font-medium text-white shadow-2xl ring-1 ring-white/10 transition hover:bg-accent hover:text-white"
      >
        <span className="relative grid h-9 w-9 place-items-center rounded-full bg-accent text-white">
          {open ? <X size={16} /> : <MessageCircle size={16} />}
          {!open && <span className="absolute inset-0 animate-ping rounded-full bg-accent/40" />}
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
            className="fixed bottom-20 right-4 z-[90] flex h-[min(600px,78vh)] w-[min(410px,calc(100vw-2rem))] origin-bottom-right flex-col overflow-hidden rounded-2xl border border-ink/10 bg-white text-ink shadow-[0_30px_80px_-20px_rgba(0,0,0,0.5)]"
          >
            <div className="flex items-center gap-3 bg-ink px-5 py-4 text-white">
              <span className="relative grid h-9 w-9 place-items-center rounded-full bg-accent text-white">
                <Bot size={18} />
                <span className={`absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-ink ${needle.status === 'ready' ? 'bg-emerald-400' : 'bg-white/40'}`} />
              </span>
              <div className="min-w-0">
                <div className="text-sm font-semibold">Ask about Karmukilan</div>
                <div className="truncate font-mono text-[10px] text-white/60">
                  {needle.status === 'ready' ? 'Cactus Needle 3 · running on your device' : needle.status === 'loading' ? `loading Needle 3… ${Math.round(needle.progress.value * 100)}%` : 'resume tools · local router'}
                </div>
              </div>
            </div>

            <div ref={box} data-lenis-prevent tabIndex={0} aria-label="Chat messages" className="flex-1 space-y-3 overflow-y-auto bg-mist p-4">
              {needle.status === 'loading' && (
                <div className="rounded-xl border border-ink/10 bg-white px-3.5 py-2.5 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-1.5 font-medium">
                      <Cpu size={13} className="text-accent" /> Loading Cactus Needle 3 on your device
                    </span>
                    <span className="font-mono text-ink/65">{Math.round(needle.progress.value * 100)}%</span>
                  </div>
                  <div className="mt-2 h-1 overflow-hidden rounded-full bg-ink/10">
                    <div className="h-full bg-accent transition-[width]" style={{ width: `${Math.round(needle.progress.value * 100)}%` }} />
                  </div>
                  <p className="mt-1.5 text-ink/65">You can ask now; answers switch to Needle once it&apos;s ready.</p>
                </div>
              )}
              {needle.status === 'error' && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700">
                  Needle 3 couldn&apos;t start ({needle.error}). Answers use the local router.
                </div>
              )}
              {msgs.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : ''}`}>
                  <div className={`max-w-[88%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${m.role === 'user' ? 'bg-ink text-white' : 'bg-white text-ink/80 shadow-sm'}`}>
                    {m.text || <span className="caret" />}
                    {m.meta && (
                      <div className="mt-2 flex flex-wrap gap-1">
                        {m.meta.calls.map((c, k) => (
                          <span key={k} className="rounded bg-accent/40 px-1.5 py-0.5 font-mono text-[10px] text-white">
                            {fmtCall(c)}
                          </span>
                        ))}
                        {m.meta.refused && <span className="rounded bg-ink/5 px-1.5 py-0.5 font-mono text-[10px] text-ink/65">no tool · out of scope</span>}
                        {m.meta.engine === 'needle' && m.meta.confidence != null && (
                          <span className="rounded bg-ink/5 px-1.5 py-0.5 font-mono text-[10px] text-ink/65">conf {m.meta.confidence.toFixed(2)}</span>
                        )}
                        {m.meta.engine === 'needle' && m.meta.tps != null && (
                          <span className="rounded bg-ink/5 px-1.5 py-0.5 font-mono text-[10px] text-ink/65">{Math.round(m.meta.tps)} tok/s</span>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {msgs.length === 1 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {SUGGEST.map((s) => (
                    <button key={s} onClick={() => ask(s)} className="rounded-full border border-ink/15 bg-white px-3 py-1 text-xs transition hover:border-ink hover:text-ink">
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <form onSubmit={(e: FormEvent) => (e.preventDefault(), ask(input))} className="flex gap-2 border-t border-ink/10 p-3">
              <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask about Karmukilan…" className="flex-1 rounded-lg bg-mist px-3 py-2.5 text-sm outline-none focus:ring-1 focus:ring-accent" />
              <button disabled={busy} className="grid h-10 w-10 place-items-center rounded-lg bg-ink text-white transition hover:bg-accent hover:text-white disabled:opacity-40" aria-label="Send">
                <Send size={15} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
