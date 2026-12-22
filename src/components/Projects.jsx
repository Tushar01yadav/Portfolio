import React, { useState } from 'react'
import { ArrowUpRight, Plus, ExternalLink, X } from 'lucide-react'

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('ALL')
  const [selectedProject, setSelectedProject] = useState(null)

  const categories = ['ALL', 'BRANDING', 'DIGITAL PRODUCT', 'EDITORIAL']

  const projects = [
    {
      id: 1,
      title: "Vanguard Atelier",
      category: "BRANDING",
      year: "2026",
      client: "Maison Vanguard Paris",
      role: "Brand Identity, Typography, Digital Flagship",
      description: "A complete reimagination of a Parisian heritage maison. Custom high-contrast display serif typography, tactile physical packaging, and a silk-smooth digital commerce flagship.",
      tags: ["Creative Direction", "Typography", "E-Commerce"],
      imageBg: "from-stone-900 to-stone-800",
      accentColor: "#C5A880",
    },
    {
      id: 2,
      title: "Solstice Architecture",
      category: "EDITORIAL",
      year: "2025",
      client: "Solstice Studio Tokyo",
      role: "Monograph Design & Architectural Archive",
      description: "Archival monograph and interactive catalog celebrating 25 years of brutalist and modernist architecture in Japan and Switzerland.",
      tags: ["Editorial", "Archival Systems", "Web Direction"],
      imageBg: "from-neutral-800 to-zinc-900",
      accentColor: "#E2E8F0",
    },
    {
      id: 3,
      title: "KRONOS Intelligence",
      category: "DIGITAL PRODUCT",
      year: "2025",
      client: "Kronos Labs Zurich",
      role: "Product System & High-Frequency Analytics UI",
      description: "Redefining high-frequency decision interfaces for quantitative researchers. Minimal cognitive load, ultra-refined dark-palette data visualization, and microsecond responsiveness.",
      tags: ["UI / UX System", "Design Architecture", "FinTech"],
      imageBg: "from-slate-900 to-neutral-900",
      accentColor: "#38BDF8",
    },
    {
      id: 4,
      title: "Aura Haute Horlogerie",
      category: "BRANDING",
      year: "2024",
      client: "Geneva Horology Guild",
      role: "Visual Identity & Digital Timepiece Showcase",
      description: "An homage to astronomical chronometry. Featuring 3D interactive escapement visualizers and bespoke tactile typography honoring 18th-century Swiss watchmakers.",
      tags: ["Luxury Direction", "3D Interaction", "Brand Strategy"],
      imageBg: "from-zinc-900 to-stone-900",
      accentColor: "#F59E0B",
    },
  ]

  const filteredProjects = activeCategory === 'ALL'
    ? projects
    : projects.filter(p => p.category === activeCategory)

  return (
    <section id="projects" className="py-24 sm:py-32 bg-[#FAF9F6]">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-14">
        
        {/* Section Title & Filter Nav */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between pb-8 border-b border-neutral-300 gap-6">
          <div>
            <span className="text-[11px] font-bold tracking-[0.25em] uppercase text-neutral-400 block mb-2">
              02 / SELECTED WORKS
            </span>
            <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl text-[#111215] font-normal tracking-tight">
              Curated Index
            </h2>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs font-bold tracking-[0.16em] uppercase">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full border transition-all text-[11px] ${
                  activeCategory === cat
                    ? 'bg-neutral-900 text-white border-neutral-900 shadow-xs'
                    : 'bg-white text-neutral-600 border-neutral-200 hover:border-neutral-400 hover:text-neutral-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Project List / Grid */}
        <div className="mt-8 divide-y divide-neutral-200">
          {filteredProjects.map((proj, idx) => (
            <div
              key={proj.id}
              onClick={() => setSelectedProject(proj)}
              className="group py-10 sm:py-12 flex flex-col md:flex-row md:items-center justify-between cursor-pointer transition-all hover:px-4 duration-300 relative overflow-hidden"
            >
              {/* Subtle hover background highlight */}
              <div className="absolute inset-0 bg-neutral-100/60 opacity-0 group-hover:opacity-100 transition-opacity -z-10 rounded-2xl"></div>

              {/* Left Column: Number & Title */}
              <div className="flex items-baseline gap-6 sm:gap-10">
                <span className="font-mono text-xs text-neutral-400 tracking-wider">
                  0{idx + 1}
                </span>
                <div>
                  <h3 className="font-editorial text-2xl sm:text-4xl text-neutral-900 group-hover:translate-x-2 transition-transform duration-300 font-normal">
                    {proj.title}
                  </h3>
                  <p className="text-xs text-neutral-500 mt-1 uppercase tracking-wider font-medium">
                    {proj.client} &bull; {proj.role}
                  </p>
                </div>
              </div>

              {/* Right Column: Tags & Arrow */}
              <div className="mt-4 md:mt-0 flex items-center justify-between md:justify-end gap-6 sm:gap-10">
                <div className="hidden sm:flex items-center gap-2">
                  {proj.tags.map((t, i) => (
                    <span key={i} className="text-[10px] font-semibold tracking-wider uppercase text-neutral-500 bg-white border border-neutral-200 px-3 py-1 rounded-full">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4">
                  <span className="font-mono text-xs text-neutral-400">{proj.year}</span>
                  <div className="w-10 h-10 rounded-full border border-neutral-300 flex items-center justify-center group-hover:bg-neutral-900 group-hover:text-white group-hover:border-neutral-900 transition-all duration-300">
                    <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Interactive Case Study Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-[#FAF9F6] border border-neutral-200 w-full max-w-2xl rounded-3xl p-6 sm:p-10 relative shadow-2xl max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-6 right-6 p-2 rounded-full hover:bg-neutral-200 transition-colors text-neutral-700"
              aria-label="Close modal"
            >
              <X size={20} />
            </button>

            <div className="flex items-center gap-2 mb-4">
              <span className="text-[10px] font-bold tracking-widest uppercase bg-neutral-900 text-white px-3 py-0.5 rounded-full">
                {selectedProject.category}
              </span>
              <span className="text-xs font-mono text-neutral-400">
                {selectedProject.year}
              </span>
            </div>

            <h3 className="font-editorial text-3xl sm:text-4xl text-neutral-900 mb-2 font-normal">
              {selectedProject.title}
            </h3>
            <p className="text-xs font-bold tracking-widest uppercase text-neutral-500 mb-6">
              Client: {selectedProject.client}
            </p>

            <div className="p-6 rounded-2xl bg-white border border-neutral-200/80 mb-6 space-y-4">
              <h4 className="text-xs font-bold tracking-wider uppercase text-neutral-800">Overview</h4>
              <p className="text-neutral-600 text-sm leading-relaxed">
                {selectedProject.description}
              </p>
            </div>

            <div className="space-y-3 mb-8">
              <h4 className="text-xs font-bold tracking-wider uppercase text-neutral-800">Disciplines Involved</h4>
              <div className="flex flex-wrap gap-2">
                {selectedProject.tags.map((t, idx) => (
                  <span key={idx} className="text-xs bg-neutral-100 text-neutral-800 px-3 py-1 rounded-full border border-neutral-200">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-neutral-200">
              <span className="text-xs text-neutral-400 font-mono">CONFIDENTIAL CASE STUDY</span>
              <button
                onClick={() => setSelectedProject(null)}
                className="px-5 py-2.5 bg-neutral-900 text-white rounded-full text-xs font-bold tracking-wider uppercase hover:bg-neutral-800 transition-colors"
              >
                Done Reading
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
