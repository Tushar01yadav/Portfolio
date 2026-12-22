import React from 'react'
import { Quote } from 'lucide-react'

export default function Testimonials() {
  const testimonials = [
    {
      quote: "Ashte possesses a rare duality: an obsessive, uncompromising eye for classical typography paired with deep technical literacy in modern web architecture.",
      author: "Hélène de Beaulieu",
      title: "VP of Brand, Maison Vanguard Paris"
    },
    {
      quote: "Our conversion increased by 140% after the rebrand, but more importantly, our brand now commands the valuation we always deserved. Truly extraordinary work.",
      author: "Marcus Lindqvist",
      title: "Co-Founder & CEO, Kronos Intelligence Zurich"
    },
    {
      quote: "Working together was masterclass in restraint. He eliminated the noise until only the purest emotional core of our architecture remained.",
      author: "Kenji Takahashi",
      title: "Principal Architect, Solstice Studio Tokyo"
    }
  ]

  const awards = [
    { name: "Awwwards Site of the Month", year: "2025" },
    { name: "Red Dot Best of the Best", year: "2025" },
    { name: "Tokyo TDC Annual Book", year: "2024" },
    { name: "FWA of the Day x 4", year: "2024" },
    { name: "Swiss Design Award Nominee", year: "2023" }
  ]

  return (
    <section className="py-24 sm:py-32 bg-[#FAF9F6] border-b border-black/[0.04]">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-14">
        
        {/* Section Tag */}
        <div className="mb-14 pb-6 border-b border-neutral-300 flex items-center justify-between">
          <span className="text-[11px] font-bold tracking-[0.25em] uppercase text-neutral-400">
            04 / CRITICAL ACCLAIM &amp; TESTIMONIALS
          </span>
          <span className="text-xs font-mono text-neutral-400 tracking-wider">SELECTED PEER REVIEWS</span>
        </div>

        {/* Quotes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {testimonials.map((t, idx) => (
            <div key={idx} className="bg-white p-8 rounded-2xl border border-neutral-200/80 shadow-xs flex flex-col justify-between space-y-6">
              <Quote size={28} className="text-neutral-300" />
              <p className="font-cormorant text-xl text-neutral-800 italic font-light leading-relaxed">
                "{t.quote}"
              </p>
              <div className="pt-4 border-t border-neutral-100">
                <p className="text-xs font-bold uppercase tracking-wider text-neutral-900">{t.author}</p>
                <p className="text-[11px] text-neutral-500 uppercase tracking-wide">{t.title}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Awards Ticker Ribbon */}
        <div className="pt-10 border-t border-neutral-200">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <span className="text-xs font-bold tracking-widest uppercase text-neutral-500">
              Honors &amp; Recognition:
            </span>
            <div className="flex flex-wrap items-center gap-6 sm:gap-10">
              {awards.map((a, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="text-xs font-medium text-neutral-700">{a.name}</span>
                  <span className="font-mono text-[10px] text-neutral-400">({a.year})</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
