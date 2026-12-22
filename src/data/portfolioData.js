// Centralized Portfolio Configuration for Tushar Yadav — Applied AI Engineer
export const portfolioData = {
  personal: {
    name: "Tushar Yadav",
    shortName: "TUSHAR YADAV",
    title: "AI Associate, Founder's Office",
    professionalTitle: "Applied AI Engineer",
    location: "Gurugram, India",
    email: "tusharyadav61900@gmail.com",
    phone: "8826610864",
    phoneFormatted: "+91 88266 10864",
    linkedin: "https://linkedin.com/in/tushar-yadav-ai",
    github: "https://github.com/Tushar01yadav",
    resumeUrl: "/Tushar_Yadav_resume.pdf",
    summary: "Applied AI engineer building and shipping RAG, multi-model, and cloud systems from idea to production.",
    targetOpportunities: [
      "Applied AI Engineer",
      "LLM Engineer",
      "Generative AI Engineer",
      "AI Solutions Engineer",
      "AI Platform Engineer",
      "AI Product Engineer",
      "AI Engineer",
      "AI Systems & RAG Engineer"
    ],
    workPreferences: "Remote, hybrid, or onsite"
  },

  positioning: {
    primaryHeadline: "Building reliable AI products for real teams.",
    supportingHeadline: "RAG, model orchestration, evaluation, and production systems.",
    introduction: "Applied AI engineer at COG Culture. I build AI products from idea to production, then improve retrieval, grounding, security, reliability, and cost.",
    ctas: {
      primary: "Explore My Projects",
      secondary: "Download Resume",
      third: "Contact Me"
    }
  },

  about: {
    title: "About Me",
    narrative: [
      "Applied AI engineer at COG Culture, building RAG and multi-model products from idea to production.",
      "I focus on retrieval quality, grounding, access control, API reliability, and evaluation."
    ],
    finalPositioning: "I build AI products, measure their quality, and improve them when they fail."
  },

  experience: [
    {
      company: "COG Culture Pvt. Ltd.",
      title: "AI Associate, Founder's Office",
      period: "Sep 2025 – Present",
      startDate: "2025-09",
      note: "AI Intern Sep – Dec 2025; AI Associate from Jan 2026",
      stages: [
        { role: "AI Intern", period: "Sep 2025 – Dec 2025", start: "2025-09", end: "2025-12" },
        { role: "AI Associate, Founder's Office", period: "Jan 2026 – Present", start: "2026-01", end: null, tag: "Promoted", current: true }
      ],
      type: "Full-Time (Promoted from Intern)",
      current: true,
      location: "Gurugram, India",
      bullets: [
        "Own AI products from idea to production; shipped tools now used across 4–5+ teams.",
        "Shipped flagship AI Copywriting Platform in production at ~25M tokens/month.",
        "Engineered multi-LLM engine running one prompt across GPT, Claude and Gemini so teams can lock the best model per brand; 175+ prompt templates.",
        "Cut batch latency ~5x (350s → 70s) with async processing; N+1 fixes took a key endpoint from 81 queries to 1.",
        "Security audit: fixed payment-flow flaws (idempotency bypass, IDOR) and restored real-time AI cost tracking that was logging $0.",
        "Run market research, competitor analysis and benchmarking to shape AI product scope and founder's office strategy."
      ],
      technologies: [
        "RAG Systems",
        "Pinecone",
        "pgvector",
        "Vector Embeddings",
        "LangChain",
        "LlamaIndex",
        "Claude",
        "GPT-4o",
        "Gemini",
        "Mistral AI",
        "DeepSeek",
        "Hugging Face",
        "Python",
        "FastAPI",
        "PostgreSQL",
        "Redis",
        "Celery",
        "React",
        "Docker",
        "GCP",
        "n8n",
        "Gmail API",
        "Google Meet API",
        "Google Sheets API",
        "Google Drive API"
      ]
    },
    {
      company: "Intrainz Innovation Pvt. Ltd.",
      title: "Machine Learning Trainee",
      period: "Jul 2024 – Aug 2024",
      type: "Trainee / Internship",
      current: false,
      location: "Remote / India",
      bullets: [
        "Built a real-time online payment fraud detection system with anomaly detection and feature engineering."
      ],
      technologies: ["Python", "Machine Learning", "Anomaly Detection", "Feature Engineering", "Data Modeling"]
    },
    {
      company: "The Northcap University (Azure AI)",
      title: "AI & ML Intern",
      period: "Jun 2024 – Jul 2024",
      type: "Internship",
      current: false,
      location: "Gurugram, India",
      bullets: [
        "Built chatbots using Azure Cognitive Services and Conversational AI."
      ],
      technologies: ["Azure Cognitive Services", "Conversational AI", "Python", "NLP"]
    }
  ],

  projects: [
    {
      name: "AI Copywriting Platform",
      stack: ["Python", "FastAPI", "React", "PostgreSQL", "Redis", "Celery", "Pinecone", "Docker", "GCP"],
      architectureUrl: "/projects/architecture/copyagent",
      repo: "https://github.com/Tushar01yadav",
      bullets: [
        "Built from scratch; in production with 4–5+ teams at ~25M tokens/month.",
        "Scope and positioning shaped by market research and competitor analysis.",
        "RAG brand layer learns a brand's tone and style from its past work and injects it into every prompt.",
        "Multi-LLM engine runs one prompt across GPT, Claude and Gemini so teams can lock the best model per brand; 175+ prompt templates.",
        "Batch latency cut ~5x (350s → 70s) with async processing; N+1 fixes took a key endpoint from 81 queries to 1.",
        "Security audit: fixed payment-flow flaws (idempotency bypass, IDOR) and restored AI cost tracking that was logging $0."
      ]
    },
    {
      name: "LLM Gateway & Multi-Provider Reliability Layer",
      stack: ["Python", "FastAPI", "Asyncio", "Pydantic V2", "SQLite", "SSE", "Groq / Gemini"],
      architectureUrl: "/projects/architecture/llm-gateway",
      repo: "https://github.com/Tushar01yadav/LLM-Gateway",
      bullets: [
        "Reliability layer for LLM applications with model aliases, exponential backoff, and circuit breakers.",
        "Provider capacity management using semaphores and bounded queues preventing saturation.",
        "Real-time token and latency tracking with SQLite persistence and live SSE visualizer streams."
      ]
    },
    {
      name: "RAG Retrieval & Multimodal Cited Q&A System",
      stack: ["Python", "LangChain", "Vector Embeddings", "Semantic Search", "OCR", "Streamlit"],
      architectureUrl: "/projects/architecture/rag",
      repo: "https://github.com/Tushar01yadav/RAG-Based-PDF-Summarizer-QA-Chatbot",
      bullets: [
        "Production-grade PDF summarization and Q&A engine with dense embeddings and semantic retrieval.",
        "Integrated OCR and image-captioning pipeline for scanned documents and technical whitepapers.",
        "Strict citation synthesis ensuring grounded answers with page-level reference attribution."
      ]
    },
    {
      name: "Agency Workflow Automation System (Creative Suite)",
      stack: ["Python", "FastAPI", "Celery", "PostgreSQL + pgvector", "n8n", "LLM APIs", "Docker"],
      architectureUrl: "/projects/architecture/brand-dna",
      repo: "https://github.com/Tushar01yadav/N8N-Project-Telegram-image-generation-bot-with-feedback-loop",
      bullets: [
        "Informed by market research and competitor analysis of how agencies handle feedback and approvals.",
        "Agentic system covering the full agency feedback and approval lifecycle, from brief intake to final delivery.",
        "Async FastAPI + Celery backend; pgvector for agent state and semantic search.",
        "LLMs categorize client revision requests and route each task to the right sub-agent."
      ]
    },
    {
      name: "Kiwi Agentic AI",
      stack: ["Next.js", "React 19", "TypeScript", "Tailwind CSS", "NVIDIA NIM", "SQLite (sql.js)", "OpenAI SDK", "Voice UI"],
      repo: "https://github.com/Tushar01yadav/Kiwi-Agentic-AI-",
      bullets: [
        "Full-stack chat and voice AI workspace powered by 18 curated NVIDIA NIM models including Nemotron, Mistral Large 4, Kimi K3.1 Pro, and vision models.",
        "Reasoning-effort controls, expandable trace inspection, text-to-speech playback, and dark/light theme support.",
        "Document & file attachment parsing (PDF, DOCX, XLSX) and persistent conversation history backed by SQLite (sql.js)."
      ]
    },
    {
      name: "Lead Generation & Outreach Automation Agent",
      stack: ["Python", "Selenium/Playwright", "LLMs", "Apollo API", "FastAPI"],
      repo: "https://github.com/Tushar01yadav/Lead-Generation-Agent-Automation",
      bullets: [
        "Automated startup funding discovery, investor qualification, and LinkedIn enrichment cutting manual effort by 95%.",
        "Bulk personalized outreach with industry templates and a from-scratch tracker for opens, replies, and bounces."
      ]
    }
  ],

  education: [
    {
      institution: "The Northcap University",
      degree: "B.Tech, Computer Science (AI & ML)",
      period: "2021 – 2025",
      location: "Gurugram, India"
    }
  ],

  certifications: [
    { 
      name: "Microsoft Certified: Azure AI Fundamentals (AI-900)", 
      issuer: "Microsoft",
      year: "2024" 
    }
  ],

  philosophy: {
    heading: "I Engineer Beyond the Prompt.",
    principles: [
      "A convincing AI answer is not necessarily a correct answer.",
      "Retrieval and generation must be debugged separately.",
      "AI quality requires evaluation, not just demonstrations.",
      "Data isolation and authorization belong in the architecture.",
      "Model selection involves quality, latency, reliability, and cost.",
      "AI products should solve real problems, not just showcase models.",
      "Engineering decisions should be grounded in observable behavior and evidence."
    ]
  },

  contact: {
    heading: "Have an AI Problem Worth Solving?",
    subheading: "Open to applied AI engineering roles focused on reliable, measurable production systems."
  }
}
