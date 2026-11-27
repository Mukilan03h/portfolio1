/* All portfolio content. Each theme is told once, in the section it belongs to. */

export const profile = {
  name: 'Karmukilan D K',
  title: 'AI/ML Developer',
  location: 'Hosur, Tamil Nadu, India',
  email: 'karmukilansams03@gmail.com',
  phone: '+91 88254 99461',
  phoneHref: 'tel:+918825499461',
  linkedin: 'https://www.linkedin.com/in/karmukilandk/',
  github: 'https://github.com/Mukilan03h',
  resume: '/Karmukilan_DK_Resume.pdf',
}

/* About: what I do, one line each (the only place these themes are listed) */
export const focus = [
  { title: 'RAG & Enterprise Search', text: 'Hybrid retrieval and reranking that answer from your documents, with sources and access control.' },
  { title: 'Multi-Agent Systems', text: 'LangGraph workflows that route, plan, call tools, verify and escalate.' },
  { title: 'Document Intelligence', text: 'OCR + LLM extraction from PDFs, scans and spreadsheets, validated against a schema.' },
  { title: 'Voice & Task Agents', text: 'Multi-turn assistants that take real actions through APIs and hand off to people.' },
  { title: 'LLM Serving', text: 'Private and local models on vLLM, Ollama and NVIDIA NIM, benchmarked for latency and quality.' },
  { title: 'APIs & Edge AI', text: 'FastAPI services on Docker and GPU servers, and computer vision on Raspberry Pi.' },
]

/* Experience: scope and responsibility, not a list of projects */
export const experience = [
  {
    company: 'CubeAI Solutions Tech Pvt. Ltd.',
    role: 'AI/ML Developer',
    period: 'May 2025 — Present',
    place: 'Tiruchengode, Tamil Nadu',
    current: true,
    points: [
      'Own AI features end to end, from data ingestion and retrieval design to FastAPI services and the React/Next.js interfaces teams use.',
      'Design multi-agent workflows in LangChain and LangGraph with tool calling, shared state, memory and guardrails.',
      'Integrate and evaluate local and cloud LLMs (vLLM, Ollama, NVIDIA NIM, OpenAI-compatible APIs) for latency, quality and deployment fit.',
      'Ship containerised services on Docker, Linux and GPU servers, with PostgreSQL for data and execution tracking.',
    ],
  },
  {
    company: 'Dotsito Technologies',
    role: 'AI/ML Intern',
    period: 'Oct 2024 — Apr 2025',
    place: 'Kangeyam, Tamil Nadu',
    current: false,
    points: [
      'Built a Raspberry Pi object-detection system in Python, from camera input and preprocessing to model inference and detection output.',
      'Added TPU-accelerated inference to cut processing time versus CPU-only execution, and tested accuracy, latency and hardware limits on the device.',
    ],
  },
]

export const education = {
  degree: 'B.Tech, Artificial Intelligence & Data Science',
  school: 'Dr. Mahalingam College of Engineering and Technology, Pollachi',
  period: '2021 — 2025',
  score: 'CGPA 8.6 / 10',
}

/* Projects: one problem -> approach line each; the diagram shows the tools */
export const projects = [
  {
    id: '01',
    title: 'Enterprise Search & Knowledge Assistant',
    blurb:
      'Answers were scattered across files and collaboration tools. I built connector-based ingestion and hybrid retrieval that answers with its sources, filtered by what each user is allowed to see.',
    accent: '#22d3ee',
    flow: [['pdf', 'Connectors & parsing'], ['embeddings', 'Chunk + embed'], ['opensearch', 'Hybrid index'], ['reranker', 'Rerank'], ['langchain', 'Grounded answer'], ['fastapi', 'API + access control']] as [string, string][],
  },
  {
    id: '02',
    title: 'AI Document Review & Structured Extraction',
    blurb:
      'Reviewers were checking PDFs and scans by hand. I built OCR-to-LLM extraction against configurable schemas, with validation rules, evidence links and an approval step before results are stored.',
    accent: '#a855f7',
    flow: [['ocr', 'OCR'], ['pdf', 'Parse'], ['openai', 'LLM extraction'], ['json', 'Schema validation'], ['postgresql', 'Review history'], ['fastapi', 'REST API']] as [string, string][],
  },
  {
    id: '03',
    title: 'Voice AI & Task-Execution Agents',
    blurb:
      'An assistant that only talks is not enough. I designed voice agents that keep multi-turn context, call business APIs to get things done, and escalate to a person when they should.',
    accent: '#f472b6',
    flow: [['voice', 'Speech in'], ['langgraph', 'Plan + route'], ['mcp', 'Tool calls'], ['vllm', 'LLM'], ['rest', 'Business APIs'], ['python', 'Escalation']] as [string, string][],
  },
  {
    id: '04',
    title: 'Renewable Energy Forecasting & Analytics',
    blurb:
      'Planning renewable-energy scenarios needs forecasts you can compare. I combined weather and resource data from external APIs with predictive models, evaluation and operational reports.',
    accent: '#34d399',
    flow: [['rest', 'Weather APIs'], ['pandas', 'Preprocess'], ['numpy', 'Features'], ['forecast', 'XGBoost forecast'], ['sklearn', 'Evaluate'], ['python', 'Reports']] as [string, string][],
  },
  {
    id: '05',
    title: 'AI-Assisted Proposal Generation',
    blurb:
      'Proposals were assembled by hand from spreadsheets. I built a pipeline that turns semi-structured sheets into validated JSON and generates proposal-ready documents, with review checkpoints.',
    accent: '#fbbf24',
    flow: [['pandas', 'Spreadsheets'], ['json', 'Structured JSON'], ['openai', 'AI assist'], ['n8n', 'Workflow'], ['postgresql', 'Store'], ['fastapi', 'Proposal out']] as [string, string][],
  },
]
