import React from 'react'
import { Sparkles, FileText, ArrowUpRight } from 'lucide-react'
import { portfolioData } from '../data/portfolioData'

export default function About() {
  const { personal } = portfolioData

  return (
    <section id="about" data-nav-theme="light" className="py-10 sm:py-14 bg-[#F6F5F2] border-t border-b border-black/[0.04] scroll-mt-16">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-14">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-4 border-b border-neutral-300">
          <div>
            <span className="text-[11px] font-bold tracking-[0.25em] uppercase text-neutral-400 block mb-2">
              01 / PROFILE
            </span>
            <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl text-[#111215] font-normal tracking-tight">
              About The Practice
            </h2>
          </div>
          <p className="mt-4 md:mt-0 text-xs sm:text-sm text-neutral-500 max-w-sm font-medium tracking-wide uppercase">
            {personal.title} &bull; {personal.workPreferences}
          </p>
        </div>

        {/* Streamlined Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left Column: Focused Narrative */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="font-editorial text-2xl sm:text-3xl lg:text-3.5xl leading-snug text-neutral-900 font-normal">
              "Building reliable AI products for real teams."
            </h3>

            <p className="text-neutral-700 text-sm sm:text-base leading-relaxed">
              I am an Applied AI Engineer taking generative AI applications from concept to production. 
              My work focuses on the engineering problems that emerge in real systems: retrieval quality, 
              grounding, context assembly, multi-tenant authorization, and rigorous LLM evaluation.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-neutral-900 text-white text-xs font-bold tracking-wider uppercase hover:bg-neutral-800 transition-colors shadow-2xs"
              >
                <span>Get In Touch</span>
                <ArrowUpRight size={13} />
              </a>
            </div>
          </div>

          {/* Right Column: Focus Areas & Opportunities */}
          <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-3xl border border-neutral-200/80 shadow-xs space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-neutral-100">
              <span className="text-xs font-bold tracking-widest uppercase text-neutral-900">
                Roles I’m targeting
              </span>
              <Sparkles size={16} className="text-neutral-400" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {personal.targetOpportunities.map((opp, idx) => {
                const role = typeof opp === 'object' ? opp.role : opp
                const focus = typeof opp === 'object' ? opp.focus : 'Production Focus'
                return (
                  <div
                    key={idx}
                    className="p-3 bg-neutral-50/80 hover:bg-neutral-100/90 rounded-xl border border-neutral-200/70 hover:border-neutral-300 transition-all duration-200 group"
                  >
                    <span className="text-xs font-bold text-neutral-900 group-hover:text-black block leading-snug mb-0.5">
                      {role}
                    </span>
                    <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider block">
                      {focus}
                    </span>
                  </div>
                )
              })}
            </div>

            <div className="pt-3 border-t border-neutral-100">
              <p className="text-xs text-neutral-600 font-semibold uppercase tracking-wider">
                {personal.workPreferences} &bull; Based in {personal.location}
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  )
}
