import React from 'react'

export const skills = [
  { id: 'claude', name: 'Claude', category: 'Anthropic', logo: '/logos/claude.svg' },
  { id: 'chatgpt', name: 'ChatGPT', category: 'OpenAI', logo: '/logos/chatgpt.svg' },
  { id: 'gemini', name: 'Gemini', category: 'Google', logo: '/logos/gemini.svg' },
  { id: 'mistral', name: 'Mistral AI', category: 'Foundation', logo: '/logos/mistral.svg' },
  { id: 'deepseek', name: 'DeepSeek', category: 'Reasoning', logo: '/logos/deepseek.svg' },
  { id: 'huggingface', name: 'Hugging Face', category: 'Hub', logo: '/logos/huggingface.svg' },
  { id: 'langchain', name: 'LangChain', category: 'AI Agents', logo: '/logos/langchain.svg' },
  { id: 'llamaindex', name: 'LlamaIndex', category: 'RAG', logo: '/logos/llamaindex.svg' },
  { id: 'pinecone', name: 'Pinecone', category: 'Vector DB', logo: '/logos/pinecone.svg' },
  { id: 'rag', name: 'RAG Systems', category: 'Architecture', logo: '/logos/rag.svg' },
  { id: 'react', name: 'React', category: 'Frontend', logo: '/logos/react.svg' },
  { id: 'nextjs', name: 'Next.js', category: 'Full-Stack', logo: '/logos/nextjs.svg' },
  { id: 'html5', name: 'HTML5', category: 'Web', logo: '/logos/html5.svg' },
  { id: 'css3', name: 'CSS3', category: 'Styling', logo: '/logos/css3.svg' },
  { id: 'python', name: 'Python', category: 'Language', logo: '/logos/python.svg' },
  { id: 'fastapi', name: 'FastAPI', category: 'Backend', logo: '/logos/fastapi.svg' },
  { id: 'docker', name: 'Docker', category: 'Containers', logo: '/logos/docker.svg' },
  { id: 'gcp', name: 'Google Cloud', category: 'Cloud Infra', logo: '/logos/gcp.svg' },
  { id: 'gmail', name: 'Gmail API', category: 'Google API', logo: '/logos/gmail.svg' },
  { id: 'google-meet', name: 'Meet API', category: 'Google API', logo: '/logos/google-meet.svg' },
  { id: 'google-sheets', name: 'Sheets API', category: 'Google API', logo: '/logos/google-sheets.svg' },
  { id: 'google-drive', name: 'Drive API', category: 'Google API', logo: '/logos/google-drive.svg' },
  { id: 'n8n', name: 'n8n', category: 'Workflows', logo: '/logos/n8n.svg' },
  { id: 'redis', name: 'Redis', category: 'Caching', logo: '/logos/redis.svg' },
  { id: 'postgresql', name: 'PostgreSQL', category: 'Database', logo: '/logos/postgresql.svg' },
]

export default function TechLogoTray({ className = '' }) {
  return (
    <section data-nav-theme="light" className={`w-full py-7 sm:py-9 bg-[#FAF9F6] border-y border-black/[0.06] overflow-hidden relative ${className}`}>
      {/* Editorial Header */}
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-14 mb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-3 select-none">
        <div>
          <span className="text-[11px] font-bold tracking-[0.25em] uppercase text-neutral-400 block mb-1.5">
            CORE CAPABILITIES & TOOLS
          </span>
          <h3 className="font-editorial text-2xl sm:text-3xl lg:text-4xl text-[#111215] font-normal tracking-tight">
            AI Engineering Stack & Ecosystem
          </h3>
        </div>
      </div>

      {/* Moving Tray: Pure Floating Logos without Cards */}
      <div
        className="w-full relative overflow-hidden py-4"
        style={{
          maskImage: 'linear-gradient(to right, transparent, black 4%, black 96%, transparent)',
          WebkitMaskImage: 'linear-gradient(to right, transparent, black 4%, black 96%, transparent)',
        }}
      >
        <div className="flex items-center animate-marquee-tray">
          {[0, 1].map(copy => (
            <div key={copy} aria-hidden={copy === 1 ? true : undefined} className="flex shrink-0 items-center gap-7 pr-7 sm:gap-9 sm:pr-9">
          {skills.map((item, index) => (
            <div
              key={`${item.id}-${index}`}
              className="flex flex-col items-center justify-center p-2 min-w-[95px] sm:min-w-[115px] shrink-0 select-none cursor-pointer"
            >
              {/* Logo with 3D Depth & Realistic Silhouette Drop-Shadow */}
              <div className="relative w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center">
                {/* Real SVG Logo with multi-layer silhouette depth shadow */}
                <img
                  src={item.logo}
                  alt={item.name}
                  className="w-full h-full object-contain logo-silhouette-shadow select-none pointer-events-none"
                  width="56"
                  height="56"
                  decoding="async"
                />
              </div>

              {/* Soft 3D Ground/Contact Shadow beneath logo */}
              <div className="w-8 sm:w-9 h-1 bg-black/[0.08] rounded-full blur-[2px] mt-1.5 transition-all duration-300 group-hover:w-10 group-hover:bg-black/[0.14] group-hover:blur-[3px]" />

              {/* Name Below Logo */}
              <span className="font-editorial font-bold text-xs sm:text-[13px] text-[#111215] tracking-tight whitespace-nowrap mt-2 group-hover:text-neutral-600 transition-colors">
                {item.name}
              </span>
              <span className="text-[9px] sm:text-[10px] font-mono tracking-wider text-neutral-400 uppercase mt-0.5">
                {item.category}
              </span>
            </div>
          ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
