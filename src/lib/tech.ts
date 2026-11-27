/* Tech registry.
 * Products use their official full-colour logos (public/logos: Devicon + Lobe Icons, MIT; OpenSearch from simple-icons, CC0).
 * Concepts without a logo (OCR, reranking…) use a line icon so nothing pretends to be a brand. */
import { Binary, Braces, Cpu, FileText, ListOrdered, Mic, Plug, ScanEye, ScanText, TrendingUp, type LucideIcon } from 'lucide-react'

export type Tech = { name: string; logo?: string; icon?: LucideIcon }

const L = (name: string, file: string): Tech => ({ name, logo: `/logos/${file}.svg` })
const I = (name: string, icon: LucideIcon): Tech => ({ name, icon })

export const TECH: Record<string, Tech> = {
  python: L('Python', 'python'),
  fastapi: L('FastAPI', 'fastapi'),
  langchain: L('LangChain', 'langchain'),
  langgraph: L('LangGraph', 'langgraph'),
  mcp: L('MCP', 'mcp'),
  openai: L('OpenAI APIs', 'openai'),
  vllm: L('vLLM', 'vllm'),
  ollama: L('Ollama', 'ollama'),
  nvidia: L('NVIDIA NIM', 'nvidia'),
  huggingface: L('Hugging Face', 'huggingface'),
  opensearch: L('OpenSearch', 'opensearch'),
  postgresql: L('PostgreSQL', 'postgresql'),
  docker: L('Docker', 'docker'),
  linux: L('Linux', 'linux'),
  git: L('Git', 'git'),
  github: L('GitHub', 'github'),
  aws: L('AWS', 'aws'),
  n8n: L('n8n', 'n8n'),
  react: L('React', 'react'),
  nextjs: L('Next.js', 'nextjs'),
  pandas: L('pandas', 'pandas'),
  numpy: L('NumPy', 'numpy'),
  sklearn: L('scikit-learn', 'scikitlearn'),
  raspberrypi: L('Raspberry Pi', 'raspberrypi'),
  // concepts (no brand logo)
  ocr: I('OCR', ScanText),
  pdf: I('PDF parsing', FileText),
  embeddings: I('Embeddings', Binary),
  reranker: I('Reranking', ListOrdered),
  json: I('JSON schema', Braces),
  rest: I('REST APIs', Plug),
  voice: I('Voice', Mic),
  cv: I('Computer vision', ScanEye),
  tpu: I('TPU inference', Cpu),
  forecast: I('Forecasting', TrendingUp),
}

/* each tool appears exactly once */
export const STACK: { title: string; keys: string[] }[] = [
  { title: 'Agents & LLMs', keys: ['langgraph', 'langchain', 'mcp', 'openai', 'huggingface'] },
  { title: 'Model serving', keys: ['vllm', 'ollama', 'nvidia'] },
  { title: 'Data & search', keys: ['opensearch', 'postgresql', 'pandas', 'numpy', 'sklearn'] },
  { title: 'Backend & automation', keys: ['python', 'fastapi', 'n8n'] },
  { title: 'Infrastructure', keys: ['docker', 'linux', 'aws', 'git', 'github'] },
  { title: 'Frontend & edge', keys: ['react', 'nextjs', 'raspberrypi'] },
]
