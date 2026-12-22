import React, { useState, useEffect } from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import About from '../components/About'
import TechLogoTray from '../components/TechLogoTray'
import Skills from '../components/Skills'
import GlassFolderCardsDemo from '../components/ui/glass-folder-demo'
import TiltedGridHeroDemo from '../components/ui/demo'
import Contact from '../components/Contact'
import PortfolioFooter from '../components/PortfolioFooter'

export default function HomePage() {
  const [activeSection, setActiveSection] = useState("home")

  // Track scroll position to update active navigation item
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'folders', 'showcase', 'contact']
      const scrollPos = window.scrollY + 250

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId)
        if (el) {
          const top = el.offsetTop
          const height = el.offsetHeight
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sectionId)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#111215] selection:bg-[#111215] selection:text-white">
      {/* Centered Top Navigation */}
      <Navbar activeSection={activeSection} />

      {/* Main Content Sections */}
      <main>
        {/* 1. Hero Section */}
        <Hero
          onScrollClick={() => {
            const el = document.getElementById('about')
            el?.scrollIntoView({ behavior: 'smooth' })
          }}
        />

        {/* Content sections scaled to 90% (10% zoom out) to pull layout inward */}
        <div style={{ zoom: 0.9 }}>
          {/* 2. About The Practice */}
          <About fullName="" />

          {/* Tech Stack & Core Ecosystem Moving Logo Tray */}
          <TechLogoTray />

          {/* 3. Written Competencies, Technical Stack & Architectural Approach */}
          <Skills />

          {/* Interactive Glass Folder Cards */}
          <section id="folders" data-nav-theme="light" className="w-full pt-10 pb-14 sm:pt-12 sm:pb-16 bg-[#FAF9F6] border-b border-black/[0.04]">
            <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-14 mb-2 text-center">
              <span className="text-[11px] font-bold tracking-[0.25em] uppercase text-neutral-400 block mb-1.5">
                SELECTED SYSTEMS
              </span>
              <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl text-[#111215] font-normal tracking-tight">
                Production Systems &amp; Case Studies
              </h2>
            </div>
            <GlassFolderCardsDemo />
          </section>

          {/* 4. Tilted Grid Curved 3D Stream (Full-width edge-to-edge, black bg, white text) */}
          <section id="showcase" data-nav-theme="dark" className="w-full bg-[#0D0E11] text-white overflow-hidden">
            <TiltedGridHeroDemo />
          </section>

          {/* 5. Contact Section */}
          <Contact fullName="" />
        </div>

        {/* 6. Interactive String-Tie Envelope Footer */}
        <PortfolioFooter />
      </main>
    </div>
  )
}
