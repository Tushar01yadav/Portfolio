import React, { useState, useEffect } from "react"
import { ContainerAnimated, ContainerStagger, GalleryGrid, GalleryGridCell } from "@/components/ui/cta-section-with-gallery"
import { Button } from "@/components/ui/button"
import { Link } from "react-router-dom"
import { ArrowUpRight, X, Maximize2, ChevronLeft, ChevronRight } from "lucide-react"
import { portfolioData } from "@/data/portfolioData"

const PROJECTS = [
  { 
    name: "AI Copywriting Platform", 
    detail: "RAG & multi-LLM systems", 
    image: "/showcase/copyagent-ui.png", 
    badge: "Production App UI",
    architecture: "/projects/architecture/copyagent",
    repo: "https://github.com/Tushar01yadav"
  },
  { 
    name: "Evaluation Console", 
    detail: "Retrieval quality & grounding", 
    image: "/showcase/mockup-eval-console.svg", 
    badge: "System UI Schematic",
    architecture: "/projects/architecture/rag",
    repo: "https://github.com/Tushar01yadav/RAG-Based-PDF-Summarizer-QA-Chatbot"
  },
  { 
    name: "Kiwi Agentic AI", 
    detail: "Multi-model chat & voice workspace", 
    image: "/showcase/kiwi-home.png",
    gallery: [
      { src: "/showcase/kiwi-home.png", caption: "Home workspace & voice entry" },
      { src: "/showcase/kiwi-composer.png", caption: "Expanded composer · NVIDIA NIM model picker & effort control" },
      { src: "/showcase/kiwi-chat.png", caption: "Live chat with reasoning trace, copy & TTS listen" },
    ],
    badge: "Live App UI",
    architecture: null,
    repo: "https://github.com/Tushar01yadav/Kiwi-Agentic-AI-"
  },
  { 
    name: "Creative Suite & Brand DNA", 
    detail: "Workflow automation & brand-aware generation", 
    image: "/showcase/creative-suite-ui.jpg",
    gallery: [
      { src: "/showcase/creative-suite-ui.jpg", caption: "AI Creative Suite & Brand Workflow Automation (Concept UI)" },
      { src: "/showcase/mockup-brand-dna.svg", caption: "Brand DNA Engine — System Architecture Schematic" },
    ],
    badge: "Concept UI Mockup",
    architecture: "/projects/architecture/brand-dna",
    repo: "https://github.com/Tushar01yadav/N8N-Project-Telegram-image-generation-bot-with-feedback-loop"
  },
]

export default function TiltedGridHeroDemo() {
  const [activeProject, setActiveProject] = useState<typeof PROJECTS[0] | null>(null)
  const [activeSlide, setActiveSlide] = useState(0)

  const slides = activeProject?.gallery?.length
    ? activeProject.gallery
    : activeProject
      ? [{ src: activeProject.image, caption: activeProject.detail }]
      : []

  const openProject = (project: typeof PROJECTS[0]) => {
    setActiveSlide(0)
    setActiveProject(project)
  }

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveProject(null)
      } else if (e.key === "ArrowRight" && activeProject?.gallery?.length) {
        setActiveSlide((prev) => (prev + 1) % activeProject.gallery!.length)
      } else if (e.key === "ArrowLeft" && activeProject?.gallery?.length) {
        setActiveSlide((prev) => (prev - 1 + activeProject.gallery!.length) % activeProject.gallery!.length)
      }
    }
    if (activeProject) {
      document.body.style.overflow = "hidden"
      window.addEventListener("keydown", handleKeyDown)
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [activeProject])

  return (
    <div className="w-full bg-[#0D0E11] text-white py-16 sm:py-24">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 px-6 sm:px-8 md:grid-cols-2 md:gap-12">
        <ContainerStagger>
          <ContainerAnimated className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-red-500 md:text-sm">
            Selected Projects
          </ContainerAnimated>
          <ContainerAnimated>
            <h2 className="text-4xl font-semibold tracking-tight md:text-[2.4rem]">
              AI projects, built for the real world.
            </h2>
          </ContainerAnimated>
          <ContainerAnimated className="my-4 text-base leading-relaxed text-neutral-400 md:my-6 md:text-lg">
            From multi-model copywriting and brand-aware generation to retrieval
            evaluation and Kiwi Agentic AI, explore the systems I build
            from idea to production.
          </ContainerAnimated>
          <ContainerAnimated>
            <Button asChild className="bg-red-600 text-white hover:bg-red-700">
              <a href={portfolioData.personal.github} target="_blank" rel="noopener noreferrer">
                Explore My Projects
              </a>
            </Button>
            <Link to="/projects/architecture" className="mt-4 flex w-fit items-center gap-2 text-sm text-neutral-300 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-red-500">
              Explore project architecture <ArrowUpRight size={16} />
            </Link>
          </ContainerAnimated>
        </ContainerStagger>
        <GalleryGrid>
          {PROJECTS.map((project, index) => (
            <GalleryGridCell
              index={index}
              key={project.name}
              onClick={() => openProject(project)}
              className="cursor-pointer group/cell relative overflow-hidden transition-transform duration-200 hover:scale-[1.015]"
              title="Click to view full preview"
            >
              <img className="size-full object-cover object-center transition-transform duration-300 group-hover/cell:scale-105" src={project.image} alt={project.name} loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent pointer-events-none" />
              <div className="absolute top-3 right-3 pointer-events-none flex items-center gap-1.5">
                <span className="text-[9px] font-mono tracking-wider uppercase px-2 py-0.5 rounded-sm bg-black/70 text-neutral-300 border border-white/10 backdrop-blur-xs">
                  {project.badge}
                </span>
                <span className="opacity-0 group-hover/cell:opacity-100 transition-opacity p-1 rounded-sm bg-white/20 text-white backdrop-blur-xs">
                  <Maximize2 size={11} />
                </span>
              </div>
              <div className="absolute inset-x-0 bottom-0 p-4">
                <h3 className="text-sm font-semibold text-white">{project.name}</h3>
                <p className="mt-1 text-xs text-neutral-300">{project.detail}</p>
              </div>
            </GalleryGridCell>
          ))}
        </GalleryGrid>
      </div>

      {/* Lightbox Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="relative z-10 rounded-xl overflow-hidden border border-white/15 shadow-2xl"
            style={{ width: "min(94vw, 1100px, calc(88vh * 1.62))" }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveProject(null)}
              className="absolute top-3 right-3 p-1.5 rounded-full bg-black/60 hover:bg-black/80 text-red-300 hover:text-red-200 border border-red-400/30 hover:border-red-300/60 backdrop-blur-sm transition-colors cursor-pointer z-20 shadow-md"
              aria-label="Close image preview"
            >
              <X size={18} />
            </button>
            <img
              src={slides[activeSlide]?.src ?? activeProject.image}
              alt={slides[activeSlide]?.caption ? `${activeProject.name} — ${slides[activeSlide].caption}` : activeProject.name}
              className="w-full h-auto block select-none bg-[#0D0E11]"
            />

            {slides.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length)}
                  className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 hover:bg-black/85 text-white border border-white/20 backdrop-blur-sm transition-colors cursor-pointer z-20 shadow-md"
                  aria-label="Previous screenshot"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveSlide((prev) => (prev + 1) % slides.length)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 hover:bg-black/85 text-white border border-white/20 backdrop-blur-sm transition-colors cursor-pointer z-20 shadow-md"
                  aria-label="Next screenshot"
                >
                  <ChevronRight size={18} />
                </button>
                <div className="absolute top-3 left-3 flex items-center gap-1.5 z-20">
                  {slides.map((s, idx) => (
                    <button
                      key={s.src}
                      type="button"
                      onClick={() => setActiveSlide(idx)}
                      aria-label={`View screenshot ${idx + 1}: ${s.caption}`}
                      className={`h-1.5 rounded-full transition-all cursor-pointer ${
                        idx === activeSlide ? "w-6 bg-white" : "w-1.5 bg-white/45 hover:bg-white/75"
                      }`}
                    />
                  ))}
                </div>
              </>
            )}

            {/* Bottom Interconnected Action Bar */}
            <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4 bg-gradient-to-t from-black/90 via-black/70 to-transparent flex flex-wrap items-center justify-between gap-3 backdrop-blur-xs">
              <div>
                <h4 className="text-sm sm:text-base font-semibold text-white tracking-tight">{activeProject.name}</h4>
                <p className="text-xs text-neutral-300">
                  {slides.length > 1 ? `${slides[activeSlide]?.caption} (${activeSlide + 1}/${slides.length})` : activeProject.detail}
                </p>
              </div>
              <div className="flex items-center gap-2">
                {activeProject.architecture && (
                  <Link
                    to={activeProject.architecture}
                    onClick={() => setActiveProject(null)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/15 hover:bg-white text-white hover:text-black text-xs font-semibold backdrop-blur-md border border-white/25 transition-all shadow-sm"
                  >
                    <span>View Architecture</span>
                    <ArrowUpRight size={13} />
                  </Link>
                )}
                {activeProject.repo && (
                  <a
                    href={activeProject.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-red-600 hover:bg-red-500 text-white text-xs font-semibold transition-all shadow-sm"
                  >
                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
                    <span>GitHub Repo</span>
                    <ArrowUpRight size={13} />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export { TiltedGridHeroDemo }
