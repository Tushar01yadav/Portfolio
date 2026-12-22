import React from 'react'
import { Briefcase, Calendar, MapPin, ArrowUpRight } from 'lucide-react'

export default function Experience() {
  const experiences = [
    {
      period: "2024 — PRESENT",
      role: "Principal Design Architect",
      company: "Studio Vanguard & Advisory",
      location: "Zurich / London",
      description: "Directing brand identity systems and full-stack digital flagships for global luxury maisons, technology unicorns, and architecture studios.",
      highlights: [
        "Architected digital commerce ecosystems processing $40M+ in annual transaction volume",
        "Established bespoke high-contrast typography systems adopted across physical and digital touchpoints",
        "Advised 6 Series A/B executive teams on strategic design repositioning"
      ]
    },
    {
      period: "2021 — 2024",
      role: "Lead Product & Systems Designer",
      company: "Kronos Intelligence",
      location: "Geneva, Switzerland",
      description: "Led core UI/UX systems for high-frequency algorithmic finance platform with sub-second data visualization.",
      highlights: [
        "Scaled internal design token architecture from 0 to 45 production frontend modules",
        "Reduced user cognitive friction by 35% through custom data-dense dashboard architecture",
        "Mentored a cross-functional squad of 12 designers and frontend engineers"
      ]
    },
    {
      period: "2018 — 2021",
      role: "Senior Interactive Designer",
      company: "Atelier Solstice",
      location: "London, UK",
      description: "Crafted award-winning editorial web experiences and monograph archives for renowned European architectural practices.",
      highlights: [
        "Received 3 Awwwards Site of the Day honors and FWA of the Day",
        "Pioneered performant WebGL visualizers with 60fps responsiveness across mobile viewports"
      ]
    },
    {
      period: "2015 — 2018",
      role: "Digital Art Director",
      company: "Form & Function Collective",
      location: "Berlin, Germany",
      description: "Specialized in visual storytelling, responsive typography, and brand reinvention for boutique cultural organizations.",
      highlights: [
        "Spearheaded redesigns for 15+ premier cultural exhibitions and international art fairs",
        "Built modular design component libraries that accelerated delivery cycles by 50%"
      ]
    }
  ]

  return (
    <section id="experience" className="py-24 sm:py-32 bg-[#F4F3F0] border-b border-black/[0.04]">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-14">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-neutral-300">
          <div>
            <span className="text-[11px] font-bold tracking-[0.25em] uppercase text-neutral-400 block mb-2">
              04 / CAREER &amp; TRACK RECORD
            </span>
            <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl text-[#111215] font-normal tracking-tight">
              Experience
            </h2>
          </div>
          <p className="mt-4 md:mt-0 text-xs sm:text-sm text-neutral-500 max-w-sm font-medium tracking-wide">
            A DECADE OF DELIVERING MEASURABLE IMPACT ACROSS DISCIPLINES.
          </p>
        </div>

        {/* Timeline Items */}
        <div className="space-y-12">
          {experiences.map((exp, idx) => (
            <div
              key={idx}
              className="bg-white p-8 sm:p-10 rounded-3xl border border-neutral-200/80 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-8 items-start hover:border-neutral-300 transition-colors"
            >
              {/* Period & Location (Left) */}
              <div className="lg:col-span-4 space-y-2">
                <span className="font-mono text-xs font-bold tracking-widest uppercase text-neutral-900 bg-neutral-100 px-3 py-1 rounded-full inline-block">
                  {exp.period}
                </span>
                <h3 className="font-editorial text-2xl text-neutral-900 pt-2 font-normal">
                  {exp.role}
                </h3>
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-600">
                  <span>{exp.company}</span>
                  <span>&bull;</span>
                  <span className="text-neutral-400">{exp.location}</span>
                </div>
              </div>

              {/* Description & Impact (Right) */}
              <div className="lg:col-span-8 space-y-4">
                <p className="text-neutral-700 text-sm leading-relaxed">
                  {exp.description}
                </p>

                <div className="space-y-2 pt-2">
                  <span className="text-[10px] font-bold tracking-widest uppercase text-neutral-400 block">
                    Key Achievements
                  </span>
                  <ul className="space-y-2">
                    {exp.highlights.map((h, hIdx) => (
                      <li key={hIdx} className="text-xs text-neutral-600 flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-neutral-900 mt-1.5 shrink-0"></span>
                        <span className="leading-relaxed">{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
