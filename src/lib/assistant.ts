/* Portfolio assistant: tools that only know about Karmukilan.
 * Needle 3 (Cactus Compute) picks the tool + arguments on-device; the tool runs here and
 * the answer is written from resume data only, so it can't talk about anything else. */
import { education, experience, profile, projects, skillGroups } from './data'
import { TECH } from './tech'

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
    description: 'Who Karmukilan is: name, summary, current role, what he does and where he is based.',
    parameters: { type: 'object', properties: {} },
  },
  {
    name: 'get_experience',
    description: "Karmukilan's jobs and work experience: companies, roles, dates and what he built at CubeAI Solutions or Dotsito Technologies (internship).",
    parameters: {
      type: 'object',
      properties: { company: { type: 'string', enum: ['CubeAI', 'Dotsito', 'all'], description: 'employer named in the question, all if none' } },
    },
  },
  {
    name: 'get_projects',
    description: "Karmukilan's projects: enterprise search assistant, document review and extraction, voice AI agents, renewable energy forecasting, proposal automation, edge object detection.",
    parameters: {
      type: 'object',
      properties: { topic: { type: 'string', description: 'project topic words from the question, e.g. "voice", "RAG", "OCR"; empty for all' } },
    },
  },
  {
    name: 'get_skills',
    description: "Karmukilan's technical skills and tech stack; use it for questions like 'does he know Docker' or 'what tools does he use'.",
    parameters: {
      type: 'object',
      properties: {
        tech: { type: 'string', description: 'technology named in the question, e.g. "Docker", "LangGraph"; empty if none' },
        area: { type: 'string', enum: [...Object.keys(SKILL_AREAS), 'all'], description: 'skill area, all if unclear' },
      },
    },
  },
  {
    name: 'get_education',
    description: "Karmukilan's education: degree, college, CGPA and school marks.",
    parameters: { type: 'object', properties: {} },
  },
  {
    name: 'get_contact',
    description: 'How to contact or hire Karmukilan: email, phone, LinkedIn, GitHub, location, availability, resume.',
    parameters: { type: 'object', properties: {} },
  },
]

export const SYSTEM =
  'You are the portfolio assistant of Karmukilan D K, an AI/ML developer. "He", "him" and "you" refer to Karmukilan. Answer only questions about Karmukilan by calling one of the tools. If a request is not about Karmukilan, his work, skills, projects, education or contact details, call no tool.'

/* ---------- helpers ---------- */
const STOP = new Set(
  "what which who whom whose when where why how the and for with about from that this those these does did doing done have has had can could would should will is are was were been being his him he her she they them their your you tell give show list me any some more most very much into than then there here also just only please know use used using work worked experience good skill skills".split(' '),
)
const words = (s: string) => s.toLowerCase().match(/[a-z0-9+#.]+/g) ?? []
const terms = (s: string) => words(s).filter((w) => w.length > 2 && !STOP.has(w))

/* every technology string on the resume, for yes/no skill questions */
const RESUME_TECH: string[] = [...new Set([...skillGroups.flatMap((g) => g.items), ...Object.values(TECH).map((t) => t.name)])]
const ALIASES: Record<string, string> = {
  'lang graph': 'LangGraph', 'lang chain': 'LangChain', postgres: 'PostgreSQL', psql: 'PostgreSQL', 'hugging face': 'Hugging Face', hf: 'Hugging Face',
  nim: 'NVIDIA NIM', nvidia: 'NVIDIA NIM', k8s: 'Kubernetes', aws: 'AWS EC2 / S3', ec2: 'AWS EC2 / S3', s3: 'AWS EC2 / S3', sklearn: 'Scikit-learn',
  'scikit learn': 'Scikit-learn', next: 'Next.js', nextjs: 'Next.js', rag: 'RAG', 'vector db': 'Vector databases', 'vector database': 'Vector databases',
  cv: 'Computer vision', 'computer vision': 'Computer vision', pi: 'Raspberry Pi', raspberry: 'Raspberry Pi', llm: 'LLMs', llms: 'LLMs', agents: 'Agentic AI',
  'multi agent': 'Multi-agent orchestration', 'multi-agent': 'Multi-agent orchestration', mcp: 'MCP', ocr: 'OCR (on-prem / cloud)', git: 'Git / GitHub', github: 'Git / GitHub',
  gpu: 'GPU inference', gpus: 'GPU inference', 'ci/cd': 'CI/CD', cicd: 'CI/CD', react: 'React', fastapi: 'FastAPI', python: 'Python', sql: 'SQL', docker: 'Docker', linux: 'Linux', vllm: 'vLLM', ollama: 'Ollama',
  langgraph: 'LangGraph', langchain: 'LangChain', n8n: 'n8n', pandas: 'Pandas', numpy: 'NumPy', xgboost: 'XGBoost', opensearch: 'OpenSearch', cuda: 'CUDA',
  tpu: 'TPU inference', pymupdf: 'PyMuPDF', openui: 'OpenUI', embeddings: 'Embeddings', reranking: 'Reranking', 'prompt engineering': 'Prompt engineering',
}
/* common tech that is NOT on the resume, so the bot can say so honestly */
const NOT_LISTED = /\b(java|kotlin|swift|rust|go(lang)?|c\+\+|c#|php|ruby|scala|angular|vue|svelte|django|flask|spring|kubernetes|k8s|terraform|azure|gcp|google cloud|tensorflow|keras|pytorch|mongodb|redis|kafka|spark|hadoop|tableau|power ?bi|figma|flutter|unity|blockchain|solidity)\b/i

function findTech(q: string): string | null {
  const s = ' ' + q.toLowerCase() + ' '
  const keys = Object.keys(ALIASES).sort((a, b) => b.length - a.length)
  for (const k of keys) if (new RegExp(`[^a-z0-9]${k.replace(/[.+/]/g, '\\$&')}[^a-z0-9]`).test(s)) return ALIASES[k]
  for (const t of RESUME_TECH) if (t.length > 2 && s.includes(' ' + t.toLowerCase() + ' ')) return t
  return null
}

function evidenceFor(tech: string) {
  const needle = tech.toLowerCase().split(/[ /(]/)[0]
  const hits: string[] = []
  for (const e of experience) for (const p of e.points) if (p.toLowerCase().includes(needle)) hits.push(`At ${e.company.split(' ')[0]}: ${p}`)
  for (const p of projects) if ((p.blurb + p.stack.join(' ')).toLowerCase().includes(needle)) hits.push(`Project, ${p.title}`)
  return hits.slice(0, 2)
}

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

/* ---------- tool executors: short answers written for the question ---------- */
export function runTool(call: ToolCall, question = ''): string {
  const a = call.arguments ?? {}
  switch (call.name) {
    case 'get_profile':
      return `Karmukilan D K is an AI/ML developer at CubeAI Solutions, based in ${profile.location}. He builds RAG systems, multi-agent workflows with LangChain and LangGraph, document intelligence pipelines and FastAPI services, and serves LLMs on GPUs with vLLM, Ollama and NVIDIA NIM. He graduated in AI & Data Science in 2025 (CGPA 8.6).`
    case 'get_experience': {
      const c = String(a.company ?? 'all').toLowerCase()
      const jobs = experience.filter((e) => c === 'all' || e.company.toLowerCase().includes(c))
      const list = jobs.length ? jobs : experience
      if (list.length > 1)
        return (
          `He has worked at ${list.length} companies:\n` +
          list.map((e) => `• ${e.role}, ${e.company} (${e.period}). ${e.points[0]}`).join('\n') +
          '\nAsk about either one for more.'
        )
      const e = list[0]
      return `${e.role} at ${e.company}, ${e.place} (${e.period}).\n` + e.points.slice(0, 4).map((p) => '• ' + p).join('\n')
    }
    case 'get_projects': {
      const list = rankProjects(String(a.topic || question))
      if (list.length === projects.length) return 'His main projects:\n' + projects.map((p) => `• ${p.title}: ${p.kicker}`).join('\n') + '\nAsk about any one for details.'
      const p = list[0]
      return `${p.title}\n${p.blurb}\nBuilt with ${p.stack.join(', ')}.`
    }
    case 'get_skills': {
      const tech = (typeof a.tech === 'string' && a.tech) || findTech(question)
      const notListed = question.match(NOT_LISTED)?.[0]
      if (tech) {
        const resolved = ALIASES[tech.toLowerCase()] ?? RESUME_TECH.find((t) => t.toLowerCase() === tech.toLowerCase()) ?? tech
        if (RESUME_TECH.some((t) => t.toLowerCase() === resolved.toLowerCase()) || Object.values(ALIASES).includes(resolved)) {
          const group = skillGroups.find((g) => g.items.some((i) => i.toLowerCase() === resolved.toLowerCase()))
          const ev = evidenceFor(resolved)
          return `Yes, ${resolved} is part of his stack${group ? ` (${group.title})` : ''}.` + (ev.length ? '\n' + ev.map((e) => '• ' + e).join('\n') : '')
        }
      }
      if (notListed) return `${notListed[0].toUpperCase() + notListed.slice(1)} isn't on his resume. His core stack is Python, FastAPI, LangChain/LangGraph, vLLM, Docker and PostgreSQL.`
      const area = String(a.area ?? 'all')
      const groups = area in SKILL_AREAS ? skillGroups.filter((g) => g.title === SKILL_AREAS[area]) : skillGroups
      return groups.map((g) => `• ${g.title}: ${g.items.join(', ')}`).join('\n')
    }
    case 'get_education': {
      const [deg, ...school] = education
      return `${deg.degree} from ${deg.school} (${deg.period}), ${deg.score}.\n` + school.map((e) => `• ${e.degree}, ${e.school}: ${e.score}`).join('\n')
    }
    case 'get_contact':
      return `You can reach him at:\n• Email: ${profile.email}\n• Phone: ${profile.phone}\n• LinkedIn: ${profile.linkedin}\n• GitHub: ${profile.github}\nHe's open to AI/ML, agentic AI and RAG roles.`
    default:
      return ''
  }
}

export const REFUSAL = 'I can only answer questions about Karmukilan: his experience, projects, skills, education or how to contact him. Try “Does he know LangGraph?”'

/* ---------- small talk the tools don't cover ---------- */
export function smallTalk(q: string): string | null {
  const s = q.trim().toLowerCase()
  if (/^(hi|hey|hello|yo|hola|vanakkam|good (morning|afternoon|evening))\b[!. ]*$/.test(s)) return "Hi! Ask me anything about Karmukilan: his work at CubeAI, his projects, his skills or how to reach him."
  if (/^(thanks|thank you|thx|ty|cool|great|nice|ok|okay)\b/.test(s)) return 'Happy to help! Anything else about Karmukilan?'
  if (/\b(who are you|what are you|are you (a )?(bot|ai|human))\b/.test(s)) return "I'm Karmukilan's portfolio assistant. Cactus Needle 3 runs on your device to pick which part of his resume answers you."
  if (/\b(your|his) name\b|\bwhat('?s| is) (his|your) name\b/.test(s)) return 'His name is Karmukilan D K.'
  if (/\b(where|location|based|live|lives|city)\b/.test(s) && /\b(he|his|him|karmukilan|you)\b/.test(s) && !/\b(stud|college|school|degree|work|intern|job)/.test(s)) return `He's based in ${profile.location}.`
  return null
}

/* tasks for a general assistant (write code, solve, translate…) are out of scope unless they're about him */
export function offTopic(q: string) {
  return /^\s*(please\s+)?(write|generate|create|compose|solve|calculate|compute|translate|summari[sz]e|define|explain how|code|draw|make me)\b/i.test(q) && !/\b(he|his|him|karmukilan|mukilan)\b/i.test(q)
}

/* ---------- local router (primary: tested on resume questions) ---------- */
const TOPIC = /\b(rag|retrieval|search|ocr|document|extraction|voice|forecast\w*|energy|renewable|proposal|automation|n8n|edge|raspberry|tpu|detection|projects?|built|build)\b/i
const PROJECT = /\b(voice|forecast\w*|energy|renewable|proposal|enterprise search|knowledge assistant|document review|extraction|object detection|edge|raspberry)\b/i
export function localRoute(q: string): ToolCall[] {
  const calls: ToolCall[] = []
  const add = (name: string, args: Record<string, unknown> = {}) => !calls.some((c) => c.name === name) && calls.push({ name, arguments: args })
  if (PROJECT.test(q) && !/\b(know|knows|use|uses|used|skill)\b/i.test(q)) {
    add('get_projects', { topic: q })
    return calls
  }
  if (/\b(contact|e-?mail|phone|call|hire|reach|linkedin|github|available|resume|cv)\b/i.test(q)) add('get_contact')
  if (/\b(degree|college|cgpa|gpa|stud(y|ied)|education|school|graduat\w*|b\.?tech|marks|university)\b/i.test(q)) add('get_education')
  if (/\b(work(ed|s|ing)?|job|experience|intern(ship)?|cubeai|dotsito|employ(er|ed)|company|role|current(ly)?)\b/i.test(q) && !findTech(q))
    add('get_experience', { company: /cubeai|current/i.test(q) ? 'CubeAI' : /dotsito|intern/i.test(q) ? 'Dotsito' : 'all' })
  if (findTech(q) || NOT_LISTED.test(q) || /\b(skills?|stack|tools?|technolog(y|ies)|frameworks?|languages?)\b/i.test(q)) add('get_skills', { tech: findTech(q) ?? '' })
  if (!calls.length && TOPIC.test(q)) add('get_projects', { topic: q })
  if (!calls.length && /\b(he|him|his|karmukilan|mukilan)\b/i.test(q) && /\b(who|about|tell|introduce|summary|do|does)\b/i.test(q)) add('get_profile')
  return calls.slice(0, 2)
}
