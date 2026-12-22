import React, { useState } from 'react'
import { 
  Cpu, 
  Layers, 
  ShieldCheck, 
  Workflow, 
  Database, 
  Sparkles, 
  CheckCircle2, 
  ArrowUpRight, 
  Sliders, 
  Binary, 
  GitBranch,
  Terminal,
  Server
} from 'lucide-react'

function SkillDiagram({ pillarId, index }) {
  if (pillarId === 'rag') {
    if (index === 0) {
      // Advanced Hybrid Retrieval: Terminal -> Dense Vector Grid + Sparse Lexical -> Reranker Funnel -> Top-K Stack
      return (
        <svg viewBox="0 0 380 78" className="w-full h-auto text-xs font-mono select-none" fill="none">
          {/* Query Terminal Console */}
          <g transform="translate(6, 20)">
            <rect x="0" y="0" width="58" height="34" rx="6" fill="#0f172a" />
            <circle cx="9" cy="8" r="1.8" fill="#ef4444" />
            <circle cx="16" cy="8" r="1.8" fill="#f59e0b" />
            <circle cx="23" cy="8" r="1.8" fill="#10b981" />
            <text x="8" y="24" fill="#38bdf8" fontSize="8" fontFamily="monospace">&gt;_</text>
            <text x="34" y="24" fill="#ffffff" fontSize="7.5" fontWeight="bold" textAnchor="middle">QUERY</text>
          </g>

          {/* Connectors */}
          <path d="M64 37 H78 M78 37 V18 H90 M78 37 V56 H90" stroke="#94a3b8" strokeWidth="1.5" />

          {/* Dense Vector Embeddings Array */}
          <g transform="translate(90, 7)">
            <rect x="0" y="0" width="102" height="22" rx="5" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.2" />
            <circle cx="12" cy="11" r="2.5" fill="#3b82f6" />
            <circle cx="20" cy="11" r="2.5" fill="#60a5fa" />
            <circle cx="28" cy="11" r="2.5" fill="#93c5fd" />
            <text x="64" y="14.5" fill="#1e293b" fontSize="7.5" fontWeight="600" textAnchor="middle">Dense (Cosine)</text>
          </g>

          {/* Sparse BM25 Keywords */}
          <g transform="translate(90, 45)">
            <rect x="0" y="0" width="102" height="22" rx="5" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.2" />
            <rect x="8" y="6" width="16" height="10" rx="2" fill="#e2e8f0" stroke="#94a3b8" />
            <text x="16" y="14" fill="#475569" fontSize="6.5" textAnchor="middle">A-Z</text>
            <text x="64" y="14.5" fill="#1e293b" fontSize="7.5" fontWeight="600" textAnchor="middle">Sparse (BM25)</text>
          </g>

          {/* Convergence to Reranker Funnel */}
          <path d="M192 18 H206 V37 M192 56 H206 V37 M206 37 H218" stroke="#94a3b8" strokeWidth="1.5" />

          {/* Reranker Funnel Icon */}
          <g transform="translate(218, 14)">
            <path d="M4 2 H48 L32 26 V44 L20 40 V26 Z" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.5" strokeLinejoin="round" />
            <line x1="14" y1="12" x2="38" y2="12" stroke="#60a5fa" strokeWidth="1.2" strokeDasharray="2 1.5" />
            <line x1="18" y1="20" x2="34" y2="20" stroke="#60a5fa" strokeWidth="1.2" strokeDasharray="2 1.5" />
            <text x="26" y="54" fill="#1d4ed8" fontSize="6.5" fontWeight="bold" textAnchor="middle">Cross-Enc</text>
          </g>

          {/* Arrow to Top-K */}
          <path d="M268 37 H286" stroke="#3b82f6" strokeWidth="1.5" />

          {/* Top-K Chunks Stack (Stacked Document Cards) */}
          <g transform="translate(286, 14)">
            <rect x="8" y="0" width="34" height="42" rx="4" fill="#dcfce7" stroke="#86efac" strokeWidth="1" />
            <rect x="4" y="3" width="34" height="42" rx="4" fill="#bbf7d0" stroke="#4ade80" strokeWidth="1" />
            <rect x="0" y="6" width="34" height="42" rx="4" fill="#ffffff" stroke="#10b981" strokeWidth="1.5" />
            <path d="M7 16 H27 M7 22 H27 M7 28 H20" stroke="#10b981" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M20 38 L24 41 L30 33" stroke="#059669" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <text x="17" y="55" fill="#047857" fontSize="7" fontWeight="bold" textAnchor="middle">Top-K</text>
          </g>
        </svg>
      )
    }
    if (index === 1) {
      // Domain Chunking & Metadata Filtering: Folded Document -> Chunk Slices -> Metadata Tag Card -> 3D Database Disks
      return (
        <svg viewBox="0 0 380 78" className="w-full h-auto text-xs font-mono select-none" fill="none">
          {/* Folded Paper Document */}
          <g transform="translate(6, 14)">
            <path d="M0 0 H22 L32 10 V44 H0 Z" fill="#ffffff" stroke="#475569" strokeWidth="1.5" />
            <path d="M22 0 V10 H32" fill="#e2e8f0" stroke="#475569" strokeWidth="1.5" />
            <line x1="6" y1="18" x2="26" y2="18" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="6" y1="24" x2="26" y2="24" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="6" y1="30" x2="18" y2="30" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" />
            <text x="16" y="55" fill="#0f172a" fontSize="6.5" fontWeight="bold" textAnchor="middle">RAW DOC</text>
          </g>

          {/* Slicing Arrow */}
          <path d="M44 36 H56" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="3 2" />

          {/* Chunking Token Slices */}
          <g transform="translate(56, 16)">
            <rect x="0" y="0" width="18" height="36" rx="3" fill="#fdf4ff" stroke="#c084fc" strokeWidth="1.2" />
            <rect x="22" y="0" width="18" height="36" rx="3" fill="#fdf4ff" stroke="#c084fc" strokeWidth="1.2" />
            <rect x="44" y="0" width="18" height="36" rx="3" fill="#fdf4ff" stroke="#c084fc" strokeWidth="1.2" />
            <text x="31" y="16" fill="#7e22ce" fontSize="7" fontWeight="bold" textAnchor="middle">512t</text>
            <text x="31" y="26" fill="#9333ea" fontSize="6" textAnchor="middle">Slices</text>
            <text x="31" y="48" fill="#7e22ce" fontSize="6.5" fontWeight="bold" textAnchor="middle">Chunker</text>
          </g>

          {/* Arrow */}
          <path d="M124 36 H138" stroke="#94a3b8" strokeWidth="1.5" />

          {/* Metadata Tag Luggage / Card */}
          <g transform="translate(138, 12)">
            <rect x="0" y="0" width="102" height="48" rx="6" fill="#f0fdf4" stroke="#86efac" strokeWidth="1.2" />
            {/* Tag icon */}
            <path d="M6 14 L11 9 H18 V21 H11 Z" fill="#bbf7d0" stroke="#16a34a" strokeWidth="0.9" />
            <circle cx="13.5" cy="14" r="1.2" fill="#15803d" />
            {/* Metadata Text - fully aligned inside box */}
            <text x="24" y="16" fill="#15803d" fontSize="6.5" fontWeight="bold">#tenant_id: org1</text>
            <text x="24" y="27" fill="#15803d" fontSize="6.5">#role: admin</text>
            <text x="24" y="38" fill="#15803d" fontSize="6.5">#scope: strict</text>
          </g>

          {/* Arrow cleanly connecting metadata card to Database */}
          <path d="M240 36 H258" stroke="#16a34a" strokeWidth="1.5" />

          {/* 3D Stacked Database Cylinders / Disks - LIGHT & SLEEK, NOT BLACK */}
          <g transform="translate(258, 10)">
            {/* Database cylinder 3-layer stack */}
            <path d="M4 12 V44 C4 50 40 50 40 44 V12" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.5" />
            {/* Disk platter groove 1 */}
            <path d="M4 23 C4 29 40 29 40 23" fill="none" stroke="#93c5fd" strokeWidth="1.3" />
            {/* Disk platter groove 2 */}
            <path d="M4 34 C4 40 40 40 40 34" fill="none" stroke="#93c5fd" strokeWidth="1.3" />
            {/* Top platter disk face */}
            <ellipse cx="22" cy="12" rx="18" ry="6" fill="#ffffff" stroke="#3b82f6" strokeWidth="1.5" />
            {/* Center platter spindle ring */}
            <ellipse cx="22" cy="12" rx="7" ry="2.5" fill="#dbeafe" stroke="#60a5fa" strokeWidth="0.8" />
            <circle cx="22" cy="12" r="1.5" fill="#2563eb" />
            {/* Disk activity LEDs on base */}
            <circle cx="12" cy="42" r="1.5" fill="#10b981" />
            <circle cx="18" cy="42" r="1.5" fill="#3b82f6" />
            <circle cx="24" cy="42" r="1.5" fill="#f59e0b" />
            {/* Database Label - positioned cleanly with ample room */}
            <text x="48" y="23" fill="#0f172a" fontSize="7.5" fontWeight="bold">VECTOR DB</text>
            <text x="48" y="33" fill="#2563eb" fontSize="7" fontWeight="600">Pinecone</text>
            <text x="48" y="43" fill="#64748b" fontSize="6">Scoped Index</text>
          </g>
        </svg>
      )
    }
    if (index === 2) {
      // Grounding & Anti-Hallucination Guardrails: Input Context -> Genuine Shield with Checkmark -> Verified vs Fallback
      return (
        <svg viewBox="0 0 380 78" className="w-full h-auto text-xs font-mono select-none" fill="none">
          {/* Dual Input: Retrieved Evidence & LLM Draft */}
          <g transform="translate(6, 12)">
            <rect x="0" y="0" width="94" height="22" rx="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.2" />
            <text x="47" y="14" fill="#334155" fontSize="7.5" fontWeight="500" textAnchor="middle">Retrieved Context</text>
            
            <rect x="0" y="30" width="94" height="22" rx="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.2" />
            <text x="10" y="44" fill="#7e22ce" fontSize="8" fontWeight="bold">&gt;</text>
            <text x="50" y="44" fill="#334155" fontSize="7.5" fontWeight="500" textAnchor="middle">LLM Generation</text>
          </g>

          {/* Converge into Guardrail Shield */}
          <path d="M100 23 H114 V37 M100 52 H114 V37 M114 37 H124" stroke="#94a3b8" strokeWidth="1.5" />

          {/* Genuine Security Shield Badge */}
          <g transform="translate(124, 8)">
            <path d="M29 2 L58 10 V28 C58 44 29 54 29 54 C29 54 0 44 0 28 V10 Z" fill="#fffbeb" stroke="#f59e0b" strokeWidth="1.5" />
            <path d="M18 24 L26 32 L40 16" stroke="#d97706" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <text x="29" y="43" fill="#b45309" fontSize="6.5" fontWeight="bold" textAnchor="middle">&gt;92% Match</text>
            <text x="29" y="62" fill="#b45309" fontSize="6.5" fontWeight="bold" textAnchor="middle">Guardrail</text>
          </g>

          {/* Output Branches */}
          <path d="M182 37 H202 M202 37 V22 H216 M202 37 V52 H216" stroke="#94a3b8" strokeWidth="1.5" />

          {/* Verified Grounded Output with Ribbon Badge */}
          <g transform="translate(216, 10)">
            <rect x="0" y="0" width="148" height="24" rx="5" fill="#ecfdf5" stroke="#10b981" strokeWidth="1.5" />
            <circle cx="14" cy="12" r="5" fill="#10b981" />
            <path d="M11 12 L13 14 L17 10" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <text x="82" y="15" fill="#047857" fontSize="7.5" fontWeight="bold" textAnchor="middle">Grounded Output ✓</text>
          </g>

          {/* Refusal / Fallback Pill */}
          <g transform="translate(216, 40)">
            <rect x="0" y="0" width="148" height="24" rx="5" fill="#fef2f2" stroke="#f87171" strokeWidth="1.2" />
            <circle cx="14" cy="12" r="5" fill="#ef4444" />
            <line x1="11" y1="9" x2="17" y2="15" stroke="#ffffff" strokeWidth="1.5" />
            <line x1="17" y1="9" x2="11" y2="15" stroke="#ffffff" strokeWidth="1.5" />
            <text x="82" y="15" fill="#b91c1c" fontSize="7.5" textAnchor="middle">"Insufficient Evidence"</text>
          </g>
        </svg>
      )
    }
    // index === 3 (Semantic Caching): Query Embedding -> Cosine Diamond -> Lightning Memory Disk / Cloud LLM
    return (
      <svg viewBox="0 0 380 78" className="w-full h-auto text-xs font-mono select-none" fill="none">
        {/* Query Terminal Console */}
        <g transform="translate(6, 20)">
          <rect x="0" y="0" width="60" height="34" rx="6" fill="#0f172a" />
          <circle cx="8" cy="8" r="1.8" fill="#ef4444" />
          <circle cx="14" cy="8" r="1.8" fill="#f59e0b" />
          <circle cx="20" cy="8" r="1.8" fill="#10b981" />
          <text x="30" y="24" fill="#38bdf8" fontSize="7" fontWeight="bold" textAnchor="middle">[ VECTOR ]</text>
        </g>

        {/* Arrow to Decision Diamond */}
        <path d="M66 37 H84" stroke="#94a3b8" strokeWidth="1.5" />

        {/* Cosine Decision Diamond */}
        <g transform="translate(84, 13)">
          <polygon points="24,0 48,24 24,48 0,24" fill="#f8fafc" stroke="#64748b" strokeWidth="1.5" />
          <text x="24" y="21" fill="#0f172a" fontSize="6.5" fontWeight="bold" textAnchor="middle">Sim ≥</text>
          <text x="24" y="30" fill="#2563eb" fontSize="7" fontWeight="bold" textAnchor="middle">0.95</text>
          <text x="24" y="58" fill="#64748b" fontSize="6.5" textAnchor="middle">Threshold</text>
        </g>

        {/* Clean branching connectors splitting right from the tip of the diamond */}
        <path d="M132 37 H148 V18 H164 M148 37 V56 H164" stroke="#94a3b8" strokeWidth="1.5" />

        {/* HIT: Redis Memory Cache with Lightning Flash */}
        <g transform="translate(164, 5)">
          <rect x="0" y="0" width="202" height="26" rx="6" fill="#ecfdf5" stroke="#10b981" strokeWidth="1.5" />
          {/* Lightning bolt symbol */}
          <polygon points="14,4 7,14 13,14 10,22 19,11 13,11" fill="#059669" />
          <text x="110" y="13" fill="#047857" fontSize="7.5" fontWeight="bold" textAnchor="middle">HIT: Redis Cache (85ms)</text>
          <text x="110" y="22" fill="#059669" fontSize="6" textAnchor="middle">sub-120ms • zero model token cost</text>
        </g>

        {/* MISS: Cloud GPU Cluster */}
        <g transform="translate(164, 44)">
          <rect x="0" y="0" width="202" height="26" rx="6" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.2" />
          {/* Cloud icon */}
          <path d="M8 18 A4 4 0 0 1 12 12 A6 6 0 0 1 22 13 A4 4 0 0 1 23 18 Z" fill="#94a3b8" />
          <text x="110" y="13" fill="#475569" fontSize="7.5" fontWeight="bold" textAnchor="middle">MISS: Model Inference (2,800ms)</text>
          <text x="110" y="22" fill="#64748b" fontSize="6" textAnchor="middle">Full provider API pipeline</text>
        </g>
      </svg>
    )
  }

  if (pillarId === 'orchestration') {
    if (index === 0) {
      // Dynamic Multi-Model Routing: Prompt Capsule -> Router Switchboard -> Model Brand Chips
      return (
        <svg viewBox="0 0 380 78" className="w-full h-auto text-xs font-mono select-none" fill="none">
          {/* User Prompt Speech Capsule */}
          <g transform="translate(6, 20)">
            <rect x="0" y="0" width="56" height="34" rx="7" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.2" />
            <path d="M12 34 L8 40 L18 34 Z" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.2" />
            <text x="28" y="16" fill="#0f172a" fontSize="7.5" fontWeight="bold" textAnchor="middle">PROMPT</text>
            <text x="28" y="26" fill="#64748b" fontSize="6" textAnchor="middle">User Query</text>
          </g>

          {/* Connector to Router */}
          <path d="M62 37 H80" stroke="#94a3b8" strokeWidth="1.5" />

          {/* Model Router Switchboard Chassis */}
          <g transform="translate(80, 13)">
            <rect x="0" y="0" width="82" height="48" rx="8" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.5" />
            {/* Dual antennas on top */}
            <line x1="22" y1="0" x2="22" y2="-4" stroke="#3b82f6" strokeWidth="1.5" />
            <circle cx="22" cy="-4" r="1.5" fill="#2563eb" />
            <line x1="60" y1="0" x2="60" y2="-4" stroke="#3b82f6" strokeWidth="1.5" />
            <circle cx="60" cy="-4" r="1.5" fill="#2563eb" />
            {/* Central hub with radiating branching arrows */}
            <circle cx="20" cy="24" r="5" fill="#3b82f6" />
            <path d="M25 24 H34 M23 20 L30 14 M23 28 L30 34" stroke="#1d4ed8" strokeWidth="1.5" strokeLinecap="round" />
            <text x="56" y="21" fill="#1d4ed8" fontSize="7.5" fontWeight="bold" textAnchor="middle">Router</text>
            <text x="56" y="32" fill="#2563eb" fontSize="6" textAnchor="middle">Cost / Latency</text>
          </g>

          {/* Branching Connectors to 3 Target Model Chips */}
          <path d="M162 37 H178 M178 37 V14 H190 M178 37 V37 H190 M178 37 V60 H190" stroke="#94a3b8" strokeWidth="1.5" />

          {/* Chip 1: Claude 3.5 Sonnet */}
          <g transform="translate(190, 5)">
            <rect x="0" y="0" width="180" height="18" rx="4" fill="#fdf4ff" stroke="#d8b4fe" strokeWidth="1.2" />
            <polygon points="12,4 14,8 18,9 14,11 12,15 10,11 6,9 10,8" fill="#a855f7" />
            <text x="98" y="12" fill="#7e22ce" fontSize="7" fontWeight="bold" textAnchor="middle">Claude 3.5 Sonnet (Code / Logic)</text>
          </g>

          {/* Chip 2: GPT-4o */}
          <g transform="translate(190, 28)">
            <rect x="0" y="0" width="180" height="18" rx="4" fill="#ecfdf5" stroke="#a7f3d0" strokeWidth="1.2" />
            <circle cx="12" cy="9" r="4" fill="#10b981" />
            <circle cx="12" cy="9" r="2" fill="#ffffff" />
            <text x="98" y="12" fill="#047857" fontSize="7" fontWeight="bold" textAnchor="middle">GPT-4o (Complex Reasoning)</text>
          </g>

          {/* Chip 3: Gemini 1.5 Pro */}
          <g transform="translate(190, 51)">
            <rect x="0" y="0" width="180" height="18" rx="4" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="1.2" />
            <polygon points="12,3 13.5,7.5 18,9 13.5,10.5 12,15 10.5,10.5 6,9 10.5,7.5" fill="#3b82f6" />
            <text x="98" y="12" fill="#1d4ed8" fontSize="7" fontWeight="bold" textAnchor="middle">Gemini 1.5 Pro (1M+ Long Context)</text>
          </g>
        </svg>
      )
    }
    if (index === 1) {
      // Strict Schema Enforcement: Raw JSON Document -> Pydantic Caliper Gate -> Guaranteed Contract / Auto-Retry
      return (
        <svg viewBox="0 0 380 78" className="w-full h-auto text-xs font-mono select-none" fill="none">
          {/* Folded Raw JSON Document */}
          <g transform="translate(6, 14)">
            <path d="M0 0 H24 L34 10 V46 H0 Z" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.5" />
            <path d="M24 0 V10 H34" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="1.5" />
            <text x="17" y="24" fill="#7c3aed" fontSize="9" fontWeight="bold" textAnchor="middle">&#123; ... &#125;</text>
            <text x="17" y="35" fill="#0f172a" fontSize="6.5" fontWeight="bold" textAnchor="middle">RAW JSON</text>
            <text x="17" y="44" fill="#64748b" fontSize="5.5" textAnchor="middle">Stream</text>
          </g>

          {/* Connector */}
          <path d="M40 37 H56" stroke="#94a3b8" strokeWidth="1.5" />

          {/* Pydantic Caliper Inspection Gate */}
          <g transform="translate(56, 12)">
            <rect x="0" y="0" width="104" height="50" rx="6" fill="#fefce8" stroke="#eab308" strokeWidth="1.5" />
            {/* Inspection caliper scale markings */}
            <line x1="12" y1="8" x2="12" y2="42" stroke="#ca8a04" strokeWidth="1.5" />
            <line x1="12" y1="12" x2="18" y2="12" stroke="#ca8a04" strokeWidth="1.2" />
            <line x1="12" y1="20" x2="16" y2="20" stroke="#ca8a04" strokeWidth="1.2" />
            <line x1="12" y1="28" x2="18" y2="28" stroke="#ca8a04" strokeWidth="1.2" />
            <line x1="12" y1="36" x2="16" y2="36" stroke="#ca8a04" strokeWidth="1.2" />
            <text x="60" y="18" fill="#854d0e" fontSize="7.5" fontWeight="bold" textAnchor="middle">Pydantic V2</text>
            <text x="60" y="29" fill="#a16207" fontSize="6.5" textAnchor="middle">Type &amp; Range Checks</text>
            <text x="60" y="40" fill="#a16207" fontSize="6.5" textAnchor="middle">Structured Validation</text>
          </g>

          {/* Output Branches */}
          <path d="M160 37 H180 M180 37 V22 H194 M180 37 V52 H194" stroke="#94a3b8" strokeWidth="1.5" />

          {/* Validated Contract Sheet */}
          <g transform="translate(194, 10)">
            <rect x="0" y="0" width="176" height="24" rx="5" fill="#ecfdf5" stroke="#10b981" strokeWidth="1.5" />
            <circle cx="14" cy="12" r="5" fill="#10b981" />
            <path d="M10 12 L13 15 L18 9" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <text x="96" y="15" fill="#047857" fontSize="7.5" fontWeight="bold" textAnchor="middle">Guaranteed Schema ✓</text>
          </g>

          {/* Auto-Retry Loop with Error Trace */}
          <g transform="translate(194, 40)">
            <rect x="0" y="0" width="176" height="24" rx="5" fill="#fef2f2" stroke="#f87171" strokeWidth="1.2" />
            <circle cx="14" cy="12" r="5" fill="#ef4444" />
            <path d="M11 10 A3.5 3.5 0 1 1 10 14 M10 11 V14 H13" stroke="#ffffff" strokeWidth="1.2" strokeLinecap="round" fill="none" />
            <text x="96" y="15" fill="#b91c1c" fontSize="7.5" textAnchor="middle">Auto-Retry + Error Trace ↺</text>
          </g>
        </svg>
      )
    }
    if (index === 2) {
      // Prompt & Context Engineering: Modular Bricks -> Token Gauge Meter -> Optimized Compressed Package
      return (
        <svg viewBox="0 0 380 78" className="w-full h-auto text-xs font-mono select-none" fill="none">
          {/* Modular Prompt Bricks */}
          <g transform="translate(6, 12)">
            {/* System Persona Brick */}
            <rect x="0" y="0" width="94" height="22" rx="4" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.2" />
            <circle cx="12" cy="11" r="3.5" fill="#bfdbfe" stroke="#2563eb" strokeWidth="1" />
            <text x="54" y="14" fill="#1e40af" fontSize="7" fontWeight="bold" textAnchor="middle">System Persona V3</text>
            
            {/* Few-Shot Card Brick */}
            <rect x="0" y="30" width="94" height="22" rx="4" fill="#fdf4ff" stroke="#c084fc" strokeWidth="1.2" />
            <rect x="8" y="36" width="10" height="10" rx="1.5" fill="#e9d5ff" stroke="#a855f7" strokeWidth="1" />
            <text x="54" y="44" fill="#6b21a8" fontSize="7" fontWeight="bold" textAnchor="middle">Few-Shot Pairs (5)</text>
          </g>

          {/* Convergence to Token Gauge */}
          <path d="M100 23 H114 V37 M100 52 H114 V37 M114 37 H124" stroke="#94a3b8" strokeWidth="1.5" />

          {/* Token Capacity Gauge Meter (128k Bucket) */}
          <g transform="translate(124, 10)">
            <rect x="0" y="0" width="108" height="52" rx="6" fill="#f0fdf4" stroke="#86efac" strokeWidth="1.2" />
            {/* Fill Level Meter Bar */}
            <rect x="10" y="8" width="88" height="8" rx="3" fill="#e2e8f0" />
            <rect x="10" y="8" width="50" height="8" rx="3" fill="#10b981" />
            <line x1="32" y1="8" x2="32" y2="16" stroke="#ffffff" strokeWidth="1" />
            <line x1="54" y1="8" x2="54" y2="16" stroke="#ffffff" strokeWidth="1" />
            <line x1="76" y1="8" x2="76" y2="16" stroke="#94a3b8" strokeWidth="1" />
            <text x="54" y="27" fill="#15803d" fontSize="7.5" fontWeight="bold" textAnchor="middle">Token Budgeter</text>
            <text x="54" y="37" fill="#166534" fontSize="6.5" textAnchor="middle">128k Context Window</text>
            <text x="54" y="47" fill="#059669" fontSize="6" fontWeight="bold" textAnchor="middle">48% Fill • Pruned</text>
          </g>

          {/* Connector to Compressed Run */}
          <path d="M232 37 H250" stroke="#16a34a" strokeWidth="1.5" />

          {/* High-Density Compressed Package */}
          <g transform="translate(250, 15)">
            <rect x="0" y="0" width="120" height="44" rx="6" fill="#f8fafc" stroke="#475569" strokeWidth="1.5" />
            {/* Lightning bolt badge */}
            <rect x="8" y="11" width="22" height="22" rx="3" fill="#dbeafe" stroke="#3b82f6" strokeWidth="1" />
            <path d="M19 15 L15 22 H19 L17 29" stroke="#2563eb" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <text x="72" y="22" fill="#0f172a" fontSize="7.5" fontWeight="bold" textAnchor="middle">OPTIMIZED RUN</text>
            <text x="72" y="34" fill="#64748b" fontSize="6" textAnchor="middle">Zero Token Waste</text>
          </g>
        </svg>
      )
    }
    // index === 3: Fallback Hierarchies & Rate Limiting
    return (
      <svg viewBox="0 0 380 78" className="w-full h-auto text-xs font-mono select-none" fill="none">
        {/* Tripped Circuit Breaker Switch */}
        <g transform="translate(6, 14)">
          <rect x="0" y="0" width="80" height="48" rx="6" fill="#fef2f2" stroke="#f87171" strokeWidth="1.5" />
          {/* Switch handle */}
          <rect x="8" y="12" width="14" height="24" rx="2" fill="#fee2e2" stroke="#dc2626" strokeWidth="1.2" />
          <path d="M15 18 L15 30" stroke="#dc2626" strokeWidth="2.5" strokeLinecap="round" />
          <text x="50" y="21" fill="#b91c1c" fontSize="7.5" fontWeight="bold" textAnchor="middle">Primary API</text>
          <text x="50" y="31" fill="#dc2626" fontSize="6.5" fontWeight="bold" textAnchor="middle">429 Limit</text>
          <text x="50" y="41" fill="#ef4444" fontSize="6" textAnchor="middle">Tripped ⚡</text>
        </g>

        {/* Connector */}
        <path d="M86 37 H104" stroke="#ef4444" strokeWidth="1.5" />

        {/* Exponential Backoff Stopwatch */}
        <g transform="translate(104, 12)">
          <rect x="0" y="0" width="108" height="50" rx="6" fill="#fffbeb" stroke="#f59e0b" strokeWidth="1.5" />
          {/* Stopwatch Dial */}
          <circle cx="18" cy="25" r="10" fill="#fef3c7" stroke="#d97706" strokeWidth="1.2" />
          <line x1="18" y1="25" x2="18" y2="19" stroke="#b45309" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="18" y1="25" x2="23" y2="28" stroke="#b45309" strokeWidth="1.5" strokeLinecap="round" />
          <text x="64" y="21" fill="#b45309" fontSize="7.5" fontWeight="bold" textAnchor="middle">Exp. Backoff</text>
          <text x="64" y="31" fill="#92400e" fontSize="6.5" textAnchor="middle">Jitter + Breaker</text>
          <text x="64" y="41" fill="#d97706" fontSize="6" textAnchor="middle">t = 2^n + rand()</text>
        </g>

        {/* Connector */}
        <path d="M212 37 H230" stroke="#10b981" strokeWidth="1.5" />

        {/* Failover Standby Model Generator */}
        <g transform="translate(230, 12)">
          <rect x="0" y="0" width="140" height="50" rx="6" fill="#ecfdf5" stroke="#10b981" strokeWidth="1.5" />
          {/* Online green indicator */}
          <circle cx="18" cy="25" r="9" fill="#d1fae5" stroke="#059669" strokeWidth="1.2" />
          <circle cx="18" cy="25" r="3.5" fill="#10b981" />
          <text x="78" y="21" fill="#047857" fontSize="8" fontWeight="bold" textAnchor="middle">Failover Model ✓</text>
          <text x="78" y="32" fill="#059669" fontSize="6.5" textAnchor="middle">Secondary Standby</text>
          <text x="78" y="42" fill="#15803d" fontSize="6" fontWeight="bold" textAnchor="middle">Zero Downtime SLA</text>
        </g>
      </svg>
    )
  }

  // pillarId === 'platform' (Backend, Agents & Production Infrastructure)
  if (index === 0) {
    // High-Throughput Async Backends: Client Monitor -> Server Blade Rack -> SSE Conduit
    return (
      <svg viewBox="0 0 380 78" className="w-full h-auto text-xs font-mono select-none" fill="none">
        {/* Client Screen Device */}
        <g transform="translate(6, 17)">
          <rect x="0" y="0" width="56" height="34" rx="4" fill="#f8fafc" stroke="#475569" strokeWidth="1.5" />
          <line x1="28" y1="34" x2="28" y2="40" stroke="#475569" strokeWidth="1.5" />
          <line x1="18" y1="40" x2="38" y2="40" stroke="#475569" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="8" cy="7" r="1.5" fill="#ef4444" />
          <circle cx="14" cy="7" r="1.5" fill="#10b981" />
          <text x="28" y="21" fill="#0f172a" fontSize="7.5" fontWeight="bold" textAnchor="middle">CLIENT</text>
          <text x="28" y="29" fill="#64748b" fontSize="6" textAnchor="middle">Web / App</text>
        </g>

        {/* Connector */}
        <path d="M62 36 H80" stroke="#94a3b8" strokeWidth="1.5" />

        {/* FastAPI Server Blade Rack */}
        <g transform="translate(80, 12)">
          <rect x="0" y="0" width="108" height="50" rx="6" fill="#f0fdf4" stroke="#86efac" strokeWidth="1.5" />
          {/* Server Bay Slats */}
          <line x1="8" y1="12" x2="28" y2="12" stroke="#15803d" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="8" y1="18" x2="28" y2="18" stroke="#15803d" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="8" y1="24" x2="28" y2="24" stroke="#15803d" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="12" cy="38" r="2" fill="#10b981" />
          <circle cx="18" cy="38" r="2" fill="#3b82f6" />
          <text x="64" y="20" fill="#15803d" fontSize="7.5" fontWeight="bold" textAnchor="middle">FastAPI Async</text>
          <text x="64" y="31" fill="#166534" fontSize="6.5" textAnchor="middle">uvloop Engine</text>
          <text x="64" y="41" fill="#15803d" fontSize="6" textAnchor="middle">10k+ Concurrency</text>
        </g>

        {/* Connector */}
        <path d="M188 36 H206" stroke="#15803d" strokeWidth="1.5" />

        {/* Real-Time SSE Token Pipeline */}
        <g transform="translate(206, 12)">
          <rect x="0" y="0" width="164" height="50" rx="6" fill="#eff6ff" stroke="#60a5fa" strokeWidth="1.5" />
          {/* Internal streaming pipeline track */}
          <rect x="8" y="8" width="148" height="15" rx="3" fill="#dbeafe" stroke="#93c5fd" strokeWidth="0.8" />
          {/* Flowing Token Blocks */}
          <rect x="14" y="10" width="18" height="10" rx="2" fill="#3b82f6" />
          <text x="23" y="17" fill="#ffffff" fontSize="6" textAnchor="middle">tok1</text>
          <rect x="40" y="10" width="18" height="10" rx="2" fill="#3b82f6" />
          <text x="49" y="17" fill="#ffffff" fontSize="6" textAnchor="middle">tok2</text>
          <rect x="66" y="10" width="18" height="10" rx="2" fill="#3b82f6" />
          <text x="75" y="17" fill="#ffffff" fontSize="6" textAnchor="middle">tok3</text>
          <text x="114" y="17" fill="#2563eb" fontSize="6" fontWeight="bold">➔ Stream</text>
          <text x="82" y="34" fill="#1d4ed8" fontSize="7.5" fontWeight="bold" textAnchor="middle">SSE Token Stream</text>
          <text x="82" y="44" fill="#2563eb" fontSize="6" textAnchor="middle">Realtime token delivery</text>
        </g>
      </svg>
    )
  }
  if (index === 1) {
    // Autonomous Agentic Pipelines: Goal Dartboard -> Interlocking ReAct Gears -> Human Gate -> Execution Stamp
    return (
      <svg viewBox="0 0 380 78" className="w-full h-auto text-xs font-mono select-none" fill="none">
        {/* Goal Dartboard */}
        <g transform="translate(6, 18)">
          <circle cx="18" cy="18" r="16" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.2" />
          <circle cx="18" cy="18" r="10" fill="#fee2e2" stroke="#ef4444" strokeWidth="1" />
          <circle cx="18" cy="18" r="4" fill="#dc2626" />
          <text x="42" y="16" fill="#0f172a" fontSize="7.5" fontWeight="bold">GOAL</text>
          <text x="42" y="26" fill="#64748b" fontSize="6">Objective</text>
        </g>

        {/* Connector */}
        <path d="M66 37 H82" stroke="#94a3b8" strokeWidth="1.5" />

        {/* ReAct Loop with Dual Interlocking Gears */}
        <g transform="translate(82, 11)">
          <rect x="0" y="0" width="108" height="52" rx="6" fill="#fdf4ff" stroke="#c084fc" strokeWidth="1.5" />
          {/* Dual Gears */}
          <circle cx="18" cy="20" r="8" fill="#f3e8ff" stroke="#9333ea" strokeWidth="1.2" />
          <circle cx="18" cy="20" r="3" fill="#7e22ce" />
          <circle cx="28" cy="30" r="6" fill="#f3e8ff" stroke="#9333ea" strokeWidth="1.2" />
          <circle cx="28" cy="30" r="2.5" fill="#7e22ce" />
          <text x="68" y="20" fill="#7e22ce" fontSize="7.5" fontWeight="bold" textAnchor="middle">ReAct Loop</text>
          <text x="68" y="31" fill="#9333ea" fontSize="6.5" textAnchor="middle">Thought ➔ Action</text>
          <text x="68" y="41" fill="#6b21a8" fontSize="6" textAnchor="middle">Observation State</text>
        </g>

        {/* Connector */}
        <path d="M190 37 H206" stroke="#94a3b8" strokeWidth="1.5" />

        {/* Human Review Gate Checkpoint */}
        <g transform="translate(206, 13)">
          <rect x="0" y="0" width="82" height="48" rx="6" fill="#fffbeb" stroke="#f59e0b" strokeWidth="1.5" />
          {/* Reviewer Avatar Silhouette */}
          <circle cx="41" cy="12" r="5" fill="#fde68a" stroke="#d97706" strokeWidth="1" />
          <path d="M31 23 C31 18 51 18 51 23" fill="#fde68a" stroke="#d97706" strokeWidth="1" />
          <text x="41" y="33" fill="#b45309" fontSize="7.5" fontWeight="bold" textAnchor="middle">Human Gate</text>
          <text x="41" y="42" fill="#92400e" fontSize="6" textAnchor="middle">Audit &amp; Approve</text>
        </g>

        {/* Connector */}
        <path d="M288 37 H304" stroke="#10b981" strokeWidth="1.5" />

        {/* Execution Runner */}
        <g transform="translate(304, 15)">
          <rect x="0" y="0" width="70" height="44" rx="5" fill="#ecfdf5" stroke="#10b981" strokeWidth="1.5" />
          <circle cx="35" cy="14" r="6" fill="#10b981" />
          <path d="M32 14 L34 16 L38 12" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <text x="35" y="28" fill="#047857" fontSize="7.5" fontWeight="bold" textAnchor="middle">EXECUTE ✓</text>
          <text x="35" y="38" fill="#059669" fontSize="5.5" textAnchor="middle">Stateful Action</text>
        </g>
      </svg>
    )
  }
  if (index === 2) {
    // Multi-Tenant RBAC & Security: Digital Keycard -> Security Firewall -> Partitioned Storage Lockers
    return (
      <svg viewBox="0 0 380 78" className="w-full h-auto text-xs font-mono select-none" fill="none">
        {/* Digital Keycard Badge */}
        <g transform="translate(6, 16)">
          <rect x="0" y="0" width="62" height="44" rx="5" fill="#f8fafc" stroke="#475569" strokeWidth="1.5" />
          <rect x="23" y="3" width="16" height="3" rx="1.5" fill="#cbd5e1" />
          {/* Key icon */}
          <circle cx="16" cy="22" r="4" fill="none" stroke="#f59e0b" strokeWidth="1.5" />
          <path d="M20 22 H28 M25 22 V25 M28 22 V25" stroke="#f59e0b" strokeWidth="1.5" />
          <text x="42" y="20" fill="#0f172a" fontSize="7.5" fontWeight="bold">JWT</text>
          <text x="42" y="29" fill="#64748b" fontSize="6">Tenant</text>
          <text x="42" y="37" fill="#64748b" fontSize="6">Claim</text>
        </g>

        {/* Connector */}
        <path d="M68 38 H88" stroke="#94a3b8" strokeWidth="1.5" />

        {/* Firewall Security Gate */}
        <g transform="translate(88, 12)">
          <rect x="0" y="0" width="112" height="50" rx="6" fill="#fef2f2" stroke="#f87171" strokeWidth="1.5" />
          {/* Shield icon */}
          <path d="M14 14 L24 10 V24 C24 30 14 34 14 34 C14 34 4 30 4 24 V10 Z" fill="#fee2e2" stroke="#dc2626" strokeWidth="1.2" />
          <circle cx="14" cy="22" r="2" fill="#b91c1c" />
          <text x="68" y="21" fill="#b91c1c" fontSize="7.5" fontWeight="bold" textAnchor="middle">Tenant Isolation</text>
          <text x="68" y="32" fill="#dc2626" fontSize="6.5" textAnchor="middle">Row-Level Security</text>
          <text x="68" y="42" fill="#991b1b" fontSize="6" textAnchor="middle">Strict SQL Scope</text>
        </g>

        {/* Connector */}
        <path d="M200 38 H220" stroke="#15803d" strokeWidth="1.5" />

        {/* Partitioned Tenant Storage Lockers */}
        <g transform="translate(220, 10)">
          <rect x="0" y="0" width="150" height="54" rx="6" fill="#f0fdf4" stroke="#86efac" strokeWidth="1.5" />
          {/* Locker 1 */}
          <rect x="8" y="8" width="62" height="38" rx="4" fill="#ffffff" stroke="#15803d" strokeWidth="1" />
          <circle cx="18" cy="18" r="2" fill="#15803d" />
          <text x="39" y="20" fill="#15803d" fontSize="6.5" fontWeight="bold" textAnchor="middle">Tenant A</text>
          <text x="39" y="30" fill="#166534" fontSize="5.5" textAnchor="middle">Isolated NS</text>
          {/* Locker 2 */}
          <rect x="78" y="8" width="62" height="38" rx="4" fill="#ffffff" stroke="#15803d" strokeWidth="1" />
          <circle cx="88" cy="18" r="2" fill="#15803d" />
          <text x="109" y="20" fill="#15803d" fontSize="6.5" fontWeight="bold" textAnchor="middle">Tenant B</text>
          <text x="109" y="30" fill="#166534" fontSize="5.5" textAnchor="middle">Isolated NS</text>
        </g>
      </svg>
    )
  }
  // index === 3: Containerized Cloud Deployment (Docker Container -> GCP Cloud Node -> Celery Queue)
  return (
    <svg viewBox="0 0 380 78" className="w-full h-auto text-xs font-mono select-none" fill="none">
      {/* 3D Corrugated Docker Shipping Cargo Container */}
      <g transform="translate(6, 14)">
        <rect x="0" y="0" width="68" height="46" rx="3" fill="#eff6ff" stroke="#2563eb" strokeWidth="1.5" />
        {/* Corner Castings */}
        <rect x="2" y="2" width="6" height="6" rx="1" fill="#bfdbfe" stroke="#1d4ed8" strokeWidth="0.8" />
        <rect x="60" y="2" width="6" height="6" rx="1" fill="#bfdbfe" stroke="#1d4ed8" strokeWidth="0.8" />
        <rect x="2" y="38" width="6" height="6" rx="1" fill="#bfdbfe" stroke="#1d4ed8" strokeWidth="0.8" />
        <rect x="60" y="38" width="6" height="6" rx="1" fill="#bfdbfe" stroke="#1d4ed8" strokeWidth="0.8" />
        {/* Corrugated vertical wall slats */}
        <line x1="16" y1="4" x2="16" y2="42" stroke="#93c5fd" strokeWidth="1.2" />
        <line x1="24" y1="4" x2="24" y2="42" stroke="#93c5fd" strokeWidth="1.2" />
        <line x1="32" y1="4" x2="32" y2="42" stroke="#93c5fd" strokeWidth="1.2" />
        <line x1="40" y1="4" x2="40" y2="42" stroke="#93c5fd" strokeWidth="1.2" />
        <line x1="48" y1="4" x2="48" y2="42" stroke="#93c5fd" strokeWidth="1.2" />
        <rect x="18" y="16" width="32" height="14" rx="2" fill="#2563eb" />
        <text x="34" y="26" fill="#ffffff" fontSize="7" fontWeight="bold" textAnchor="middle">DOCKER</text>
        <text x="34" y="54" fill="#1d4ed8" fontSize="6" fontWeight="bold" textAnchor="middle">Container</text>
      </g>

      {/* Connector */}
      <path d="M74 37 H92" stroke="#94a3b8" strokeWidth="1.5" />

      {/* GCP Cloud Run Node */}
      <g transform="translate(92, 12)">
        <rect x="0" y="0" width="112" height="50" rx="6" fill="#f8fafc" stroke="#64748b" strokeWidth="1.5" />
        {/* Cloud symbol */}
        <path d="M12 26 A5 5 0 0 1 16 18 A8 8 0 0 1 30 20 A5 5 0 0 1 31 26 Z" fill="#e2e8f0" stroke="#475569" strokeWidth="1.2" />
        <text x="68" y="21" fill="#0f172a" fontSize="7.5" fontWeight="bold" textAnchor="middle">GCP Cloud Run</text>
        <text x="68" y="32" fill="#64748b" fontSize="6.5" textAnchor="middle">Serverless Container</text>
        <text x="68" y="42" fill="#475569" fontSize="6" textAnchor="middle">Auto-scale 0 ➔ N</text>
      </g>

      {/* Connector */}
      <path d="M204 37 H224" stroke="#15803d" strokeWidth="1.5" />

      {/* Redis Conveyor Queue + Celery Workers */}
      <g transform="translate(224, 10)">
        <rect x="0" y="0" width="146" height="54" rx="6" fill="#ecfdf5" stroke="#10b981" strokeWidth="1.5" />
        {/* Conveyor Belt track */}
        <rect x="10" y="8" width="126" height="14" rx="3" fill="#d1fae5" stroke="#6ee7b7" strokeWidth="1" />
        {/* Job Boxes on Queue */}
        <rect x="14" y="10" width="18" height="10" rx="1.5" fill="#10b981" />
        <text x="23" y="17" fill="#ffffff" fontSize="6" textAnchor="middle">job1</text>
        <rect x="36" y="10" width="18" height="10" rx="1.5" fill="#10b981" />
        <text x="45" y="17" fill="#ffffff" fontSize="6" textAnchor="middle">job2</text>
        <rect x="58" y="10" width="18" height="10" rx="1.5" fill="#10b981" />
        <text x="67" y="17" fill="#ffffff" fontSize="6" textAnchor="middle">job3</text>
        <text x="104" y="18" fill="#047857" fontSize="6" fontWeight="bold">➔ Celery</text>
        <text x="73" y="34" fill="#047857" fontSize="7.5" fontWeight="bold" textAnchor="middle">Redis + Celery Tasks</text>
        <text x="73" y="45" fill="#059669" fontSize="6" textAnchor="middle">Async background workers</text>
      </g>
    </svg>
  )
}

export default function Skills() {
  const [activePillar, setActivePillar] = useState(0)
  const [approachSet, setApproachSet] = useState(0)

  // 3 Core Stack Pillars
  const stackPillars = [
    {
      id: "orchestration",
      title: "LLM & Multi-Model Orchestration",
      subtitle: "Model Routing & Output Guarantees",
      icon: Cpu,
      technologies: ["Claude 3.5 Sonnet", "ChatGPT / GPT-4o", "Google Gemini 1.5", "DeepSeek R1", "Mistral AI", "Hugging Face"],
      skills: [
        {
          name: "Dynamic Multi-Model Routing",
          badge: "Triage Engine",
          desc: "Triage prompts to optimal models based on latency constraints, domain complexity, and token economics."
        },
        {
          name: "Strict Schema Enforcement",
          badge: "Pydantic V2",
          desc: "Pydantic and constrained generation for structured outputs with automatic retry and error self-correction."
        },
        {
          name: "Prompt & Context Engineering",
          badge: "Token Budgeting",
          desc: "Few-shot calibration, structured chain-of-thought, and 128k context-window token optimization."
        },
        {
          name: "Fallback Hierarchies & Rate Limiting",
          badge: "Circuit Breaker",
          desc: "Automated failovers between Anthropic, OpenAI, and Gemini with exponential backoff and jitter."
        }
      ]
    },
    {
      id: "rag",
      title: "RAG & Vector Retrieval Systems",
      subtitle: "Semantic Search & Grounding Architecture",
      icon: Database,
      technologies: ["Pinecone Vector DB", "LangChain", "LlamaIndex", "Redis", "PostgreSQL / pgvector", "Embeddings"],
      skills: [
        {
          name: "Advanced Hybrid Retrieval",
          badge: "Dense + Sparse",
          desc: "Dense vector search + BM25 keyword matching fused through Cross-Encoder reranking for high relevance."
        },
        {
          name: "Domain Chunking & Metadata Filtering",
          badge: "Scoped Index",
          desc: "Hierarchical chunking with strict metadata tagging (tenant_id, role) for authorized partition scoping."
        },
        {
          name: "Grounding & Anti-Hallucination Guardrails",
          badge: "Citation Gate",
          desc: "Verifiable context assembly and source citation synthesis to prevent ungrounded claims."
        },
        {
          name: "Semantic Caching & Low Latency",
          badge: "sub-120ms Latency",
          desc: "Redis-backed vector caching for high-frequency queries, cutting API latency from 2,800ms to sub-120ms."
        }
      ]
    },
    {
      id: "platform",
      title: "Backend, Agents & Cloud Infrastructure",
      subtitle: "Production Systems & Automation Pipelines",
      icon: Server,
      technologies: ["Python", "FastAPI (Async)", "Docker", "Google Cloud (GCP)", "n8n Workflows", "Gmail API", "Google Meet API", "Google Sheets API", "Google Drive API", "React"],
      skills: [
        {
          name: "High-Throughput Async Backends",
          badge: "FastAPI + SSE",
          desc: "Async FastAPI services with Server-Sent Events (SSE) for low-latency real-time token streaming."
        },
        {
          name: "Autonomous Agentic Pipelines",
          badge: "Stateful ReAct",
          desc: "Stateful workflows with tool calls, bounded retries, human review gates, and audit trails."
        },
        {
          name: "Multi-Tenant RBAC & Security",
          badge: "Data Isolation",
          desc: "Tenant-scoped vector namespaces and row-level database controls enforcing strict data separation."
        },
        {
          name: "Containerized Cloud Deployment",
          badge: "Cloud Run & Celery",
          desc: "Dockerized workloads orchestrated on Google Cloud Platform with Redis task queues and background workers."
        }
      ]
    }
  ]

  // 4 Pillars of the Engineering Approach (Philosophy & Methodology)
  const engineeringPrinciples = [
    {
      number: "01",
      title: "Grounding Over Speculation",
      summary: "Deterministic software must govern probabilistic models.",
      detail: "In enterprise AI, a polite hallucination is a catastrophic failure. I engineer strict retrieval guardrails, citation verification pipelines, and confidence thresholds so models state 'insufficient evidence' rather than fabricating unsupported claims."
    },
    {
      number: "02",
      title: "Continuous & Rigorous Evaluation",
      summary: "Eyeballing 5 sample prompts is not engineering.",
      detail: "I implement automated evaluation suites tracking Recall@K, Context Precision, Faithfulness, and Answer Relevance. Every prompt adjustment or model swap is benchmarked against regression datasets before hitting production."
    },
    {
      number: "03",
      title: "Fault-Tolerant System Design",
      summary: "External AI APIs will spike, throttle, and fail.",
      detail: "Production AI systems must handle provider downtime and rate limits. I use fallback chains, rate limiting, idempotent queues, and clear failure states."
    },
    {
      number: "04",
      title: "Multi-Tenant Data Isolation & RBAC",
      summary: "Enterprise data must never leak across organizational boundaries.",
      detail: "Security cannot be an afterthought in LLM apps. I implement tenant-scoped vector indexing, row-level database access control, and token-restricted tool permissions ensuring that proprietary enterprise data remains strictly compartmentalized."
    }
  ]

  return (
    <section id="skills" data-nav-theme="light" className="py-20 sm:py-28 bg-[#FAF9F6] border-b border-black/[0.04] scroll-mt-16">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-14">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 pb-6 border-b border-neutral-300 select-none">
          <div>
            <span className="text-[11px] font-bold tracking-[0.25em] uppercase text-neutral-400 block mb-2">
              03 / COMPETENCIES, STACK &amp; METHODOLOGY
            </span>
            <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl text-[#111215] font-normal tracking-tight">
              Engineering Stack &amp; Approach
            </h2>
          </div>
          <p className="mt-4 md:mt-0 text-xs sm:text-sm text-neutral-500 max-w-md font-medium tracking-wide uppercase">
            A practical approach to reliable, grounded, and measurable AI systems.
          </p>
        </div>

        {/* 1. The Production Stack & Skills Breakdown */}
        <div className="mb-20">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <span className="text-xs font-bold tracking-widest uppercase text-neutral-900 flex items-center gap-2">
              <Layers size={15} className="text-neutral-500" />
              Core Technical Stack &amp; Skills
            </span>
            <div className="flex flex-wrap gap-2">
              {stackPillars.map((p, idx) => (
                <button
                  key={p.id}
                  onClick={() => setActivePillar(idx)}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase transition-all duration-200 cursor-pointer ${
                    activePillar === idx
                      ? 'bg-[#111215] text-white shadow-xs'
                      : 'bg-white border border-neutral-200 text-neutral-600 hover:text-black hover:border-neutral-400'
                  }`}
                >
                  {p.title.split('&')[0].trim()}
                </button>
              ))}
            </div>
          </div>

          {/* Active Pillar Card */}
          {(() => {
            const pillar = stackPillars[activePillar]
            const Icon = pillar.icon
            return (
              <div className="bg-white rounded-3xl border border-neutral-200/90 p-6 sm:p-10 shadow-xs transition-all duration-300">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-neutral-100">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-neutral-100 flex items-center justify-center text-neutral-900 shrink-0 mt-0.5">
                      <Icon size={24} />
                    </div>
                    <div>
                      <h3 className="font-editorial text-2xl sm:text-3xl text-[#111215] font-normal tracking-tight">
                        {pillar.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-neutral-500 font-medium tracking-wide uppercase mt-1">
                        {pillar.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Technology Badges */}
                  <div className="flex flex-wrap gap-1.5 max-w-lg">
                    {pillar.technologies.map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-3 py-1 rounded-lg bg-neutral-50 border border-neutral-200/80 text-[11px] font-mono text-neutral-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* 4 Detailed Capabilities for this Pillar with Micro-Diagrams */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-8">
                  {pillar.skills.map((item, sIdx) => (
                    <div
                      key={sIdx}
                      className="p-5 rounded-2xl bg-white border border-neutral-200/80 hover:border-neutral-300 shadow-2xs hover:shadow-xs transition-all flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <div className="flex items-center gap-2">
                            <CheckCircle2 size={15} className="text-emerald-600 shrink-0" />
                            <h4 className="font-bold text-sm text-[#111215] tracking-tight">
                              {item.name}
                            </h4>
                          </div>
                          {item.badge && (
                            <span className="text-[10px] font-mono font-medium px-2 py-0.5 rounded-md bg-neutral-100 text-neutral-600 shrink-0 border border-neutral-200/60">
                              {item.badge}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-neutral-600 leading-relaxed font-normal mb-3">
                          {item.desc}
                        </p>
                      </div>

                      {/* Architecture Micro-Diagram */}
                      <div className="bg-[#FAF9F6] border border-black/[0.06] rounded-xl p-2.5 mt-2 overflow-hidden flex items-center justify-center">
                        <SkillDiagram pillarId={pillar.id} index={sIdx} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )
          })()}
        </div>

        {/* 2. The Engineering Approach (Methodology & Architecture Philosophy) */}
        <div>
          <div className="mb-8">
            <span className="text-xs font-bold tracking-widest uppercase text-neutral-900 flex items-center gap-2 mb-2">
              <ShieldCheck size={16} className="text-neutral-500" />
              The Engineering Approach &amp; Philosophy
            </span>
            <p className="text-sm text-neutral-500 font-light">
              How I solve the reliability, evaluation, and security challenges that emerge when AI moves to production.
            </p>
          </div>

          {/* Set of 2 cards based on approachSet (0: principles 01 & 02, 1: principles 03 & 04) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 transition-all duration-300">
            {engineeringPrinciples.slice(approachSet * 2, approachSet * 2 + 2).map((principle) => (
              <div
                key={principle.number}
                className="bg-white p-6 sm:p-8 rounded-3xl border border-neutral-200/90 shadow-xs flex flex-col justify-between hover:border-neutral-300 transition-all duration-300 group min-h-[280px]"
              >
                <div>
                  <div className="flex items-center justify-between mb-4 pb-3 border-b border-neutral-100">
                    <span className="font-mono text-xs font-bold tracking-widest text-neutral-400">
                      {principle.number} / PRINCIPLE
                    </span>
                    <span className="w-2 h-2 rounded-full bg-neutral-200 group-hover:bg-neutral-900 transition-colors" />
                  </div>

                  <h3 className="font-editorial text-xl sm:text-2xl text-[#111215] font-normal tracking-tight mb-1.5">
                    {principle.title}
                  </h3>
                  <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-4">
                    {principle.summary}
                  </p>
                  <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed font-normal">
                    {principle.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Visual Pagination Dots (2 Dots for Set 1 & Set 2) */}
          <div className="flex items-center justify-center gap-3 mt-8 select-none">
            <button
              type="button"
              onClick={() => setApproachSet(0)}
              className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                approachSet === 0
                  ? 'w-8 bg-[#111215] shadow-xs'
                  : 'w-2.5 bg-neutral-300 hover:bg-neutral-500'
              }`}
              aria-label="Set 1"
            />
            <button
              type="button"
              onClick={() => setApproachSet(1)}
              className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                approachSet === 1
                  ? 'w-8 bg-[#111215] shadow-xs'
                  : 'w-2.5 bg-neutral-300 hover:bg-neutral-500'
              }`}
              aria-label="Set 2"
            />
          </div>
        </div>

      </div>
    </section>
  )
}
