import React, { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { portfolioData } from '../data/portfolioData'

export default function Navbar({ activeSection = "home" }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [isDarkNav, setIsDarkNav] = useState(false)
  const headerRef = useRef(null)
  const location = useLocation()
  const { personal } = portfolioData

  const isHomePage = location.pathname === '/'

  // Determine current active section based on route or scroll position
  const currentActive = location.pathname === '/skills'
    ? 'skills'
    : location.pathname === '/experience'
    ? 'experience'
    : activeSection

  // All 6 one-word links
  const navLinks = [
    { name: "home", href: "/", hash: "#home", isRoute: false },
    { name: "about", href: "/#about", hash: "#about", isRoute: false },
    { name: "projects", href: "/#folders", hash: "#folders", isRoute: false },
    { name: "skills", href: "/skills", hash: null, isRoute: true },
    { name: "experience", href: "/experience", hash: null, isRoute: true },
    { name: "contact", href: "/#contact", hash: "#contact", isRoute: false },
  ]

  // Detect scroll and dark/light background collision dynamically in both directions
  useEffect(() => {
    const handleScrollAndTheme = () => {
      setScrolled(window.scrollY > 20)

      const headerHeight = headerRef.current?.offsetHeight || 60
      const sampleY = Math.min(headerHeight / 2, 30)
      const sampleX = window.innerWidth / 2

      let isDark = false

      // 1. Point-in-time sampling of the element directly underneath navbar
      if (typeof document.elementsFromPoint === 'function') {
        const elements = document.elementsFromPoint(sampleX, sampleY) || []
        for (const el of elements) {
          if (el === headerRef.current || headerRef.current?.contains(el)) continue

          const themedSection = el.closest('[data-nav-theme]')
          if (themedSection) {
            isDark = themedSection.getAttribute('data-nav-theme') === 'dark'
            break
          }

          // Check computed background color luminance
          const bg = window.getComputedStyle(el).backgroundColor
          if (bg && bg !== 'transparent' && bg !== 'rgba(0, 0, 0, 0)') {
            const match = bg.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/)
            if (match) {
              const r = parseInt(match[1], 10)
              const g = parseInt(match[2], 10)
              const b = parseInt(match[3], 10)
              const luminance = 0.299 * r + 0.587 * g + 0.114 * b
              isDark = luminance < 128
              break
            }
          }
        }
      }

      // 2. Geometric check for dark sections
      if (!isDark) {
        const darkSections = document.querySelectorAll('[data-nav-theme="dark"]')
        darkSections.forEach((section) => {
          const rect = section.getBoundingClientRect()
          // Dark section occupies the active navbar zone [0, headerHeight]
          if (rect.top <= headerHeight * 0.5 && rect.bottom > headerHeight * 0.5) {
            isDark = true
          }
        })
      }

      setIsDarkNav(isDark)
    }

    handleScrollAndTheme()
    window.addEventListener('scroll', handleScrollAndTheme, { passive: true })
    window.addEventListener('resize', handleScrollAndTheme, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScrollAndTheme)
      window.removeEventListener('resize', handleScrollAndTheme)
    }
  }, [])

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        isDarkNav
          ? 'bg-[#111215]/95 backdrop-blur-md py-2.5 border-b border-white/10 shadow-lg text-white'
          : scrolled
          ? 'bg-[#FAF9F6]/95 backdrop-blur-md py-2.5 border-b border-black/[0.04] shadow-xs text-[#111215]'
          : 'bg-[#FAF9F6]/85 backdrop-blur-xs py-3.5 sm:py-4 text-[#111215]'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 flex items-center justify-center relative">
        
        {/* Centered Navigation Links (One Word Only) */}
        <nav className="hidden md:flex items-center justify-center gap-7 lg:gap-10 text-[11px] font-bold tracking-[0.2em] uppercase">
          {navLinks.map((link) => {
            const isActive = currentActive === link.name
            const linkClass = `relative py-1 transition-colors ${
              isDarkNav
                ? isActive
                  ? 'text-white font-extrabold'
                  : 'text-neutral-400 hover:text-white font-semibold'
                : isActive
                ? 'text-neutral-950 font-extrabold'
                : 'text-neutral-500 hover:text-neutral-950 font-semibold'
            }`

            const innerContent = (
              <>
                <span>{link.name}</span>
                {isActive && (
                  <span
                    className={`absolute bottom-0 left-0 w-full h-[1.5px] rounded-full transition-colors ${
                      isDarkNav ? 'bg-white' : 'bg-neutral-950'
                    }`}
                  />
                )}
              </>
            )

            if (link.isRoute) {
              return (
                <Link key={link.name} to={link.href} className={linkClass}>
                  {innerContent}
                </Link>
              )
            }

            if (isHomePage) {
              return (
                <a key={link.name} href={link.hash} className={linkClass}>
                  {innerContent}
                </a>
              )
            }

            return (
              <Link key={link.name} to={link.href} className={linkClass}>
                {innerContent}
              </Link>
            )
          })}
        </nav>

        {/* Resume Button with PDF Icon Prefix (Anchored at Right) */}
        <div className="hidden md:flex items-center absolute right-6 sm:right-10 lg:right-14">
          <a
            href={personal.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-[11px] font-bold tracking-wider uppercase transition-all group ${
              isDarkNav
                ? 'border-white/20 hover:border-white text-white hover:text-white bg-white/10 hover:bg-white/20 shadow-xs'
                : 'border-neutral-300 hover:border-neutral-900 text-neutral-800 hover:text-neutral-950 bg-white/60 hover:bg-white shadow-2xs'
            }`}
            title="Download PDF Resume"
          >
            {/* Authentic PDF Icon with Folded Corner */}
            <svg
              className="w-3.5 h-3.5 text-red-500 shrink-0 group-hover:scale-110 transition-transform"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
              <polyline points="14 2 14 8 20 8" />
              <path d="M9 15h1a1.5 1.5 0 0 0 0-3H9v6" />
            </svg>
            <span>Resume</span>
            <ArrowUpRight
              size={12}
              className={`transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                isDarkNav
                  ? 'text-neutral-400 group-hover:text-white'
                  : 'text-neutral-400 group-hover:text-neutral-900'
              }`}
            />
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="md:hidden w-full flex justify-between items-center">
          <a
            href={personal.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex items-center gap-1.5 px-3 py-1 rounded-full border text-[10px] font-bold uppercase tracking-wider ${
              isDarkNav
                ? 'border-white/20 text-white bg-white/10'
                : 'border-neutral-200 text-neutral-700 bg-white'
            }`}
          >
            <svg className="w-3 h-3 text-red-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
              <polyline points="14 2 14 8 20 8" />
            </svg>
            <span>Resume</span>
          </a>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`p-1.5 focus:outline-none transition-colors ${
              isDarkNav ? 'text-white hover:text-neutral-300' : 'text-neutral-900 hover:text-neutral-600'
            }`}
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div
          className={`md:hidden border-b px-6 py-6 shadow-xl animate-in slide-in-from-top duration-200 ${
            isDarkNav
              ? 'bg-[#111215] border-white/10 text-white'
              : 'bg-[#FAF9F6] border-neutral-200 text-[#111215]'
          }`}
        >
          <nav className="flex flex-col space-y-4 text-xs font-bold tracking-[0.22em] uppercase">
            {navLinks.map((link) => {
              const linkClass = `py-1 transition-colors ${
                isDarkNav ? 'text-neutral-300 hover:text-white' : 'text-neutral-800 hover:text-neutral-950'
              }`

              if (link.isRoute) {
                return (
                  <Link
                    key={link.name}
                    to={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={linkClass}
                  >
                    <span>{link.name}</span>
                  </Link>
                )
              }

              if (isHomePage) {
                return (
                  <a
                    key={link.name}
                    href={link.hash}
                    onClick={() => setMobileMenuOpen(false)}
                    className={linkClass}
                  >
                    <span>{link.name}</span>
                  </a>
                )
              }

              return (
                <Link
                  key={link.name}
                  to={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={linkClass}
                >
                  <span>{link.name}</span>
                </Link>
              )
            })}
          </nav>
        </div>
      )}
    </header>
  )
}
