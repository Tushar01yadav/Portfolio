import React, { useState, useRef, useEffect } from 'react'
import { ArrowUp, Copy, Check, Send, Mail, Phone, ArrowUpRight, FileText, ChevronDown } from 'lucide-react'
import { portfolioData } from '../data/portfolioData'

const OPPORTUNITY_OPTIONS = [
  { value: 'Applied AI Engineer', label: 'Applied AI Engineer Role' },
  { value: 'Generative AI / LLM', label: 'Generative AI & RAG Architecture' },
  { value: 'AI Agents', label: 'AI Agents & Multi-Step Workflows' },
  { value: 'Backend Engineering', label: 'FastAPI / Python Backend Engineering' },
  { value: 'Consulting / Advisory', label: 'AI Systems Consulting & Evaluation' },
]

export default function Contact() {
  const { personal, contact } = portfolioData
  const [copied, setCopied] = useState(false)
  const [formSent, setFormSent] = useState(false)
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const dropdownRef = useRef(null)

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    opportunity: 'Applied AI Engineer',
    message: ''
  })

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsDropdownOpen(false)
      }
    }
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsDropdownOpen(false)
    }
    document.addEventListener('pointerdown', handleClickOutside)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handleClickOutside)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personal.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2400)
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const subject = encodeURIComponent(`Portfolio Inquiry: ${formData.opportunity} — ${formData.name}`)
    const body = encodeURIComponent(
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Opportunity Type: ${formData.opportunity}\n\n` +
      `Message:\n${formData.message}`
    )

    window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`
    setFormSent(true)
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer id="contact" data-nav-theme="light" className="pt-24 sm:pt-32 pb-12 bg-white text-[#111215] border-t border-black/[0.06]">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-14">
        
        {/* Availability Status in clean normal text (no pill, no green dot) */}
        <p className="text-xs sm:text-sm font-medium tracking-wider text-neutral-500 uppercase mb-6">
          Open to applied AI engineering roles &bull; {personal.workPreferences}
        </p>

        {/* Big Editorial Headline */}
        <div className="pb-16 border-b border-black/10">
          <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-[#111215]">
            {contact.heading}
          </h2>
          <p className="mt-4 text-sm sm:text-base text-neutral-600 max-w-xl font-light leading-relaxed">
            {contact.subheading}
          </p>
        </div>

        {/* Content Split: Direct Contact & Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 py-16 border-b border-black/10">
          
          {/* Left: Direct Touchpoints */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="text-[10px] font-bold tracking-widest uppercase text-neutral-500 block mb-2">
                Primary Email
              </span>
              <div className="flex items-center gap-3">
                <a
                  href={`mailto:${personal.email}`}
                  className="font-editorial text-xl sm:text-2xl text-[#111215] hover:text-neutral-600 transition-colors"
                >
                  {personal.email}
                </a>
                <button
                  onClick={handleCopyEmail}
                  className="p-2 rounded-full bg-black/[0.05] hover:bg-black/[0.1] text-neutral-700 transition-colors cursor-pointer"
                  title="Copy email to clipboard"
                >
                  {copied ? <Check size={16} className="text-emerald-600" /> : <Copy size={16} />}
                </button>
              </div>
              {copied && (
                <p className="text-[11px] text-emerald-600 mt-1">Copied {personal.email} to clipboard.</p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-6 pt-4 border-t border-black/10">
              <div>
                <span className="text-[10px] font-bold tracking-widest uppercase text-neutral-500 block mb-1">
                  Telephone
                </span>
                <a href={`tel:${personal.phone}`} className="text-sm text-neutral-900 hover:text-neutral-600 transition-colors font-medium">
                  {personal.phoneFormatted}
                </a>
                <p className="text-[11px] text-neutral-500">{personal.location} (IST)</p>
              </div>

              <div>
                <span className="text-[10px] font-bold tracking-widest uppercase text-neutral-500 block mb-1">
                  Location &amp; Base
                </span>
                <p className="text-sm text-neutral-900 font-medium">
                  {personal.location}
                </p>
                <p className="text-[11px] text-neutral-500">{personal.workPreferences}</p>
              </div>
            </div>

            {/* Social Channels */}
            <div className="pt-4 border-t border-black/10">
              <span className="text-[10px] font-bold tracking-widest uppercase text-neutral-500 block mb-3">
                Professional Profiles
              </span>
              <div className="flex flex-wrap gap-4 text-xs tracking-wider uppercase font-semibold text-neutral-800">
                <a
                  href={personal.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-black transition-colors flex items-center gap-2 group"
                >
                  <svg
                    className="w-4 h-4 text-[#0A66C2] shrink-0"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.64a1.65 1.65 0 0 0-1.66 1.66 1.66 1.66 0 0 0 1.66 1.65 1.66 1.66 0 0 0 1.66-1.65c0-.92-.74-1.66-1.66-1.66Z" />
                  </svg>
                  <span>LinkedIn</span>
                  <ArrowUpRight size={12} className="text-neutral-400 group-hover:text-black group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
                <a
                  href={personal.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-black transition-colors flex items-center gap-2 group"
                >
                  <svg
                    className="w-4 h-4 text-neutral-900 group-hover:text-black shrink-0"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                  </svg>
                  <span>GitHub</span>
                  <ArrowUpRight size={12} className="text-neutral-400 group-hover:text-black group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            </div>
          </div>

          {/* Right: Interactive Inquiry Form */}
          <div className="lg:col-span-7 bg-[#F7F7F5] border border-black/[0.08] rounded-3xl p-8 sm:p-10 shadow-xs">
            {formSent ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-600 mx-auto flex items-center justify-center">
                  <Check size={28} />
                </div>
                <h3 className="font-editorial text-2xl text-[#111215]">Email draft opened</h3>
                <p className="text-neutral-600 text-xs max-w-md mx-auto">
                  Thank you for reaching out, {formData.name}. I will review your message and respond promptly at {formData.email}.
                </p>
                <button
                  onClick={() => setFormSent(false)}
                  className="mt-4 px-6 py-2.5 rounded-full bg-[#111215] text-white text-xs font-bold tracking-wider uppercase hover:bg-neutral-800 transition-colors cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="text-[10px] font-bold tracking-widest uppercase text-neutral-600 block mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Sarah Jenkins"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-white border border-black/10 rounded-xl px-4 py-3 text-sm text-[#111215] placeholder-neutral-400 focus:outline-none focus:border-black/50 focus:ring-1 focus:ring-black/10 transition-colors shadow-2xs"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-bold tracking-widest uppercase text-neutral-600 block mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. sarah@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-white border border-black/10 rounded-xl px-4 py-3 text-sm text-[#111215] placeholder-neutral-400 focus:outline-none focus:border-black/50 focus:ring-1 focus:ring-black/10 transition-colors shadow-2xs"
                    />
                  </div>
                </div>

                <div className="relative" ref={dropdownRef}>
                  <label className="text-[10px] font-bold tracking-widest uppercase text-neutral-600 block mb-2">
                    Opportunity / Inquiry Type
                  </label>
                  <button
                    type="button"
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className={`w-full flex items-center justify-between bg-white border ${
                      isDropdownOpen ? 'border-black/50 ring-1 ring-black/10' : 'border-black/10 hover:border-black/25'
                    } rounded-xl px-4 py-3 text-sm text-[#111215] transition-all duration-150 cursor-pointer text-left shadow-2xs`}
                    aria-haspopup="listbox"
                    aria-expanded={isDropdownOpen}
                  >
                    <span className="font-normal truncate">
                      {OPPORTUNITY_OPTIONS.find((o) => o.value === formData.opportunity)?.label || formData.opportunity}
                    </span>
                    <ChevronDown
                      size={16}
                      className={`text-neutral-500 shrink-0 ml-2 transition-transform duration-200 ${
                        isDropdownOpen ? 'rotate-180 text-black' : ''
                      }`}
                    />
                  </button>

                  {/* Dropdown Menu Modal styled seamlessly like the container div */}
                  {isDropdownOpen && (
                    <div
                      role="listbox"
                      className="absolute left-0 right-0 top-full mt-2 z-50 bg-white border border-black/10 rounded-2xl shadow-lg p-1.5 space-y-1 overflow-hidden"
                    >
                      {OPPORTUNITY_OPTIONS.map((option) => {
                        const isSelected = formData.opportunity === option.value
                        return (
                          <button
                            key={option.value}
                            type="button"
                            role="option"
                            aria-selected={isSelected}
                            onClick={() => {
                              setFormData({ ...formData, opportunity: option.value })
                              setIsDropdownOpen(false)
                            }}
                            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm transition-colors text-left cursor-pointer ${
                              isSelected
                                ? 'bg-neutral-100 text-[#111215] font-semibold'
                                : 'text-neutral-700 hover:bg-neutral-50 hover:text-black'
                            }`}
                          >
                            <span className="truncate">{option.label}</span>
                            {isSelected && <Check size={14} className="text-emerald-600 shrink-0 ml-2" />}
                          </button>
                        )
                      })}
                    </div>
                  )}
                </div>

                <div>
                  <label className="text-[10px] font-bold tracking-widest uppercase text-neutral-600 block mb-2">
                    Project Overview or Role Details
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Describe the opportunity, engineering problem, or application scope..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-white border border-black/10 rounded-xl px-4 py-3 text-sm text-[#111215] placeholder-neutral-400 focus:outline-none focus:border-black/50 focus:ring-1 focus:ring-black/10 transition-colors resize-none shadow-2xs"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-[#111215] text-white rounded-xl text-xs font-bold tracking-[0.2em] uppercase hover:bg-neutral-800 transition-colors flex items-center justify-center gap-2 group cursor-pointer shadow-md"
                >
                  <span>Open Email Draft</span>
                  <Send size={14} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Bottom Credits & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <p>© {new Date().getFullYear()} {personal.name}. All rights reserved.</p>

          <div className="flex items-center gap-6">
            <span className="font-mono text-[11px] uppercase tracking-wider">{personal.title}</span>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 text-neutral-500 hover:text-black transition-colors cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp size={14} />
            </button>
          </div>
        </div>

      </div>
    </footer>
  )
}
