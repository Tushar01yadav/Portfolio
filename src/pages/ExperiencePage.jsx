import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { 
  ArrowLeft, 
  Briefcase, 
  Calendar, 
  MapPin, 
  ArrowUpRight, 
  CheckCircle2, 
  Building2,
  GraduationCap,
  Award,
  Zap,
  Workflow
} from 'lucide-react'
import Navbar from '../components/Navbar'
import Contact from '../components/Contact'
import PortfolioFooter from '../components/PortfolioFooter'
import { portfolioData } from '../data/portfolioData'

// Comprehensive official logo mapping for profile-like circular avatars
const TECH_LOGO_MAP = {
  // Languages & Core
  "Python": "/logos/python.svg",
  "FastAPI": "/logos/fastapi.svg",
  "Asyncio": "/logos/python.svg",
  "Pydantic V2": "/logos/python.svg",
  "SSE": "/logos/fastapi.svg",
  "Streamlit": "/logos/python.svg",
  "React": "/logos/react.svg",
  "React 19": "/logos/react.svg",
  "Next.js": "/logos/nextjs.svg",
  "TypeScript": "/logos/typescript.svg",
  "Tailwind CSS": "/logos/tailwindcss.svg",
  "HTML5": "/logos/html5.svg",
  "CSS3": "/logos/css3.svg",
  
  // Databases, Caching & Queues
  "PostgreSQL": "/logos/postgresql.svg",
  "PostgreSQL + pgvector": "/logos/postgresql.svg",
  "pgvector": "/logos/postgresql.svg",
  "SQLite": "/logos/sqlite.svg",
  "SQLite (sql.js)": "/logos/sqlite.svg",
  "Redis": "/logos/redis.svg",
  "Celery": "/logos/celery.svg",
  "Pinecone": "/logos/pinecone.svg",
  "Vector Embeddings": "/logos/pinecone.svg",
  
  // Cloud & Infrastructure
  "Docker": "/logos/docker.svg",
  "GCP": "/logos/gcp.svg",
  "Google Cloud": "/logos/gcp.svg",
  "Azure": "/logos/azure.svg",
  "Azure Cognitive Services": "/logos/azure.svg",
  "Git": "/logos/docker.svg",
  
  // AI Models & Orchestration
  "Claude 3.5": "/logos/claude.svg",
  "Claude": "/logos/claude.svg",
  "GPT-4o": "/logos/chatgpt.svg",
  "GPT": "/logos/chatgpt.svg",
  "OpenAI SDK": "/logos/chatgpt.svg",
  "Gemini": "/logos/gemini.svg",
  "Groq / Gemini": "/logos/gemini.svg",
  "NVIDIA NIM": "/logos/nvidia.svg",
  "DeepSeek": "/logos/deepseek.svg",
  "Mistral AI": "/logos/mistral.svg",
  "Hugging Face": "/logos/huggingface.svg",
  "LLM APIs": "/logos/chatgpt.svg",
  "LLMs": "/logos/chatgpt.svg",
  "RAG Systems": "/logos/rag.svg",
  "RAG": "/logos/rag.svg",
  "Semantic Search": "/logos/rag.svg",
  "OCR": "/logos/rag.svg",
  "Voice UI": "/logos/voice-ui.svg",
  "LangChain": "/logos/langchain.svg",
  "LlamaIndex": "/logos/llamaindex.svg",
  
  // Automations & Scraping
  "n8n": "/logos/n8n.svg",
  "Gmail API": "/logos/gmail.svg",
  "Google Meet API": "/logos/google-meet.svg",
  "Google Sheets API": "/logos/google-sheets.svg",
  "Google Drive API": "/logos/google-drive.svg",
  "Apollo API": "/logos/gmail.svg",
  "Selenium/Playwright": "/logos/python.svg",
  
  // Domain Specializations
  "Machine Learning": "/logos/huggingface.svg",
  "Anomaly Detection": "/logos/deepseek.svg",
  "Feature Engineering": "/logos/python.svg",
  "Data Modeling": "/logos/postgresql.svg",
  "Conversational AI": "/logos/claude.svg",
  "NLP": "/logos/rag.svg"
}

// Small circular profile-like badge for tech stack
function TechProfileBadge({ tech }) {
  const logo = TECH_LOGO_MAP[tech]
  return (
    <div 
      className="inline-flex items-center gap-1.5 pl-1 pr-2.5 py-1 rounded-full bg-[#FAF9F6] border border-neutral-200/90 hover:border-neutral-400 hover:bg-white hover:shadow-2xs transition-all duration-150 group cursor-default select-none"
      title={`${tech} utilized in this role`}
    >
      {/* Small circle like a profile avatar */}
      <div className="w-4 h-4 sm:w-[18px] sm:h-[18px] rounded-full bg-white border border-neutral-200/80 p-0.5 flex items-center justify-center shrink-0 shadow-2xs overflow-hidden group-hover:scale-110 transition-transform">
        {logo ? (
          <img 
            src={logo} 
            alt={tech} 
            className="w-full h-full object-contain pointer-events-none select-none" 
            loading="lazy" 
          />
        ) : (
          <span className="text-[7.5px] font-bold text-neutral-600">
            {tech.slice(0, 2).toUpperCase()}
          </span>
        )}
      </div>
      <span className="text-[10px] sm:text-[11px] font-mono text-neutral-800 font-medium tracking-tight">
        {tech}
      </span>
    </div>
  )
}

function formatTenure(startYM, endYM = null) {
  const [sy, sm] = startYM.split('-').map(Number)
  const now = new Date()
  const [ey, em] = endYM ? endYM.split('-').map(Number) : [now.getFullYear(), now.getMonth() + 1]
  const totalMonths = Math.max(1, (ey - sy) * 12 + (em - sm) + 1)
  const years = Math.floor(totalMonths / 12)
  const months = totalMonths % 12
  const parts = []
  if (years > 0) parts.push(`${years} ${years === 1 ? 'yr' : 'yrs'}`)
  if (months > 0) parts.push(`${months} ${months === 1 ? 'mo' : 'mos'}`)
  return parts.join(' ')
}

export default function ExperiencePage() {
  const [filterType, setFilterType] = useState("all") // 'all' | 'fulltime' | 'internship' | 'projects'
  const { personal, experience, projects, education, certifications } = portfolioData

  const fullTimeRoles = experience.filter(e => e.type.includes('Full-Time'))
  const internshipRoles = experience.filter(e => e.type.includes('Internship') || e.type.includes('Trainee'))

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#111215] selection:bg-[#111215] selection:text-white">
      {/* Dynamic Navbar */}
      <Navbar activeSection="experience" />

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

          {/* Editorial Header */}
          <div className="pb-6 border-b border-black/[0.06] mb-8">
            <h1 className="font-editorial text-3xl sm:text-4xl lg:text-[42px] text-[#111215] font-normal tracking-tight">
              Professional Experience
            </h1>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-1.5 mb-8">
            <button
              onClick={() => setFilterType("all")}
              className={`px-3.5 py-1.5 rounded-full text-[11px] font-bold tracking-wider uppercase transition-all duration-200 cursor-pointer ${
                filterType === "all"
                  ? "bg-[#111215] text-white shadow-2xs"
                  : "bg-white border border-neutral-200/80 text-neutral-600 hover:text-black hover:border-neutral-400"
              }`}
            >
              All Experience
            </button>
            <button
              onClick={() => setFilterType("fulltime")}
              className={`px-3.5 py-1.5 rounded-full text-[11px] font-bold tracking-wider uppercase transition-all duration-200 cursor-pointer ${
                filterType === "fulltime"
                  ? "bg-[#111215] text-white shadow-2xs"
                  : "bg-white border border-neutral-200/80 text-neutral-600 hover:text-black hover:border-neutral-400"
              }`}
            >
              Full-Time Role ({fullTimeRoles.length})
            </button>
            <button
              onClick={() => setFilterType("internship")}
              className={`px-3.5 py-1.5 rounded-full text-[11px] font-bold tracking-wider uppercase transition-all duration-200 cursor-pointer ${
                filterType === "internship"
                  ? "bg-[#111215] text-white shadow-2xs"
                  : "bg-white border border-neutral-200/80 text-neutral-600 hover:text-black hover:border-neutral-400"
              }`}
            >
              Internships &amp; Traineeships ({internshipRoles.length})
            </button>
            <button
              onClick={() => setFilterType("projects")}
              className={`px-3.5 py-1.5 rounded-full text-[11px] font-bold tracking-wider uppercase transition-all duration-200 cursor-pointer ${
                filterType === "projects"
                  ? "bg-[#111215] text-white shadow-2xs"
                  : "bg-white border border-neutral-200/80 text-neutral-600 hover:text-black hover:border-neutral-400"
              }`}
            >
              Shipped Production Systems ({projects.length})
            </button>
          </div>

          {/* MAIN EXPERIENCE SECTIONS */}
          <div className="space-y-12">
            
            {/* 1. FULL-TIME EXPERIENCE */}
            {(filterType === "all" || filterType === "fulltime") && (
              <section>
                <div className="pb-3 mb-5 border-b border-black/[0.06] flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Building2 size={16} className="text-neutral-500" />
                    <h2 className="font-editorial text-xl sm:text-2xl text-[#111215] font-normal tracking-tight">
                      Full-Time Professional Experience
                    </h2>
                  </div>
                  <span className="text-[10px] font-mono font-bold tracking-wider uppercase px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/60">
                    Active &bull; Founder's Office
                  </span>
                </div>

                <div className="space-y-4">
                  {fullTimeRoles.map((job, idx) => (
                    <div
                      key={idx}
                      className="bg-white rounded-2xl p-5 sm:p-7 border border-neutral-200/80 shadow-2xs hover:shadow-xs transition-all duration-200"
                    >
                      {/* Job Header */}
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between pb-4 border-b border-neutral-100 gap-3">
                        <div className="flex items-start gap-3.5 sm:gap-4">
                          {job.company.toLowerCase().includes('cog culture') && (
                            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-[#FAF9F6] border border-neutral-200/90 p-2.5 flex items-center justify-center shrink-0 shadow-2xs">
                              <img
                                src="/logos/cogculture-logo.svg"
                                alt="COG Culture logo"
                                className="w-full h-full object-contain"
                              />
                            </div>
                          )}
                          <div>
                            <div className="flex flex-wrap items-center gap-2 mb-1">
                              {job.current && (
                                <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold tracking-wider uppercase px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/70">
                                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                                  Current Role
                                </span>
                              )}
                              <span className="text-[10px] font-mono font-bold text-neutral-400 tracking-wider uppercase">
                                FOUNDER'S OFFICE
                              </span>
                            </div>
                            <h3 className="font-editorial text-2xl sm:text-3xl text-[#111215] font-normal tracking-tight">
                              {job.title}
                            </h3>
                            <p className="text-xs sm:text-sm font-medium text-neutral-800 mt-0.5">
                              {job.company} &bull; <span className="text-neutral-500 font-normal">{job.location}</span>
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-col sm:items-end gap-1.5 font-mono text-[11px] text-neutral-500 shrink-0">
                          <span className="flex items-center gap-1.5 font-bold text-neutral-800">
                            <Calendar size={12} className="text-neutral-400" />
                            {job.period}
                          </span>
                          {job.startDate && (
                            <span className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-wide px-2.5 py-0.5 rounded-full bg-[#111215] text-white">
                              {formatTenure(job.startDate)} total
                            </span>
                          )}
                          <span className="flex items-center gap-1.5 text-neutral-500">
                            <MapPin size={12} className="text-neutral-400" />
                            {job.location}
                          </span>
                        </div>
                      </div>

                      {/* Career Progression Timeline (Internship → Full-Time) */}
                      {job.stages && job.stages.length > 0 && (
                        <div className="mt-4 p-3.5 sm:p-4 rounded-xl bg-[#FAF9F6] border border-neutral-200/70">
                          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                            <span className="text-[9.5px] font-bold tracking-[0.2em] uppercase text-neutral-500">
                              Tenure &amp; Progression (Incl. Internship)
                            </span>
                            {job.startDate && (
                              <span className="text-[10.5px] font-mono font-bold text-[#111215]">
                                {job.period} &bull; {formatTenure(job.startDate)}
                              </span>
                            )}
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {job.stages.map((stage, sIdx) => (
                              <div
                                key={sIdx}
                                className={`relative p-3 rounded-lg border flex items-start gap-2.5 ${
                                  stage.current
                                    ? 'bg-white border-emerald-200/80 shadow-2xs'
                                    : 'bg-white/70 border-neutral-200/70'
                                }`}
                              >
                                <span
                                  className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
                                    stage.current ? 'bg-emerald-500 ring-4 ring-emerald-500/15' : 'bg-neutral-400'
                                  }`}
                                />
                                <div className="min-w-0 flex-1">
                                  <div className="flex flex-wrap items-center gap-1.5">
                                    <span className="text-xs font-bold text-[#111215] tracking-tight">
                                      {stage.role}
                                    </span>
                                    {stage.tag && (
                                      <span className="text-[9px] font-mono font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200/70">
                                        {stage.tag}
                                      </span>
                                    )}
                                  </div>
                                  <p className="text-[11px] font-mono text-neutral-500 mt-0.5">
                                    {stage.period} &bull;{' '}
                                    <span className="font-semibold text-neutral-700">
                                      {formatTenure(stage.start, stage.end)}
                                    </span>
                                  </p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Bullets */}
                      <div className="py-4 space-y-2">
                        <span className="text-[10px] font-bold tracking-widest uppercase text-neutral-400 block mb-2">
                          KEY RESPONSIBILITIES &amp; PRODUCTION DELIVERABLES
                        </span>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                          {job.bullets.map((bullet, bIdx) => (
                            <div
                              key={bIdx}
                              className="p-3.5 rounded-xl bg-[#FAF9F6] border border-neutral-200/60 text-xs text-neutral-700 leading-relaxed font-normal flex items-start gap-2.5"
                            >
                              <CheckCircle2 size={13} className="text-emerald-600 shrink-0 mt-0.5" />
                              <span>{bullet}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Tech Stack with Small Profile-Like Circles */}
                      <div className="pt-4 border-t border-neutral-100">
                        <span className="text-[9.5px] font-bold tracking-widest uppercase text-neutral-400 block mb-2.5">
                          Tech Stack Used in this Profile:
                        </span>
                        <div className="flex flex-wrap items-center gap-2">
                          {job.technologies.map((tech, tIdx) => (
                            <TechProfileBadge key={tIdx} tech={tech} />
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* 2. INTERNSHIPS & TRAINEESHIPS */}
            {(filterType === "all" || filterType === "internship") && (
              <section>
                <div className="pb-3 mb-5 border-b border-black/[0.06] flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <GraduationCap size={16} className="text-neutral-500" />
                    <h2 className="font-editorial text-xl sm:text-2xl text-[#111215] font-normal tracking-tight">
                      Internships &amp; Machine Learning Traineeships
                    </h2>
                  </div>
                  <span className="text-[10px] font-mono font-bold tracking-wider uppercase px-2.5 py-0.5 rounded-full bg-neutral-100 text-neutral-700">
                    Industry Experience
                  </span>
                </div>

                <div className="space-y-4">
                  {internshipRoles.map((intern, idx) => (
                    <div
                      key={idx}
                      className="bg-white rounded-2xl p-5 sm:p-6 border border-neutral-200/80 shadow-2xs hover:shadow-xs transition-all duration-200"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between pb-3.5 border-b border-neutral-100 gap-3">
                        <div className="flex items-start gap-3.5">
                          {intern.company.toLowerCase().includes('northcap') && (
                            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-[#FAF9F6] border border-neutral-200/90 p-1.5 flex items-center justify-center shrink-0 shadow-2xs">
                              <img
                                src="/logos/ncu-upload-logo.svg"
                                alt="The NorthCap University logo"
                                className="w-full h-full object-contain"
                              />
                            </div>
                          )}
                          <div>
                            <span className="text-[10px] font-mono font-bold text-neutral-400 tracking-wider uppercase block mb-1">
                              {intern.type}
                            </span>
                            <h3 className="font-editorial text-xl sm:text-2xl text-[#111215] font-normal tracking-tight">
                              {intern.title}
                            </h3>
                            <p className="text-xs sm:text-sm font-medium text-neutral-800 mt-0.5">
                              {intern.company}
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-col sm:items-end gap-1 font-mono text-[11px] text-neutral-500 shrink-0">
                          <span className="flex items-center gap-1.5 font-bold text-neutral-800">
                            <Calendar size={12} className="text-neutral-400" />
                            {intern.period}
                          </span>
                          <span className="flex items-center gap-1.5 text-neutral-500">
                            <MapPin size={12} className="text-neutral-400" />
                            {intern.location}
                          </span>
                        </div>
                      </div>

                      <div className="py-3.5 space-y-2">
                        {intern.bullets.map((bullet, bIdx) => (
                          <div
                            key={bIdx}
                            className="p-3 rounded-xl bg-[#FAF9F6] border border-neutral-200/60 text-xs text-neutral-700 leading-relaxed font-normal flex items-start gap-2.5"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 shrink-0 mt-1.5" />
                            <span>{bullet}</span>
                          </div>
                        ))}
                      </div>

                      {/* Tech Stack with Small Profile-Like Circles */}
                      <div className="pt-3 border-t border-neutral-100">
                        <span className="text-[9.5px] font-bold tracking-widest uppercase text-neutral-400 block mb-2">
                          Tech Stack Used:
                        </span>
                        <div className="flex flex-wrap items-center gap-2">
                          {intern.technologies.map((tech, tIdx) => (
                            <TechProfileBadge key={tIdx} tech={tech} />
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* 3. SHIPPED PRODUCTION SYSTEMS & PROJECTS */}
            {(filterType === "all" || filterType === "projects") && (
              <section>
                <div className="pb-3 mb-5 border-b border-black/[0.06] flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Zap size={16} className="text-neutral-500" />
                    <h2 className="font-editorial text-xl sm:text-2xl text-[#111215] font-normal tracking-tight">
                      Shipped Production Systems
                    </h2>
                  </div>
                  <span className="text-[10px] font-mono font-bold tracking-wider uppercase px-2.5 py-0.5 rounded-full bg-neutral-100 text-neutral-700">
                    Production Systems
                  </span>
                </div>

                <div className="space-y-4">
                  {projects.map((proj, pIdx) => (
                    <div
                      key={pIdx}
                      className="bg-white rounded-2xl p-5 sm:p-6 border border-neutral-200/80 shadow-2xs hover:shadow-xs transition-all duration-200"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between pb-3.5 border-b border-neutral-100 gap-3">
                        <div>
                          <span className="text-[10px] font-mono font-bold text-neutral-400 tracking-wider uppercase block mb-1">
                            PRODUCTION SYSTEM 0{pIdx + 1}
                          </span>
                          <h3 className="font-editorial text-xl sm:text-2xl text-[#111215] font-normal tracking-tight">
                            {proj.name}
                          </h3>
                        </div>

                        {/* Interconnected Project Action Links */}
                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          {proj.architectureUrl && (
                            <Link
                              to={proj.architectureUrl}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FAF9F6] hover:bg-[#111215] hover:text-white text-neutral-800 text-xs font-medium transition-all border border-neutral-200/90 shadow-2xs group"
                            >
                              <Workflow size={13} className="text-neutral-500 group-hover:text-white" />
                              <span>Architecture</span>
                              <ArrowUpRight size={12} className="text-neutral-400 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                            </Link>
                          )}
                          {proj.repo && (
                            <a
                              href={proj.repo}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FAF9F6] hover:bg-[#111215] hover:text-white text-neutral-800 text-xs font-medium transition-all border border-neutral-200/90 shadow-2xs group"
                            >
                              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                              </svg>
                              <span>GitHub Repo</span>
                              <ArrowUpRight size={12} className="text-neutral-400 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                            </a>
                          )}
                        </div>
                      </div>

                      <div className="py-3.5">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                          {proj.bullets.map((bullet, bIdx) => (
                            <div
                              key={bIdx}
                              className="p-3 rounded-xl bg-[#FAF9F6] border border-neutral-200/60 text-xs text-neutral-700 leading-relaxed font-normal flex items-start gap-2.5"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 shrink-0 mt-1.5" />
                              <span>{bullet}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Tech Stack with Small Profile-Like Circles */}
                      <div className="pt-3 border-t border-neutral-100">
                        <span className="text-[9.5px] font-bold tracking-widest uppercase text-neutral-400 block mb-2">
                          Technologies:
                        </span>
                        <div className="flex flex-wrap items-center gap-2">
                          {proj.stack.map((tech, tIdx) => (
                            <TechProfileBadge key={tIdx} tech={tech} />
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* 4. EDUCATION & CERTIFICATIONS */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
              
              {/* Education */}
              <div className="bg-white rounded-2xl p-5 sm:p-6 border border-neutral-200/80 shadow-2xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 pb-3 mb-5 border-b border-neutral-100">
                    <GraduationCap size={16} className="text-neutral-500" />
                    <h3 className="font-editorial text-lg text-[#111215] font-normal">
                      Education
                    </h3>
                  </div>

                  {education.map((edu, eIdx) => (
                    <div key={eIdx} className="space-y-3">
                      {/* Official NorthCap University Logo */}
                      <div className="w-14 h-14 rounded-xl bg-[#FAF9F6] border border-neutral-200/90 p-1.5 flex items-center justify-center shadow-2xs">
                        <img
                          src="/logos/ncu-upload-logo.svg"
                          alt="The NorthCap University logo"
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div>
                        <h4 className="font-bold text-base text-[#111215] tracking-tight">
                          {edu.institution}
                        </h4>
                        <p className="text-xs text-neutral-800 font-medium mt-0.5">
                          {edu.degree}
                        </p>
                        <p className="text-[11px] font-mono text-neutral-400 mt-1">
                          {edu.period} &bull; {edu.location}
                        </p>
                      </div>
                      <ul className="text-xs text-neutral-600 space-y-1 pt-1 list-disc list-inside">
                        <li>Specialization in Artificial Intelligence &amp; Machine Learning</li>
                        <li>Coursework &amp; Research in Distributed Systems, Retrieval Architectures &amp; NLP</li>
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Certifications */}
              <div className="bg-white rounded-2xl p-5 sm:p-6 border border-neutral-200/80 shadow-2xs">
                <div className="flex items-center gap-2 pb-3 mb-4 border-b border-neutral-100">
                  <Award size={16} className="text-neutral-500" />
                  <h3 className="font-editorial text-lg text-[#111215] font-normal">
                    Certifications
                  </h3>
                </div>

                {certifications.map((cert, cIdx) => (
                  <div key={cIdx} className="space-y-3">
                    {cert.name.toLowerCase().includes('azure') && (
                      <div className="w-14 h-14 rounded-xl bg-[#FAF9F6] border border-neutral-200/90 p-2.5 flex items-center justify-center shadow-2xs">
                        <img
                          src="/logos/azure.svg"
                          alt="Microsoft Azure logo"
                          className="w-full h-full object-contain"
                        />
                      </div>
                    )}
                    <div>
                      <h4 className="font-bold text-sm text-[#111215]">
                        {cert.name}
                      </h4>
                      <p className="text-xs text-neutral-700 mt-0.5">
                        Issued by {cert.issuer}
                      </p>
                      <p className="text-[11px] font-mono text-neutral-400 mt-1">
                        Credential Year: {cert.year}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

            </div>

          </div>

          {/* Bottom Navigation Link to Skills */}
          <div className="mt-14 p-6 sm:p-8 rounded-2xl bg-white border border-neutral-200 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-2xs">
            <div>
              <span className="text-[9.5px] font-bold tracking-widest uppercase text-neutral-400 block mb-0.5">
                TECHNICAL CAPABILITIES
              </span>
              <h3 className="font-editorial text-xl sm:text-2xl text-[#111215]">
                AI Engineering Stack &amp; Skills Directory
              </h3>
              <p className="text-xs text-neutral-500 mt-0.5 max-w-md">
                Categorized directory of all 22 core production technologies and architectural approach.
              </p>
            </div>
            <Link
              to="/skills"
              className="px-5 py-2.5 rounded-full bg-[#111215] text-white text-xs font-bold tracking-widest uppercase hover:bg-neutral-800 transition-colors flex items-center gap-2 shrink-0 group cursor-pointer"
            >
              <span>Explore Skills</span>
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
