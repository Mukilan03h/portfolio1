/* Tech logo registry: only technologies listed on the resume.
 * Real brand logos from simple-icons; lettered tiles where no logo exists. */
import {
  siDocker, siFastapi, siGit, siGithub, siHuggingface, siLangchain, siLanggraph, siLinux, siModelcontextprotocol, siN8n,
  siNextdotjs, siNumpy, siNvidia, siOllama, siOpensearch, siPandas, siPostgresql, siPython, siRaspberrypi, siReact,
  siScikitlearn, siVllm, type SimpleIcon,
} from 'simple-icons'

export type Tech = { name: string; path?: string; hex: string; mono?: string }

const fromIcon = (i: SimpleIcon, name = i.title): Tech => ({ name, path: i.path, hex: '#' + i.hex })
const mono = (name: string, mono: string, hex: string): Tech => ({ name, mono, hex })

export const TECH: Record<string, Tech> = {
  python: fromIcon(siPython),
  fastapi: fromIcon(siFastapi),
  langchain: fromIcon(siLangchain),
  langgraph: fromIcon(siLanggraph),
  mcp: fromIcon(siModelcontextprotocol, 'MCP'),
  vllm: fromIcon(siVllm, 'vLLM'),
  ollama: fromIcon(siOllama),
  nvidia: fromIcon(siNvidia, 'NVIDIA NIM'),
  huggingface: fromIcon(siHuggingface, 'Hugging Face'),
  opensearch: fromIcon(siOpensearch, 'OpenSearch'),
  postgresql: fromIcon(siPostgresql, 'PostgreSQL'),
  docker: fromIcon(siDocker),
  linux: fromIcon(siLinux),
  git: fromIcon(siGit),
  github: fromIcon(siGithub, 'GitHub'),
  n8n: fromIcon(siN8n),
  react: fromIcon(siReact),
  nextjs: fromIcon(siNextdotjs, 'Next.js'),
  pandas: fromIcon(siPandas),
  numpy: fromIcon(siNumpy),
  sklearn: fromIcon(siScikitlearn, 'scikit-learn'),
  raspberrypi: fromIcon(siRaspberrypi, 'Raspberry Pi'),
  aws: mono('AWS EC2 / S3', 'AWS', '#ff9900'),
  xgboost: mono('XGBoost', 'XG', '#1a8fd6'),
  openai: mono('OpenAI-compatible APIs', 'API', '#10a37f'),
  cuda: mono('CUDA', 'CU', '#76b900'),
  ocr: mono('OCR', 'OCR', '#6366f1'),
  pymupdf: mono('PyMuPDF', 'PDF', '#e5252a'),
  embeddings: mono('Embeddings', 'EMB', '#2f6bff'),
  vectordb: mono('Vector DB', 'VEC', '#0f766e'),
  reranker: mono('Reranking', 'RR', '#7c3aed'),
  tpu: mono('TPU inference', 'TPU', '#34a853'),
  openui: mono('OpenUI', 'UI', '#111111'),
  json: mono('JSON Schema', '{ }', '#555555'),
  sql: mono('SQL', 'SQL', '#336791'),
  rest: mono('REST APIs', 'API', '#2f6bff'),
  cicd: mono('CI/CD', 'CI', '#2088ff'),
  voice: mono('Voice agents', 'STT', '#0ea5e9'),
  cv: mono('Computer vision', 'CV', '#e11d48'),
}

export const STACK: { title: string; keys: string[] }[] = [
  { title: 'Agents & LLMs', keys: ['langgraph', 'langchain', 'mcp', 'openai', 'huggingface'] },
  { title: 'RAG & Search', keys: ['embeddings', 'vectordb', 'opensearch', 'reranker', 'postgresql'] },
  { title: 'Model Serving', keys: ['vllm', 'ollama', 'nvidia', 'cuda', 'huggingface'] },
  { title: 'Document AI', keys: ['ocr', 'pymupdf', 'json', 'n8n', 'python'] },
  { title: 'Backend & APIs', keys: ['python', 'fastapi', 'rest', 'sql', 'postgresql'] },
  { title: 'ML & Edge AI', keys: ['sklearn', 'xgboost', 'pandas', 'numpy', 'raspberrypi', 'tpu'] },
  { title: 'Cloud & DevOps', keys: ['docker', 'linux', 'aws', 'git', 'github', 'cicd'] },
  { title: 'Frontend', keys: ['react', 'nextjs', 'openui'] },
]

export const MARQUEE = ['python', 'fastapi', 'langgraph', 'langchain', 'vllm', 'ollama', 'nvidia', 'huggingface', 'opensearch', 'postgresql', 'docker', 'linux', 'n8n', 'mcp', 'react', 'nextjs', 'sklearn', 'pandas', 'numpy', 'raspberrypi', 'git', 'github']
