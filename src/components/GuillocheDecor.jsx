import React from 'react'

export default function GuillocheDecor({ className = '' }) {
  return (
    <svg 
      className={`pointer-events-none select-none text-neutral-400/25 ${className}`} 
      viewBox="0 0 400 400" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Concentric fine geometric orbital rings */}
      {[40, 70, 100, 130, 160, 190, 220, 250, 280, 310, 340, 370].map((radius, idx) => (
        <circle
          key={idx}
          cx="200"
          cy="200"
          r={radius}
          stroke="currentColor"
          strokeWidth="0.75"
          strokeDasharray={idx % 2 === 0 ? "3 3" : undefined}
          opacity={0.35 + (idx % 3) * 0.15}
        />
      ))}
      {/* Delicate axis lines */}
      <line x1="200" y1="20" x2="200" y2="380" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 4" opacity="0.3" />
      <line x1="20" y1="200" x2="380" y2="200" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 4" opacity="0.3" />
      <circle cx="200" cy="200" r="4" fill="currentColor" opacity="0.5" />
    </svg>
  )
}
