import React, { useState } from 'react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import GuillocheDecor from './GuillocheDecor'
import { portfolioData } from '../data/portfolioData'

export default function Hero({ onScrollClick }) {
  const { personal, positioning } = portfolioData

  // Box dimensions
  const boxWidth = 620
  const boxHeight = 530

  return (
    <section
      id="home"
      style={{ zoom: 0.75 }}
      className="relative min-h-[92vh] pt-24 sm:pt-28 lg:pt-32 pb-3 flex flex-col justify-between overflow-hidden bg-[#FAF9F6]"
    >
      {/* Delicate Guilloche Watermark in Corners */}
      <GuillocheDecor className="absolute -bottom-24 -left-20 w-80 h-80 sm:w-96 sm:h-96 opacity-35 pointer-events-none" />
      <GuillocheDecor className="absolute -bottom-28 -right-20 w-80 h-80 sm:w-96 sm:h-96 opacity-30 pointer-events-none" />

      <div className="max-w-[1440px] w-full mx-auto px-6 sm:px-10 lg:px-14 flex-1 flex flex-col justify-between relative z-10">
        
        {/* Main Composition Grid */}
        <div className="w-full flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end relative min-h-[480px] sm:min-h-[520px] lg:min-h-[560px] pt-2 sm:pt-4">
          
          {/* UNIFIED ARCHITECTURAL BACKDROP */}
          {/* Left shelf and right arch are locked to the EXACT same bottom line */}
          {/* Where the man ends, the box ends — flush at bottom: 0 */}
          <div className="absolute inset-x-0 bottom-0 pointer-events-none flex items-end">
            
            {/* Left Lower Shelf ("The Small Box") with Rich Editorial Content */}
            <div
              style={{
                animation: 'heroBackdropFade 2.0s cubic-bezier(0.16, 1, 0.3, 1) 0.1s both',
              }}
              className="flex-1 h-[210px] sm:h-[240px] lg:h-[270px] bg-[#EAEBED] rounded-tl-[70px] sm:rounded-tl-[95px] border-t border-l border-white/60 -mr-[1px] p-6 sm:p-7 lg:p-8 flex flex-col justify-center pointer-events-auto select-none z-10 overflow-hidden"
            >
              <div className="max-w-xl space-y-2 sm:space-y-2.5">
                {/* 1. APPLIED AI ENGINEER (No prefix dash, BIGGEST in this box) */}
                <div>
                  <p className="font-editorial text-xl sm:text-2xl lg:text-[1.85rem] font-bold tracking-tight uppercase text-[#111215] leading-[1.05] outline-none">
                    APPLIED AI ENGINEER
                  </p>
                </div>

                {/* Short positioning statement */}
                <div>
                  <p className="font-editorial font-semibold text-base sm:text-lg lg:text-[1.28rem] text-[#111215] leading-snug tracking-tight block">
                    {positioning?.primaryHeadline || "Building reliable AI products for real teams."}
                  </p>
                </div>

                {/* Core capabilities */}
                <div>
                  <p className="font-editorial font-normal text-xs sm:text-sm lg:text-[1.02rem] text-neutral-700 leading-relaxed block">
                    {positioning?.supportingHeadline || "LLMs, RAG, model orchestration, evaluation, and production systems."}
                  </p>
                </div>

                {/* 4. Explore my work */}
                <div className="pt-1">
                  <a
                    href="#folders"
                    onClick={(e) => {
                      e.preventDefault()
                      document.getElementById('folders')?.scrollIntoView({ behavior: 'smooth' })
                    }}
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold tracking-wide text-[#111215] hover:text-neutral-600 transition-colors group cursor-pointer"
                  >
                    <span className="underline decoration-[#111215]/30 decoration-1 underline-offset-4 group-hover:decoration-[#111215] outline-none">
                      Explore my work
                    </span>
                    <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform text-[#111215]" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Taller Arch Box — Aligned to the exact same bottom line and touches left shelf */}
            <div
              style={{
                width: `${boxWidth}px`,
                maxWidth: '64%',
                height: `${boxHeight}px`,
                borderRadius: '110px 110px 0 0',
                animation: 'heroBackdropFade 2.0s cubic-bezier(0.16, 1, 0.3, 1) 0.1s both',
              }}
              className="bg-[#EAEBED] relative border-t border-r border-white/60 shadow-xs pointer-events-auto select-none overflow-hidden"
            >
              {/* Inner subtle frame contour */}
              <div className="absolute inset-2 sm:inset-3 rounded-t-[100px] border border-white/40 pointer-events-none"></div>

              {/* Centered Man Portrait */}
              {/* Where the man ends, the box ends! Zero gap at the bottom! */}
              <div
                className="w-full h-full flex items-end justify-center pointer-events-auto overflow-hidden relative"
                style={{
                  animation: 'heroFadeInRight 2.5s cubic-bezier(0.16, 1, 0.3, 1) 0.25s both',
                }}
              >
                <div className="flex items-end justify-center pointer-events-auto select-none">
                  <img
                    src="/portrait-man-transparent.png"
                    alt={personal.name}
                    style={{ height: `${boxHeight}px`, width: 'auto' }}
                    className="object-contain object-bottom hero-portrait select-none drop-shadow-sm pointer-events-none"
                    draggable={false}
                    loading="eager"
                  />
                </div>
              </div>
            </div>

          </div>

          {/* Left Column: Headlines & Subtitles (Fade in from the left side) */}
          <div
            className="lg:col-span-5 z-20 self-start pt-4 sm:pt-6 lg:pt-8 pointer-events-auto space-y-2"
            style={{
              animation: 'heroFadeInLeft 2.4s cubic-bezier(0.16, 1, 0.3, 1) 0.2s both',
            }}
          >
            
            {/* Line 1: HEY, I'M */}
            <div>
              <h1 className="font-editorial text-[#111215] font-bold tracking-[-0.03em] leading-[0.88] text-6xl sm:text-7xl md:text-8xl lg:text-[6.8vw] xl:text-[6.4vw]">
                HEY, I'M
              </h1>
            </div>

            {/* Line 2: TUSHAR YADAV */}
            <div>
              <h2 className="font-editorial text-[#111215] font-bold tracking-[-0.03em] leading-[0.88] text-5xl sm:text-6xl md:text-7xl lg:text-[5.4vw] xl:text-[5.1vw] whitespace-nowrap">
                {personal.shortName || 'TUSHAR YADAV'}
              </h2>
            </div>
          </div>

          {/* Right Column: Circular "SCROLL MORE ↓" Badge placed on bottom right */}
          <div className="lg:col-span-7 relative z-20 flex justify-end">
            <button
              onClick={onScrollClick || (() => {
                const el = document.getElementById('about') || document.getElementById('contact')
                el?.scrollIntoView({ behavior: 'smooth' })
              })}
              className="absolute -bottom-3 -right-2 sm:-bottom-4 sm:-right-4 group flex items-center justify-center cursor-pointer focus:outline-none pointer-events-auto"
              aria-label="Scroll to next section"
            >
              <div className="relative w-20 h-20 sm:w-24 sm:h-24 bg-white rounded-full shadow-lg border border-neutral-100 flex flex-col items-center justify-center p-2 transition-all duration-300 group-hover:scale-105 group-hover:shadow-xl">
                
                {/* Rotating dashed ring on hover */}
                <div className="absolute inset-1 rounded-full border border-dashed border-neutral-200 group-hover:border-neutral-400 group-hover:animate-spin-slow transition-colors"></div>

                {/* Stacked Typography matching reference */}
                <div className="flex flex-col items-center justify-center text-center select-none z-10">
                  <span className="text-[9px] sm:text-[10px] font-bold tracking-[0.14em] uppercase text-neutral-800 leading-tight">
                    SCROLL
                  </span>
                  <div className="flex items-center gap-0.5 mt-0.5">
                    <span className="text-[8px] sm:text-[9px] font-bold tracking-[0.12em] uppercase text-neutral-800 leading-tight">
                      MORE
                    </span>
                    <ArrowDown size={11} className="text-neutral-900 group-hover:translate-y-0.5 transition-transform" />
                  </div>
                </div>

              </div>
            </button>
          </div>

        </div>

      </div>

      {/* Bottom subtle divider line */}
      <div className="max-w-[1440px] w-full mx-auto px-6 sm:px-10 lg:px-14 mt-2">
        <div className="w-full h-[1px] bg-neutral-200/70" />
      </div>

    </section>
  )
}
