import React from 'react'
import StringTieFooter from '@/components/ui/string-tie-footer'
import { portfolioData } from '@/data/portfolioData'

export default function PortfolioFooter() {
  const { personal } = portfolioData
  const linkedinLabel = personal.linkedin.replace(/^https?:\/\//, '')
  const githubLabel = personal.github.replace(/^https?:\/\//, '')

  return (
    <StringTieFooter
      meta={[]}
      title="Thank"
      titleAccent="You"
      tapes={['Looking Forward to', 'Connect with You!']}
      email={personal.email}
      phone={personal.phoneFormatted}
      links={[
        { label: linkedinLabel, href: personal.linkedin },
        { label: githubLabel, href: personal.github },
        { label: 'Resume (PDF)', href: personal.resumeUrl },
      ]}
      regards="Warm Regards,"
      signatureText={personal.name}
      signatureLabel={`Signed, ${personal.name}`}
      note={{
        kicker: 'A note, tucked inside',
        text: 'Open to applied AI engineering roles — RAG, multi-model systems, and production reliability. Write anytime, I read every message.',
        cta: 'Write to me',
      }}
      height="82svh"
      fontDisplay="'Playfair Display', 'DM Serif Display', Georgia, serif"
      fontSans="'Plus Jakarta Sans', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
      fontScript="'Caveat', 'Snell Roundhand', 'Segoe Script', 'Brush Script MT', cursive"
    />
  )
}
