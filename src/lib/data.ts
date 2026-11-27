export const profile = {
  name: 'Karmukilan D K',
  first: 'KARMUKILAN',
  last: 'D K',
  title: 'AI/ML Developer',
  roles: ['Agentic AI Engineer', 'RAG Systems Builder', 'Multi-Agent Architect', 'Python / FastAPI Developer', 'Document Intelligence', 'LLM Serving on GPUs'],
  location: 'Hosur, Tamil Nadu, India',
  tagline: 'AI/ML & Full-Stack Developer · Bridging LLMs with intuitive tools · 2025 MCET AI & Data Science grad',
  email: 'karmukilansams03@gmail.com',
  phone: '+91 88254 99461',
  phoneHref: 'tel:+918825499461',
  linkedin: 'https://www.linkedin.com/in/karmukilandk/',
  github: 'https://github.com/Mukilan03h',
  website: 'https://mukilantech.in/',
  resume: '/Karmukilan_DK_Resume.pdf',
  summary:
    'I build AI systems that actually ship — end-to-end retrieval-augmented generation, multi-agent orchestration with LangChain & LangGraph, document intelligence and the FastAPI services that tie them into real enterprise software. From data ingestion to GPU-served models to the interface people click on.',
}

export const stats = [
  { value: 5, suffix: '+', label: 'Production AI projects' },
  { value: 2, suffix: '+ yrs', label: 'Hands-on AI/ML experience' },
  { value: 8.6, suffix: '', label: 'CGPA · B.Tech AI & DS', decimals: 1 },
  { value: 30, suffix: '+', label: 'Tools in the stack' },
]

export const experience = [
  {
    company: 'CubeAI Solutions Tech Pvt. Ltd.',
    role: 'AI/ML Developer',
    period: 'May 2025 — Present',
    place: 'Tiruchengode, Tamil Nadu',
    current: true,
    points: [
      'Designed end-to-end RAG: ingestion, parsing, semantic chunking, embeddings, vector indexing, hybrid retrieval, reranking and source-grounded generation.',
      'Implemented multi-agent workflows in LangChain & LangGraph — task routing, tool calling, shared state, memory and guardrails for multi-step business tasks.',
      'Built FastAPI REST services for inference, retrieval and background processing with Python, SQL and PostgreSQL execution tracking.',
      'Created an enterprise knowledge-search platform with role-aware retrieval and evidence-linked answers.',
      'Shipped OCR + LLM document intelligence pipelines with schema validation, rule checks and human-in-the-loop approvals.',
      'Built conversational voice-agent workflows with multi-turn context, tool/API actions, fallbacks and human escalation.',
      'Served local & cloud LLMs via vLLM, Ollama, NVIDIA NIM and OpenAI-compatible APIs; benchmarked LLMs, OCR models and VLMs.',
      'Built OpenUI experiments and React/Next.js interfaces wiring agents, FastAPI backends and model services together.',
      'Containerised and deployed on Docker, Linux and GPU servers with Git/GitHub and CI/CD.',
    ],
    tags: ['LangGraph', 'RAG', 'FastAPI', 'vLLM', 'PostgreSQL', 'Docker', 'Next.js'],
  },
  {
    company: 'Dotsito Technologies',
    role: 'AI/ML Intern',
    period: 'Oct 2024 — Apr 2025',
    place: 'Kangeyam, Tamil Nadu',
    current: false,
    points: [
      'Developed a Raspberry Pi computer-vision object-detection system — camera input, preprocessing, inference and detection output in Python.',
      'Accelerated inference with a TPU, cutting processing time versus CPU-only execution on the Pi.',
      'Integrated and tested the edge pipeline, measuring accuracy, latency, hardware limits and real-world trade-offs.',
    ],
    tags: ['Computer Vision', 'Raspberry Pi', 'TPU', 'Edge AI', 'Python'],
  },
]

export const projects = [
  {
    id: '01',
    flow: [['pdf','Connectors & parsing'],['embeddings','Chunk + embed'],['opensearch','Hybrid index'],['reranker','Rerank'],['langchain','Grounded answer'],['fastapi','API + access control']] as [string, string][],
    title: 'Enterprise Search & Knowledge Assistant',
    kicker: 'RAG · Semantic Search · Access Control',
    blurb:
      'Connector-driven ingestion across files and collaboration tools, normalising PDFs, Office docs and images. Semantic search fused with RAG generation, source attribution, role-aware access and admin workflows for knowledge sources.',
    stack: ['LangChain', 'Embeddings', 'OpenSearch', 'Reranking', 'FastAPI'],
    accent: '#22d3ee',
    metric: 'Evidence-linked answers',
  },
  {
    id: '02',
    flow: [['ocr','OCR'],['pdf','Parse'],['openai','LLM extraction'],['json','Schema validation'],['postgresql','Review history'],['fastapi','REST API']] as [string, string][],
    title: 'AI Document Review & Structured Extraction',
    kicker: 'OCR → LLM · Validation · HITL',
    blurb:
      'OCR-to-LLM extraction with configurable schemas, evidence linking, deterministic calculations, validation rules and approval steps — persisted in PostgreSQL behind REST APIs for audit-friendly, repeatable review.',
    stack: ['OCR', 'PyMuPDF', 'LLM Extraction', 'PostgreSQL', 'REST'],
    accent: '#a855f7',
    metric: 'Audit-ready outputs',
  },
  {
    id: '03',
    flow: [['voice','Speech in'],['langgraph','Plan + route'],['mcp','Tool calls'],['vllm','LLM'],['rest','Business APIs'],['python','Escalation']] as [string, string][],
    title: 'Voice AI & Task-Execution Agents',
    kicker: 'Multi-Agent · Tool Calling · Escalation',
    blurb:
      'Architecture for contextual voice assistants — multi-turn dialogue, intent handling, tool calling, external actions and escalation paths. Planner, retriever, verifier and actor agents separated with LangGraph orchestration.',
    stack: ['LangGraph', 'Tool Calling', 'Memory', 'Voice', 'Guardrails'],
    accent: '#f472b6',
    metric: 'Plan → Retrieve → Verify → Act',
  },
  {
    id: '04',
    flow: [['rest','Weather APIs'],['pandas','Preprocess'],['numpy','Features'],['forecast','XGBoost forecast'],['sklearn','Evaluate'],['python','Reports']] as [string, string][],
    title: 'Renewable Energy Forecasting & Analytics',
    kicker: 'Forecasting · Data APIs · ML',
    blurb:
      'Weather and renewable-resource datasets plus external data APIs powering forecasting, comparative analysis and operational reporting, with structured preprocessing and predictive-model evaluation for planning scenarios.',
    stack: ['Pandas', 'XGBoost', 'Scikit-learn', 'APIs', 'Reporting'],
    accent: '#34d399',
    metric: 'Data-driven planning',
  },
  {
    id: '05',
    flow: [['pandas','Spreadsheets'],['json','Structured JSON'],['openai','AI assist'],['n8n','Workflow'],['postgresql','Store'],['fastapi','Proposal out']] as [string, string][],
    title: 'AI-Assisted Proposal Generation',
    kicker: 'Automation · JSON Pipelines · n8n',
    blurb:
      'Pipelines turning semi-structured spreadsheets into validated JSON, then assembling proposal-ready documents with AI-assisted processing, review checkpoints and API/database integrations.',
    stack: ['n8n', 'JSON Schema', 'LLMs', 'APIs', 'Doc Generation'],
    accent: '#fbbf24',
    metric: 'Spreadsheet → Proposal',
  },
  {
    id: '06',
    flow: [['raspberrypi','Camera'],['python','Preprocess'],['cv','Detection model'],['tpu','TPU inference'],['raspberrypi','Edge output']] as [string, string][],
    title: 'Edge Object Detection on Raspberry Pi',
    kicker: 'Computer Vision · TPU · Edge',
    blurb:
      'Real-time on-device detection: camera capture, frame preprocessing and TPU-accelerated inference on a Raspberry Pi, tuned for accuracy versus latency under tight hardware constraints.',
    stack: ['Python', 'TPU', 'Raspberry Pi', 'CV', 'TFLite'],
    accent: '#60a5fa',
    metric: 'Faster than CPU-only',
  },
]

export const skillGroups = [
  { title: 'Generative AI & Agents', icon: 'Bot', items: ['LLMs', 'Agentic AI', 'LangChain', 'LangGraph', 'Multi-agent orchestration', 'Tool / function calling', 'MCP', 'Prompt engineering', 'Conversation memory'] },
  { title: 'RAG & Search', icon: 'Search', items: ['Embeddings', 'Vector databases', 'Chunking', 'Hybrid retrieval', 'Reranking', 'Source-grounded answers', 'OpenSearch', 'Retrieval evaluation'] },
  { title: 'Model Serving', icon: 'Cpu', items: ['vLLM', 'Ollama', 'NVIDIA NIM', 'Hugging Face', 'CUDA', 'GPU inference', 'Local / cloud APIs'] },
  { title: 'Document AI & Workflows', icon: 'FileScan', items: ['OCR (on-prem / cloud)', 'PyMuPDF', 'PDF / DOCX / XLSX', 'Structured extraction', 'n8n', 'Human-in-the-loop'] },
  { title: 'Programming & APIs', icon: 'Code', items: ['Python', 'SQL', 'FastAPI', 'REST APIs', 'JSON', 'Async tasks', 'PostgreSQL'] },
  { title: 'ML & Edge AI', icon: 'Eye', items: ['Scikit-learn', 'Pandas', 'NumPy', 'XGBoost', 'Computer vision', 'Raspberry Pi', 'TPU inference'] },
  { title: 'UI, Cloud & DevOps', icon: 'Cloud', items: ['OpenUI', 'React', 'Next.js', 'Docker', 'Linux', 'Git / GitHub', 'AWS EC2 / S3', 'CI/CD'] },
]

export const orbitSkills = [
  'Python', 'FastAPI', 'LangChain', 'LangGraph', 'RAG', 'vLLM', 'Ollama', 'NVIDIA NIM', 'MCP', 'OpenSearch',
  'PostgreSQL', 'Docker', 'Linux', 'OCR', 'PyMuPDF', 'n8n', 'React', 'Next.js', 'CUDA', 'Hugging Face',
  'XGBoost', 'Pandas', 'AWS', 'Embeddings', 'Reranking', 'Agents', 'OpenUI', 'TPU',
]

export const education = [
  { degree: 'B.Tech — Artificial Intelligence & Data Science', school: 'Dr. Mahalingam College of Engineering and Technology, Pollachi', period: '2021 — 2025', score: 'CGPA 8.6 / 10' },
  { degree: 'Higher Secondary (HSC)', school: 'Parimalam Matric Hr Sec School, Hosur', period: '2021', score: '91%' },
  { degree: 'Secondary (SSLC)', school: 'Parimalam Matric Hr Sec School, Hosur', period: '2019', score: '91%' },
]

export const pipeline = [
  { k: 'Ingest', d: 'Connectors pull PDFs, Office docs, scans, email' },
  { k: 'Parse + OCR', d: 'PyMuPDF & OCR normalise every format' },
  { k: 'Chunk', d: 'Semantic chunking keeps meaning intact' },
  { k: 'Embed', d: 'Dense vectors into the index' },
  { k: 'Retrieve', d: 'Hybrid semantic + keyword search, role-aware' },
  { k: 'Rerank', d: 'Cross-encoder puts the best evidence first' },
  { k: 'Agents', d: 'LangGraph plans, calls tools, verifies' },
  { k: 'Answer', d: 'Grounded response with cited sources' },
]

export const services = [
  { title: 'RAG & Enterprise Search', text: 'Ingestion, semantic chunking, hybrid retrieval and reranking that return grounded answers with sources, behind role-aware access.' },
  { title: 'Multi-Agent Systems', text: 'LangGraph workflows that route, plan, call tools, verify and escalate, with shared state, memory and guardrails.' },
  { title: 'Document Intelligence', text: 'OCR + LLM extraction for PDFs, scans, spreadsheets and email, with schema validation and human-in-the-loop review.' },
  { title: 'Voice & Task Agents', text: 'Multi-turn voice assistants that take real actions through APIs, with fallbacks and human hand-off.' },
  { title: 'LLM Serving on GPUs', text: 'Private and local models on vLLM, Ollama and NVIDIA NIM, benchmarked for latency, quality and cost.' },
  { title: 'APIs & Edge AI', text: 'FastAPI services, Docker deployments and on-device computer vision on Raspberry Pi with TPU acceleration.' },
]
