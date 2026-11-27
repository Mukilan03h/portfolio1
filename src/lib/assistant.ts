/* Portfolio assistant: tools that only know about Karmukilan.
 * Needle 3 (Cactus Compute) picks the tool + arguments on-device; the tool runs here and
 * the answer is composed from resume data only, so it can't talk about anything else. */
import { education, experience, profile, projects, skillGroups } from './data'

export type ToolCall = { name: string; arguments?: Record<string, unknown> }
export type Answer = { text: string; calls: ToolCall[]; engine: 'needle' | 'local'; confidence?: number; tps?: number; refused?: boolean }

const SKILL_AREAS: Record<string, string> = {
  agents: 'Generative AI & Agents',
  rag: 'RAG & Search',
  serving: 'Model Serving',
  document_ai: 'Document AI & Workflows',
  programming: 'Programming & APIs',
  ml_edge: 'ML & Edge AI',
  devops: 'UI, Cloud & DevOps',
}

/* Tool schemas in the format the Cactus engine reads (name, description, parameters, triggers). */
export const TOOLS = [
  {
    name: 'get_profile',
    description: 'Who Karmukilan is: summary, current role, what he does and where he is based.',
    parameters: { type: 'object', properties: {} },
  },
  {
    name: 'get_experience',
    description: "Karmukilan's jobs and work experience: companies, roles, dates and what he built at CubeAI Solutions or Dotsito Technologies (internship).",
    parameters: {
      type: 'object',
      properties: { company: { type: 'string', enum: ['CubeAI', 'Dotsito', 'all'], description: 'employer named in the question, all if none' } },
    },
    triggers: ['\\b(work(ed|s|ing)?|job|experience|intern(ship)?|cubeai|dotsito|employ(er|ed)|company|role)\\b'],
  },
  {
    name: 'get_projects',
    description: "Karmukilan's projects: enterprise search assistant, document review and extraction, voice AI agents, renewable energy forecasting, proposal automation, edge object detection.",
    parameters: {
      type: 'object',
      properties: { topic: { type: 'string', description: 'topic words from the question, e.g. "voice", "RAG", "OCR"; empty for all' } },
    },
    triggers: ['\\b(projects?|built|portfolio work|case stud(y|ies))\\b'],
  },
  {
    name: 'get_skills',
    description: "Karmukilan's technical skills, tools, frameworks and tech stack, e.g. whether he knows LangGraph, vLLM, FastAPI or Docker.",
    parameters: {
      type: 'object',
      properties: { area: { type: 'string', enum: [...Object.keys(SKILL_AREAS), 'all'], description: 'skill area the question is about, all if unclear' } },
    },
    triggers: ['\\b(skills?|stack|tools?|technolog(y|ies)|frameworks?|languages?|know)\\b'],
  },
  {
    name: 'get_education',
    description: "Karmukilan's education: degree, college, CGPA and school marks.",
    parameters: { type: 'object', properties: {} },
    triggers: ['\\b(degree|college|cgpa|gpa|stud(y|ied)|education|school|graduat\\w*|b\\.?tech|marks)\\b'],
  },
  {
    name: 'get_contact',
    description: 'How to contact or hire Karmukilan: email, phone, LinkedIn, GitHub, location, availability.',
    parameters: { type: 'object', properties: {} },
    triggers: ['\\b(contact|e-?mail|phone|call|hire|reach|linkedin|github|available|resume|cv)\\b'],
  },
]

export const SYSTEM =
  'You are the portfolio assistant of Karmukilan D K, an AI/ML developer. Answer only questions about Karmukilan by calling one of the tools. If a request is not about Karmukilan, his work, skills, projects, education or contact details, call no tool.'

/* ---------- tool executors: compose answers from resume data ---------- */
const STOP = new Set('what which who whom whose when where why how the and for with about from that this those these does did doing done have has had can could would should will shall is are was were been being his him he her she they them their your you tell give show list me any some more most very much many into onto than then there here also just only what\'s please know'.split(' '))
const words = (s: string) => s.toLowerCase().match(/[a-z0-9+#.]+/g) ?? []
const terms = (s: string) => words(s).filter((w) => w.length > 2 && !STOP.has(w))

function rankProjects(topic: string) {
  const q = terms(topic)
  if (!q.length) return projects
  const scored = projects
    .map((p) => {
      const hay = words(`${p.title} ${p.kicker} ${p.blurb} ${p.stack.join(' ')}`)
      return { p, s: q.reduce((a, w) => a + hay.filter((h) => h === w || (w.length > 3 && h.startsWith(w))).length, 0) }
    })
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s)
  return scored.length ? scored.map((x) => x.p) : projects
}

export function runTool(call: ToolCall): string {
  const a = call.arguments ?? {}
  switch (call.name) {
    case 'get_profile':
      return `${profile.name} is an ${profile.title} based in ${profile.location}, currently at CubeAI Solutions. ${profile.summary}`
    case 'get_experience': {
      const c = String(a.company ?? 'all').toLowerCase()
      const jobs = experience.filter((e) => c === 'all' || e.company.toLowerCase().includes(c))
      return (jobs.length ? jobs : experience)
        .map((e) => `${e.role} at ${e.company} (${e.period}, ${e.place}). ${e.points.slice(0, 4).join(' ')}`)
        .join('\n\n')
    }
    case 'get_projects': {
      const list = rankProjects(String(a.topic ?? ''))
      const top = list.slice(0, list.length === projects.length ? 6 : 2)
      if (top.length > 2) return 'His main projects: ' + top.map((p) => `${p.title} (${p.kicker})`).join('; ') + '. Ask about any one for details.'
      return top.map((p) => `${p.title}: ${p.blurb} Stack: ${p.stack.join(', ')}.`).join('\n\n')
    }
    case 'get_skills': {
      const area = String(a.area ?? 'all')
      const groups = area in SKILL_AREAS ? skillGroups.filter((g) => g.title === SKILL_AREAS[area]) : skillGroups
      return groups.map((g) => `${g.title}: ${g.items.join(', ')}.`).join('\n')
    }
    case 'get_education':
      return education.map((e) => `${e.degree}, ${e.school} (${e.period}): ${e.score}.`).join('\n')
    case 'get_contact':
      return `Email ${profile.email} · Phone ${profile.phone} · LinkedIn ${profile.linkedin} · GitHub ${profile.github}. Based in ${profile.location} and open to AI/ML, agentic AI and RAG roles.`
    default:
      return ''
  }
}

export const REFUSAL =
  "I only answer questions about Karmukilan: his experience, projects, skills, education or how to contact him. Try “What does he do at CubeAI?”"

/* ---------- local fallback router (used when Needle can't load) ---------- */
const TOPIC = /\b(rag|retrieval|search|ocr|document|extraction|voice|agents?|forecast\w*|energy|proposal|automation|n8n|edge|raspberry|tpu|vision|detection|langgraph|langchain)\b/i
export function localRoute(q: string): ToolCall[] {
  const calls: ToolCall[] = []
  for (const t of TOOLS) {
    if (t.triggers?.some((r) => new RegExp(r, 'i').test(q))) {
      const args: Record<string, unknown> = {}
      if (t.name === 'get_experience') args.company = /cubeai/i.test(q) ? 'CubeAI' : /dotsito|intern/i.test(q) ? 'Dotsito' : 'all'
      if (t.name === 'get_projects') args.topic = q
      if (t.name === 'get_skills') {
        const m = Object.entries({ agents: /agent|langgraph|langchain|mcp/i, rag: /rag|retriev|search|vector|embed/i, serving: /vllm|ollama|nim|gpu|cuda|serv/i, document_ai: /ocr|document|pdf|n8n/i, programming: /python|fastapi|sql|api/i, ml_edge: /ml|vision|xgboost|pandas|edge|pi\b/i, devops: /docker|aws|react|next|devops|linux/i }).find(([, r]) => r.test(q))
        args.area = m ? m[0] : 'all'
      }
      calls.push({ name: t.name, arguments: args })
    }
  }
  if (!calls.length && /\b(he|him|his|karmukilan|mukilan|you|your)\b/i.test(q) && /\b(who|about|tell|introduce|summary|do)\b/i.test(q)) calls.push({ name: 'get_profile' })
  if (!calls.length && TOPIC.test(q)) calls.push({ name: 'get_projects', arguments: { topic: q } })
  return calls.slice(0, 2)
}
