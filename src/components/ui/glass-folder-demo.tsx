"use client"

import React from "react"
import { useNavigate } from "react-router-dom"
import GlassFolder, { FolderFile } from "@/components/ui/glass-folder-cards"

/**
 * Three interactive glass folders:
 * 1. Featured Systems (milk glass over aurora artwork)
 * 2. AI Architecture (frosted clear glass with options menu)
 * 3. Production Cases (smoked dark glass over ember artwork)
 */
export default function GlassFolderCardsDemo() {
  const navigate = useNavigate()

  const handleFileSelect = (file: FolderFile) => {
    if (file.href) {
      if (file.href.startsWith('http')) {
        window.open(file.href, '_blank', 'noopener,noreferrer')
      } else if (file.href.startsWith('#')) {
        const el = document.querySelector(file.href)
        el?.scrollIntoView({ behavior: 'smooth' })
      } else {
        navigate(file.href)
      }
    }
  }

  return (
    <div className="relative flex w-full flex-col items-center justify-center overflow-hidden bg-transparent px-6 pt-2 pb-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 text-foreground opacity-[0.06]"
        style={{
          backgroundImage: "radial-gradient(currentColor 1.1px, transparent 1.4px)",
          backgroundSize: "22px 22px",
        }}
      />
      <div className="relative grid max-w-[1240px] grid-cols-1 items-end justify-items-center gap-x-12 gap-y-12 md:grid-cols-2 xl:grid-cols-3">
        <GlassFolder
          label="Projects"
          art="aurora"
          seed={3}
          action="more"
          appearDelay={0}
          files={[
            { name: "AI Copywriting Platform", meta: "RAG · Multi-LLM", art: "ember", href: "/projects/architecture/copyagent" },
            { name: "Evaluation Console", meta: "Recall@K · Grounding", art: "dusk", href: "/projects/architecture/rag" },
            { name: "Brand DNA Engine", meta: "175+ Templates", image: "/showcase/creative-suite-ui.jpg", href: "/projects/architecture/brand-dna" },
          ]}
          onFileSelect={handleFileSelect}
          menu={[
            { label: "Inspect Architecture", onSelect: () => navigate('/projects/architecture/copyagent') },
            { label: "Performance Benchmarks", onSelect: () => navigate('/experience') },
            { label: "GitHub Profile", onSelect: () => window.open('https://github.com/Tushar01yadav', '_blank', 'noopener,noreferrer') },
          ]}
        />
        <GlassFolder
          label="AI Architecture"
          art="none"
          action="more"
          labelPlacement="top-left"
          appearDelay={140}
          files={[
            { name: "AI Copywriting Platform", meta: "System Architecture", art: "dusk", href: "/projects/architecture/copyagent" },
            { name: "Brand DNA Engine", meta: "Brand Context", image: "/showcase/creative-suite-ui.jpg", href: "/projects/architecture/brand-dna" },
            { name: "RAG Retrieval Engine", meta: "Ingestion & Query", art: "ember", href: "/projects/architecture/rag" },
            { name: "LLM Gateway", meta: "Routing & Reliability", href: "/projects/architecture/llm-gateway" },
          ]}
          onFileSelect={handleFileSelect}
          menu={[
            { label: "Explore Architecture", onSelect: () => navigate('/projects/architecture') },
            { label: "LLM Gateway (GitHub)", onSelect: () => window.open('https://github.com/Tushar01yadav/LLM-Gateway', '_blank', 'noopener,noreferrer') },
            { label: "PDF RAG Engine (GitHub)", onSelect: () => window.open('https://github.com/Tushar01yadav/RAG-Based-PDF-Summarizer-QA-Chatbot', '_blank', 'noopener,noreferrer') },
          ]}
        />
        <GlassFolder
          label="Featured Systems"
          meta="Verified 2026"
          tone="dark"
          art="ember"
          seed={11}
          action="more"
          labelPlacement="top-right"
          appearDelay={280}
          files={[
            { name: "Kiwi Agentic AI", meta: "Multi-Model Chat & Voice", image: "/showcase/kiwi-home.png", href: "https://github.com/Tushar01yadav/Kiwi-Agentic-AI-" },
            { name: "Lead Generation Agent", meta: "Automation Platform", art: "verdant", href: "https://github.com/Tushar01yadav/Lead-Generation-Agent-Automation" },
            { name: "Telegram AI Bot", meta: "Feedback Loop & SD", art: "aurora", href: "https://github.com/Tushar01yadav/N8N-Project-Telegram-image-generation-bot-with-feedback-loop" },
          ]}
          onFileSelect={handleFileSelect}
          menu={[
            { label: "Kiwi Agentic AI (GitHub)", onSelect: () => window.open('https://github.com/Tushar01yadav/Kiwi-Agentic-AI-', '_blank', 'noopener,noreferrer') },
            { label: "Lead Gen Agent (GitHub)", onSelect: () => window.open('https://github.com/Tushar01yadav/Lead-Generation-Agent-Automation', '_blank', 'noopener,noreferrer') },
            { label: "Telegram AI Bot (GitHub)", onSelect: () => window.open('https://github.com/Tushar01yadav/N8N-Project-Telegram-image-generation-bot-with-feedback-loop', '_blank', 'noopener,noreferrer') },
            { label: "Technical Competencies", onSelect: () => navigate('/skills') },
          ]}
        />
      </div>
    </div>
  )
}

export { GlassFolderCardsDemo }
