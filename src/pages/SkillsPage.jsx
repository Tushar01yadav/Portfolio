import React, { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { 
  ArrowLeft, 
  Search, 
  Layers, 
  Database, 
  Server, 
  Layout, 
  Cloud, 
  Cpu,
  CheckCircle2, 
  ArrowUpRight,
  ShieldCheck
} from 'lucide-react'
import Navbar from '../components/Navbar'
import Contact from '../components/Contact'
import PortfolioFooter from '../components/PortfolioFooter'

// 22 Technologies with Foundation Models placed at the VERY END
export const categorizedSkills = [
  {
    category: "RAG & Vector Retrieval Systems",
    categoryDescription: "End-to-end retrieval pipelines, semantic indexing, metadata isolation, and anti-hallucination verification guardrails.",
    items: [
      {
        id: "pinecone",
        name: "Pinecone",
        provider: "Vector DB",
        logo: "/logos/pinecone.svg",
        categoryTag: "RAG & Vectors",
        level: "Production Core",
        description: "Managed vector database powering multi-tenant RAG search. Configured isolated tenant namespaces, metadata filtering, and sub-50ms approximate nearest neighbor (ANN) retrieval.",
        competencies: ["Namespaces & Scoping", "Metadata Filtering", "Hybrid Search", "Cosine Similarity"]
      },
      {
        id: "rag",
        name: "RAG Systems",
        provider: "Architecture",
        logo: "/logos/rag.svg",
        categoryTag: "RAG & Vectors",
        level: "Production Core",
        description: "Holistic grounding and retrieval architecture. Built end-to-end pipelines separating retrieval failures from generation failures, with source citation synthesis to prevent unsupported brand claims.",
        competencies: ["Semantic Chunking", "Cross-Encoder Rerank", "Context Assembly", "Source Citations", "Anti-Hallucination"]
      },
      {
        id: "langchain",
        name: "LangChain",
        provider: "AI Agents",
        logo: "/logos/langchain.svg",
        categoryTag: "RAG & Vectors",
        level: "Production Tier",
        description: "Chaining framework for document parsing, conversational memory buffers, and agentic state machines with external tool invocation.",
        competencies: ["LCEL", "Document Loaders", "Memory Management", "Tool Chains"]
      },
      {
        id: "llamaindex",
        name: "LlamaIndex",
        provider: "RAG Framework",
        logo: "/logos/llamaindex.svg",
        categoryTag: "RAG & Vectors",
        level: "Production Tier",
        description: "Data indexing framework for complex unstructured documents. Utilized for hierarchical document chunking, node parsing, and structured extraction from corporate collateral.",
        competencies: ["VectorStoreIndex", "Node Parsers", "Router Query Engines", "Hierarchical Chunking"]
      }
    ]
  },
  {
    category: "Backend Systems & Data Engineering",
    categoryDescription: "Async high-concurrency microservices, real-time SSE token streaming, distributed queues, and relational data persistence.",
    items: [
      {
        id: "python",
        name: "Python",
        provider: "Core Language",
        logo: "/logos/python.svg",
        categoryTag: "Backend & Data",
        level: "Primary Language",
        description: "Foundation language for all AI application backends, evaluation scripts, and async workers. Heavy use of AsyncIO, Pydantic V2, typing, and concurrent processing.",
        competencies: ["AsyncIO & Concurrency", "Pydantic V2", "Type Annotations", "Multi-Threading", "Benchmarking"]
      },
      {
        id: "fastapi",
        name: "FastAPI",
        provider: "Async REST",
        logo: "/logos/fastapi.svg",
        categoryTag: "Backend & Data",
        level: "Production Core",
        description: "Async REST backend for the AI Copywriting Platform and RAG Evaluation Console, with SSE streaming, dependency injection, and JWT authentication.",
        competencies: ["SSE Token Streaming", "Async Endpoints", "RBAC Auth", "Dependency Injection", "OpenAPI"]
      },
      {
        id: "redis",
        name: "Redis",
        provider: "Caching & Queues",
        logo: "/logos/redis.svg",
        categoryTag: "Backend & Data",
        level: "Production Core",
        description: "Distributed semantic caching layer and task queuing. Cached frequent vector lookups, slashed repeated query latency down to sub-120ms, and implemented token bucket rate limiting.",
        competencies: ["Semantic Response Cache", "Background Task Queues", "Rate Limiting", "Session State"]
      },
      {
        id: "postgresql",
        name: "PostgreSQL",
        provider: "Relational & pgvector",
        logo: "/logos/postgresql.svg",
        categoryTag: "Backend & Data",
        level: "Production Core",
        description: "Production transactional database storing users, projects, brand metadata, and usage telemetry. Integrated pgvector extension for local vector search alongside structured relational queries.",
        competencies: ["pgvector Extension", "SQLAlchemy / SQLModel", "Row-Level Security (RLS)", "ACID Compliance"]
      }
    ]
  },
  {
    category: "Frontend Architecture & Web Interfaces",
    categoryDescription: "Modern interactive user interfaces, real-time streaming states, responsive layouts, and production client applications.",
    items: [
      {
        id: "react",
        name: "React",
        provider: "Frontend",
        logo: "/logos/react.svg",
        categoryTag: "Frontend & Web",
        level: "Production Core",
        description: "Core frontend library for reactive user experiences. Built complex dynamic forms, live streaming chat interfaces, draggable direct transform components, and dashboard consoles.",
        competencies: ["React 18", "Streaming Token Hooks", "Custom Hooks & State", "Component Modularity"]
      },
      {
        id: "nextjs",
        name: "Next.js",
        provider: "Full-Stack",
        logo: "/logos/nextjs.svg",
        categoryTag: "Frontend & Web",
        level: "Production Tier",
        description: "Full-stack SSR and route architecture for high-performance AI web applications. Server Actions, API route handlers, and SEO-optimized client delivery.",
        competencies: ["App Router", "Server Components (RSC)", "Route Handlers", "Static & Dynamic"]
      },
      {
        id: "html5",
        name: "HTML5",
        provider: "Web Standards",
        logo: "/logos/html5.svg",
        categoryTag: "Frontend & Web",
        level: "Production Core",
        description: "Semantic document structuring, accessible forms, structured ARIA roles, and high-performance canvas integrations.",
        competencies: ["Semantic Markup", "Accessibility (a11y)", "Canvas & SVG", "DOM Architecture"]
      },
      {
        id: "css3",
        name: "CSS3",
        provider: "Modern Styling",
        logo: "/logos/css3.svg",
        categoryTag: "Frontend & Web",
        level: "Production Core",
        description: "Tailwind CSS design systems, 3D perspective camera matrix transforms, smooth spring transitions, and responsive mobile-first layouts.",
        competencies: ["Tailwind CSS", "3D Transforms", "Fluid Typography", "Keyframe Animations"]
      }
    ]
  },
  {
    category: "Cloud Infrastructure & Autonomous Workflows",
    categoryDescription: "Containerization, cloud deployment, OAuth integrations, and multi-step workflow pipelines.",
    items: [
      {
        id: "docker",
        name: "Docker",
        provider: "Containers",
        logo: "/logos/docker.svg",
        categoryTag: "Cloud & Workflows",
        level: "Production Core",
        description: "Multi-stage Docker builds for packaging FastAPI backends, worker processes, and evaluation environments into lean, secure container images.",
        competencies: ["Multi-Stage Builds", "Docker Compose", "Container Security", "Minimal Alpine Images"]
      },
      {
        id: "gcp",
        name: "Google Cloud",
        provider: "Cloud Infra",
        logo: "/logos/gcp.svg",
        categoryTag: "Cloud & Workflows",
        level: "Production Core",
        description: "Cloud infrastructure deployment and operations. Hosted microservices on Cloud Run, managed storage buckets on GCS, and secured API keys with Secret Manager.",
        competencies: ["Cloud Run", "Google Cloud Storage", "Artifact Registry", "Secret Manager & IAM"]
      },
      {
        id: "gmail",
        name: "Gmail API",
        provider: "Google API",
        logo: "/logos/gmail.svg",
        categoryTag: "Cloud & Workflows",
        level: "Production Tier",
        description: "Enterprise email automation pipeline. Configured OAuth2 authentication, automated thread monitoring, and personalized outbound communication flows.",
        competencies: ["OAuth2 Flow", "Thread Monitoring", "Automated Drafting", "Batch Delivery"]
      },
      {
        id: "google-meet",
        name: "Google Meet API",
        provider: "Google API",
        logo: "/logos/google-meet.svg",
        categoryTag: "Cloud & Workflows",
        level: "Production Tier",
        description: "Automated meeting orchestration and scheduling integrations. Programmatically generated Meet spaces, synced calendar invites, and wired post-meeting workflows.",
        competencies: ["Space Provisioning", "Calendar Sync", "OAuth2 Scopes", "Meeting Automation"]
      },
      {
        id: "google-sheets",
        name: "Google Sheets API",
        provider: "Google API",
        logo: "/logos/google-sheets.svg",
        categoryTag: "Cloud & Workflows",
        level: "Production Tier",
        description: "Structured spreadsheet automation for ops and lead pipelines. Programmatically appended rows, synced live statuses, and built automated reporting feeds.",
        competencies: ["Batch Read / Write", "Live Status Sync", "Lead Tracking", "Service Accounts"]
      },
      {
        id: "google-drive",
        name: "Google Drive API",
        provider: "Google API",
        logo: "/logos/google-drive.svg",
        categoryTag: "Cloud & Workflows",
        level: "Production Tier",
        description: "Document ingestion and asset pipeline automation. Managed file uploads, shared folder permissions, and automated content retrieval for RAG and n8n workflows.",
        competencies: ["File Ingestion", "Folder Permissions", "Webhook Watches", "RAG Document Sync"]
      },
      {
        id: "n8n",
        name: "n8n",
        provider: "Workflow Orchestration",
        logo: "/logos/n8n.svg",
        categoryTag: "Cloud & Workflows",
        level: "Production Tier",
        description: "Autonomous node-based workflow orchestration. Connected webhooks, scheduled cron jobs, Telegram alerts, and Google Drive pipelines for automated lead operations.",
        competencies: ["Autonomous Webhooks", "Node Logic & Branching", "Telegram / Email Alerts", "Error Fallbacks"]
      }
    ]
  },
  {
    category: "Foundation Models & LLM Providers",
    categoryDescription: "Multi-model orchestration, reasoning, structured JSON enforcement, and model routing across leading frontier APIs.",
    items: [
      {
        id: "claude",
        name: "Claude",
        provider: "Anthropic",
        logo: "/logos/claude.svg",
        categoryTag: "Foundation Models",
        level: "Production Core",
        description: "Primary model for complex analytical tasks, structured Brand DNA synthesis, and rigorous prompt following. Integrated Claude 3.5 Sonnet across conversational workflows with prompt versioning and token budget controls.",
        competencies: ["Claude 3.5 Sonnet", "Structured Outputs", "Prompt Versioning", "Artifact Synthesis", "Prompt Caching"]
      },
      {
        id: "chatgpt",
        name: "ChatGPT / GPT-4o",
        provider: "OpenAI",
        logo: "/logos/chatgpt.svg",
        categoryTag: "Foundation Models",
        level: "Production Core",
        description: "High-throughput generation engine powering 175+ structured prompt templates in AI Copywriting Platform. Implemented Pydantic-enforced JSON mode, function calling for agentic tooling, and token usage tracking.",
        competencies: ["GPT-4o & GPT-4o-mini", "Strict JSON Schema", "Function Calling", "Embeddings (text-embedding-3)", "Rate-Limit Handlers"]
      },
      {
        id: "gemini",
        name: "Gemini",
        provider: "Google",
        logo: "/logos/gemini.svg",
        categoryTag: "Foundation Models",
        level: "Production Core",
        description: "Long-context retrieval and multimodal document processing. Leveraged Gemini 1.5 Pro and Flash for large-document brand research and multi-page reference material ingestion.",
        competencies: ["Gemini 1.5 Pro & Flash", "Long-Context Parsing", "Multimodal Grounding", "Google AI Studio SDK", "Cost Optimization"]
      },
      {
        id: "mistral",
        name: "Mistral AI",
        provider: "Foundation",
        logo: "/logos/mistral.svg",
        categoryTag: "Foundation Models",
        level: "Production Tier",
        description: "Cost-effective open-weights and API inference. Deployed Mistral Large and Mixtral Mixture-of-Experts for high-speed triage, categorization, and domain-specific copywriting tasks.",
        competencies: ["Mixture of Experts (MoE)", "Mistral Large", "Open Weights", "Low-Latency Classification"]
      },
      {
        id: "deepseek",
        name: "DeepSeek",
        provider: "Reasoning",
        logo: "/logos/deepseek.svg",
        categoryTag: "Foundation Models",
        level: "Advanced Evaluation",
        description: "Mathematical and chain-of-thought logic verification. Utilized DeepSeek-R1 reasoning models for automated code verification, test synthesis, and multi-step reasoning evaluations.",
        competencies: ["DeepSeek-R1", "Reasoning Tokens", "Chain-of-Thought (CoT)", "Evaluation Benchmarking"]
      },
      {
        id: "huggingface",
        name: "Hugging Face",
        provider: "Hub & Transformers",
        logo: "/logos/huggingface.svg",
        categoryTag: "Foundation Models",
        level: "Production Tier",
        description: "Open-source ecosystem for embedding model selection, tokenizer alignment, sentence transformers, and offline evaluation datasets.",
        competencies: ["SentenceTransformers", "Hugging Face Hub", "Tokenizer Calibration", "Custom Embeddings"]
      }
    ]
  }
]

export default function SkillsPage() {
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [viewMode, setViewMode] = useState("list") // 'list' | 'table'
  const [approachSet, setApproachSet] = useState(0)

  // Filter skills based on selected category and search query
  const filteredCategories = useMemo(() => {
    return categorizedSkills.map(group => {
      const matchesCategory = 
        selectedCategory === "all" || 
        group.category.toLowerCase().includes(selectedCategory.toLowerCase()) ||
        group.items.some(i => i.categoryTag.toLowerCase().includes(selectedCategory.toLowerCase()))

      if (!matchesCategory) return null

      const query = searchQuery.trim().toLowerCase()
      const filteredItems = group.items.filter(item => {
        if (!query) return true
        return (
          item.name.toLowerCase().includes(query) ||
          item.provider.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query) ||
          item.competencies.some(c => c.toLowerCase().includes(query))
        )
      })

      if (filteredItems.length === 0) return null

      return {
        ...group,
        items: filteredItems
      }
    }).filter(Boolean)
  }, [selectedCategory, searchQuery])

  // Total count of matching skills
  const totalCount = useMemo(() => {
    return filteredCategories.reduce((acc, cat) => acc + cat.items.length, 0)
  }, [filteredCategories])

  // Filter Categories Pills with Foundation Models at the end
  const filterPills = [
    { id: "all", label: "All Technologies (22)" },
    { id: "rag", label: "RAG & Vectors (4)" },
    { id: "backend", label: "Backend & Data (4)" },
    { id: "frontend", label: "Frontend & Web (4)" },
    { id: "cloud", label: "Cloud & Workflows (4)" },
    { id: "foundation", label: "Foundation Models (6)" },
  ]

  // 4 Disciplines of the Engineering Approach
  const engineeringPrinciples = [
    {
      number: "01",
      title: "Grounding Over Speculation",
      summary: "Deterministic software must govern probabilistic models.",
      detail: "In enterprise AI, a polite hallucination is a catastrophic failure. I engineer strict retrieval guardrails, citation verification pipelines, and confidence thresholds so models state 'insufficient evidence' rather than fabricating unsupported claims."
    },
    {
      number: "02",
      title: "Continuous & Rigorous Evaluation",
      summary: "Eyeballing 5 sample prompts is not engineering.",
      detail: "I implement automated evaluation suites tracking Recall@K, Context Precision, Faithfulness, and Answer Relevance. Every prompt adjustment or model swap is benchmarked against regression datasets before hitting production."
    },
    {
      number: "03",
      title: "Fault-Tolerant System Design",
      summary: "External AI APIs will spike, throttle, and fail.",
      detail: "Production AI systems must handle provider downtime and rate limits. I use fallback chains, rate limiting, idempotent queues, and clear failure states."
    },
    {
      number: "04",
      title: "Multi-Tenant Data Isolation & RBAC",
      summary: "Enterprise data must never leak across organizational boundaries.",
      detail: "Security cannot be an afterthought in LLM apps. I implement tenant-scoped vector indexing, row-level database access control, and token-restricted tool permissions ensuring that proprietary enterprise data remains strictly compartmentalized."
    }
  ]

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#111215] selection:bg-[#111215] selection:text-white">
      {/* Dynamic Navbar */}
      <Navbar activeSection="skills" />

      {/* Main Container - Compact refined sizing */}
      <main className="pt-24 sm:pt-28 pb-16">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10">
          
          {/* Breadcrumb & Back to Home */}
          <div className="mb-4 flex items-center justify-between">
            <Link 
              to="/" 
              className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-widest uppercase text-neutral-500 hover:text-black transition-colors group"
            >
              <ArrowLeft size={13} className="group-hover:-translate-x-1 transition-transform" />
              <span>Back to Overview</span>
            </Link>
          </div>

          {/* Editorial Header - Sized Down */}
          <div className="pb-6 border-b border-black/[0.06] mb-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div>
                <h1 className="font-editorial text-3xl sm:text-4xl lg:text-[42px] text-[#111215] font-normal tracking-tight">
                  AI Engineering Stack &amp; Skills
                </h1>
              </div>
              <p className="text-xs sm:text-[13px] text-neutral-500 max-w-lg font-normal leading-relaxed">
                The full 22-technology ecosystem deployed across production applications, organized from RAG retrieval and backend services to foundation model APIs.
              </p>
            </div>
          </div>

          {/* Filter Bar & Search Controls - Sized Down */}
          <div className="bg-white rounded-2xl p-3 sm:p-4 border border-neutral-200/80 shadow-2xs mb-6 flex flex-col md:flex-row md:items-center justify-between gap-3">
            
            {/* Search Input */}
            <div className="relative flex-1 max-w-sm">
              <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
              <input
                type="text"
                placeholder="Search skills, models, tools..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#FAF9F6] border border-neutral-200/80 rounded-xl pl-9 pr-4 py-2 text-xs text-[#111215] placeholder-neutral-400 focus:outline-none focus:border-black/50 transition-colors"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[11px] text-neutral-400 hover:text-black cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>

            {/* View Mode Toggle */}
            <div className="flex items-center gap-1.5 self-end md:self-auto">
              <span className="text-[10px] font-bold tracking-wider uppercase text-neutral-400 mr-1 hidden sm:inline">
                View:
              </span>
              <button
                onClick={() => setViewMode("list")}
                className={`px-3 py-1 rounded-lg text-[11px] font-bold tracking-wider uppercase transition-colors cursor-pointer ${
                  viewMode === "list" 
                    ? "bg-[#111215] text-white" 
                    : "bg-neutral-100 text-neutral-600 hover:text-black"
                }`}
              >
                Detailed List
              </button>
              <button
                onClick={() => setViewMode("table")}
                className={`px-3 py-1 rounded-lg text-[11px] font-bold tracking-wider uppercase transition-colors cursor-pointer ${
                  viewMode === "table" 
                    ? "bg-[#111215] text-white" 
                    : "bg-neutral-100 text-neutral-600 hover:text-black"
                }`}
              >
                Directory Table
              </button>
            </div>
          </div>

          {/* Category Filter Pills - Compact */}
          <div className="flex flex-wrap gap-1.5 mb-8">
            {filterPills.map((pill) => {
              const isActive = selectedCategory === pill.id
              return (
                <button
                  key={pill.id}
                  onClick={() => setSelectedCategory(pill.id)}
                  className={`px-3.5 py-1.5 rounded-full text-[11px] font-bold tracking-wider uppercase transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "bg-[#111215] text-white shadow-2xs"
                      : "bg-white border border-neutral-200/80 text-neutral-600 hover:text-black hover:border-neutral-400"
                  }`}
                >
                  {pill.label}
                </button>
              )
            })}
          </div>

          {/* Results Summary */}
          {searchQuery && (
            <p className="text-[11px] text-neutral-500 mb-6 font-medium">
              Showing {totalCount} technologies matching <span className="text-black font-bold">"{searchQuery}"</span>
            </p>
          )}

          {/* CATEGORIZED SKILLS DISPLAY */}
          {filteredCategories.length === 0 ? (
            <div className="py-16 text-center bg-white rounded-2xl border border-neutral-200">
              <p className="text-sm text-neutral-500 mb-3">No technologies matched your filter criteria.</p>
              <button
                onClick={() => { setSelectedCategory("all"); setSearchQuery("") }}
                className="px-4 py-1.5 rounded-full bg-[#111215] text-white text-[11px] font-bold uppercase tracking-wider"
              >
                Reset Filters
              </button>
            </div>
          ) : viewMode === "list" ? (
            /* 1. DETAILED CATEGORIZED LIST VIEW - Refined Compact Size */
            <div className="space-y-10">
              {filteredCategories.map((group, groupIdx) => (
                <section key={groupIdx} className="scroll-mt-24">
                  {/* Category Header */}
                  <div className="pb-2.5 mb-4 border-b border-black/[0.06] flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                    <div>
                      <h2 className="font-editorial text-xl sm:text-2xl text-[#111215] font-normal tracking-tight">
                        {group.category}
                      </h2>
                      <p className="text-[11px] sm:text-xs text-neutral-500 mt-0.5">
                        {group.categoryDescription}
                      </p>
                    </div>
                    <span className="font-mono text-[10px] text-neutral-400 shrink-0">
                      {group.items.length} {group.items.length === 1 ? 'Technology' : 'Technologies'}
                    </span>
                  </div>

                  {/* List Form Rows - Compact Padding & Font Sizes */}
                  <div className="grid grid-cols-1 gap-2.5">
                    {group.items.map((item) => (
                      <div
                        key={item.id}
                        className="bg-white rounded-xl p-3.5 sm:p-4 border border-neutral-200/80 hover:border-neutral-300 shadow-2xs hover:shadow-xs transition-all duration-150 flex flex-col lg:flex-row lg:items-center justify-between gap-4 group"
                      >
                        {/* Left: Logo & Identity */}
                        <div className="flex items-center gap-3 sm:gap-4 min-w-[210px] shrink-0">
                          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-neutral-50 border border-neutral-200/60 p-1.5 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-200">
                            <img
                              src={item.logo}
                              alt={item.name}
                              className="w-full h-full object-contain logo-silhouette-shadow pointer-events-none select-none"
                              loading="lazy"
                            />
                          </div>

                          <div>
                            <div className="flex items-center gap-1.5">
                              <h3 className="font-editorial text-base sm:text-lg text-[#111215] font-normal tracking-tight">
                                {item.name}
                              </h3>
                              <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-neutral-100 text-neutral-600 uppercase">
                                {item.provider}
                              </span>
                            </div>
                            <span className="text-[9.5px] font-semibold text-neutral-400 tracking-wider uppercase block mt-0.5">
                              {item.level}
                            </span>
                          </div>
                        </div>

                        {/* Middle: Production Context & Application */}
                        <div className="flex-1 lg:px-3">
                          <p className="text-xs text-neutral-600 leading-relaxed font-normal">
                            {item.description}
                          </p>
                        </div>

                        {/* Right: Competency Tags */}
                        <div className="flex flex-wrap lg:justify-end gap-1 max-w-xs shrink-0">
                          {item.competencies.map((comp, cIdx) => (
                            <span
                              key={cIdx}
                              className="text-[9.5px] sm:text-[10px] font-mono px-2 py-0.5 rounded-md bg-[#FAF9F6] border border-neutral-200/70 text-neutral-600"
                            >
                              {comp}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          ) : (
            /* 2. DIRECTORY TABLE VIEW - Compact */
            <div className="bg-white rounded-2xl border border-neutral-200/90 shadow-2xs overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-neutral-200 bg-neutral-50/70 text-[10px] font-bold tracking-widest uppercase text-neutral-500">
                      <th className="py-3 px-5">Technology</th>
                      <th className="py-3 px-5">Category</th>
                      <th className="py-3 px-5">Production Role &amp; Application</th>
                      <th className="py-3 px-5">Core Competencies</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100 text-xs">
                    {filteredCategories.flatMap(group => 
                      group.items.map(item => (
                        <tr key={item.id} className="hover:bg-neutral-50/50 transition-colors">
                          <td className="py-3 px-5">
                            <div className="flex items-center gap-2.5">
                              <img src={item.logo} alt={item.name} className="w-5 h-5 object-contain" />
                              <span className="font-editorial text-xs font-semibold text-[#111215]">{item.name}</span>
                              <span className="text-[9px] font-mono text-neutral-400 uppercase">({item.provider})</span>
                            </div>
                          </td>
                          <td className="py-3 px-5 text-neutral-500 font-medium whitespace-nowrap text-[11px]">
                            {item.categoryTag}
                          </td>
                          <td className="py-3 px-5 text-neutral-600 max-w-md leading-relaxed text-[11px]">
                            {item.description}
                          </td>
                          <td className="py-3 px-5">
                            <div className="flex flex-wrap gap-1 max-w-xs">
                              {item.competencies.slice(0, 3).map((comp, idx) => (
                                <span key={idx} className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-neutral-100 text-neutral-600">
                                  {comp}
                                </span>
                              ))}
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 3. THE ENGINEERING APPROACH & PHILOSOPHY - Compact */}
          <div className="mt-16 pt-12 border-t border-black/[0.06]">
            <div className="mb-6">
              <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-neutral-400 block mb-1.5">
                03 / SYSTEMATIC METHODOLOGY
              </span>
              <h2 className="font-editorial text-2xl sm:text-3xl text-[#111215] font-normal tracking-tight">
                The Engineering Approach &amp; Philosophy
              </h2>
              <p className="mt-1 text-xs text-neutral-500 max-w-lg font-normal leading-relaxed">
                How I handle reliability, evaluation, and security in production AI systems.
              </p>
            </div>

            {/* Set of 2 cards based on approachSet */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 transition-all duration-300">
              {engineeringPrinciples.slice(approachSet * 2, approachSet * 2 + 2).map((principle) => (
                <div
                  key={principle.number}
                  className="bg-white p-5 sm:p-6 rounded-2xl border border-neutral-200/90 shadow-2xs flex flex-col justify-between hover:border-neutral-300 transition-all duration-200 group min-h-[220px]"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3 pb-2.5 border-b border-neutral-100">
                      <span className="font-mono text-[11px] font-bold tracking-widest text-neutral-400">
                        {principle.number} / PRINCIPLE
                      </span>
                      <span className="w-1.5 h-1.5 rounded-full bg-neutral-200 group-hover:bg-neutral-900 transition-colors" />
                    </div>

                    <h3 className="font-editorial text-lg sm:text-xl text-[#111215] font-normal tracking-tight mb-1">
                      {principle.title}
                    </h3>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-neutral-500 mb-2.5">
                      {principle.summary}
                    </p>
                    <p className="text-xs text-neutral-600 leading-relaxed font-normal">
                      {principle.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Visual Pagination Dots */}
            <div className="flex items-center justify-center gap-2.5 mt-6 select-none">
              <button
                type="button"
                onClick={() => setApproachSet(0)}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  approachSet === 0
                    ? 'w-7 bg-[#111215] shadow-xs'
                    : 'w-2 bg-neutral-300 hover:bg-neutral-500'
                }`}
                aria-label="Set 1"
              />
              <button
                type="button"
                onClick={() => setApproachSet(1)}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  approachSet === 1
                    ? 'w-7 bg-[#111215] shadow-xs'
                    : 'w-2 bg-neutral-300 hover:bg-neutral-500'
                }`}
                aria-label="Set 2"
              />
            </div>
          </div>

          {/* Bottom Navigation Link to Experience Page */}
          <div className="mt-14 p-6 sm:p-8 rounded-2xl bg-white border border-neutral-200 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-2xs">
            <div>
              <span className="text-[9.5px] font-bold tracking-widest uppercase text-neutral-400 block mb-0.5">
                NEXT SECTION
              </span>
              <h3 className="font-editorial text-xl sm:text-2xl text-[#111215]">
                Professional Experience
              </h3>
              <p className="text-xs text-neutral-500 mt-0.5 max-w-md">
                Internship and full-time professional engineering roles and production systems.
              </p>
            </div>
            <Link
              to="/experience"
              className="px-5 py-2.5 rounded-full bg-[#111215] text-white text-xs font-bold tracking-widest uppercase hover:bg-neutral-800 transition-colors flex items-center gap-2 shrink-0 group cursor-pointer"
            >
              <span>View Experience</span>
              <ArrowUpRight size={13} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </div>

        </div>
      </main>

      {/* Contact & Footer */}
      <Contact />
      <PortfolioFooter />
    </div>
  )
}
