import React, { useState } from 'react'
import { Plus, Minus, CheckCircle2 } from 'lucide-react'

export default function Services() {
  const [openIndex, setOpenIndex] = useState(0)

  const services = [
    {
      num: "01",
      title: "Brand Strategy & Visual Systems",
      lead: "Establishing undeniable prestige through high-precision visual architecture.",
      deliverables: [
        "Brand Identity & Logo Craftsmanship",
        "Editorial Typography Guidelines",
        "Packaging & Physical Print Artifacts",
        "Comprehensive Design Tokens & Styleguides"
      ],
      description: "We define the sensory foundation of your brand. Far beyond cosmetic marks, we engineer cohesive identity languages that command respect in competitive markets."
    },
    {
      num: "02",
      title: "UI / UX & Digital Product Direction",
      lead: "Transforming complex workflows into intuitive, tactile digital interfaces.",
      deliverables: [
        "End-to-End Product Design Systems",
        "Interactive High-Fidelity Prototypes",
        "Information Architecture & User Journeys",
        "Design Audits & Conversion Optimization"
      ],
      description: "Crafting interfaces that feel as refined as physical Swiss timepieces. Every animation, micro-interaction, and spatial margin is balanced for clarity and speed."
    },
    {
      num: "03",
      title: "Creative Development & Motion",
      lead: "Bringing bespoke digital visions to life through modern engineering standards.",
      deliverables: [
        "Full-Stack React & Next.js Architecture",
        "WebGL & 3D Interactive Experiences",
        "Performance & Core Web Vitals Optimization",
        "Bespoke CMS & Headless Infrastructure"
      ],
      description: "Bridging the gap between avant-garde art direction and rock-solid code. Fluid 60fps animations, accessible semantic structures, and blazing fast global delivery."
    },
    {
      num: "04",
      title: "Executive Design Advisory",
      lead: "Guiding executive teams through pivotal repositioning and product launches.",
      deliverables: [
        "Creative Direction for Series A/B Rounds",
        "Design Team Mentorship & Hiring Frameworks",
        "Design System Governance & Scalability",
        "Investor Deck & Launch Keynote Visuals"
      ],
      description: "High-level strategic partnership for founders preparing for generational milestones, acquisitions, or market expansions."
    }
  ]

  return (
    <section id="services" className="py-24 sm:py-32 bg-[#F4F3F0] border-t border-black/[0.04]">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-14">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-neutral-300">
          <div>
            <span className="text-[11px] font-bold tracking-[0.25em] uppercase text-neutral-400 block mb-2">
              03 / CAPABILITIES &amp; ADVISORY
            </span>
            <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl text-[#111215] font-normal tracking-tight">
              Scope of Service
            </h2>
          </div>
          <p className="mt-4 md:mt-0 text-xs sm:text-sm text-neutral-500 max-w-sm font-medium tracking-wide">
            RIGOROUS METHODOLOGY APPLIED ACROSS BRAND, PRODUCT, AND CODE.
          </p>
        </div>

        {/* Accordion List */}
        <div className="divide-y divide-neutral-300">
          {services.map((svc, idx) => {
            const isOpen = openIndex === idx
            return (
              <div key={idx} className="py-8 transition-colors">
                <button
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="w-full text-left flex items-start sm:items-center justify-between group focus:outline-none"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-4 sm:gap-12">
                    <span className="font-mono text-sm sm:text-base text-neutral-400">
                      {svc.num}
                    </span>
                    <h3 className="font-editorial text-2xl sm:text-3xl lg:text-4xl text-neutral-900 group-hover:text-neutral-600 transition-colors font-normal">
                      {svc.title}
                    </h3>
                  </div>

                  <div className="p-2 sm:p-3 rounded-full border border-neutral-300 bg-white group-hover:bg-neutral-900 group-hover:text-white group-hover:border-neutral-900 transition-all ml-4 shrink-0">
                    {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                  </div>
                </button>

                {isOpen && (
                  <div className="mt-6 pl-0 sm:pl-20 grid grid-cols-1 lg:grid-cols-12 gap-8 text-neutral-600 animate-in fade-in slide-in-from-top-2 duration-300">
                    <div className="lg:col-span-6 space-y-3">
                      <p className="text-base text-neutral-800 font-medium leading-relaxed">
                        {svc.lead}
                      </p>
                      <p className="text-sm text-neutral-500 leading-relaxed">
                        {svc.description}
                      </p>
                    </div>

                    <div className="lg:col-span-6 bg-white p-6 rounded-2xl border border-neutral-200/80">
                      <span className="text-[10px] font-bold tracking-widest uppercase text-neutral-400 block mb-3">
                        Key Deliverables
                      </span>
                      <ul className="space-y-2.5">
                        {svc.deliverables.map((item, dIdx) => (
                          <li key={dIdx} className="flex items-center gap-2.5 text-xs text-neutral-700 font-medium">
                            <CheckCircle2 size={14} className="text-neutral-900 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
