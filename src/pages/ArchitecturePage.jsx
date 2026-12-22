import React, { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight, Cpu, Database, Layers, Workflow } from 'lucide-react'
import ArchitectureExplorer from '../components/architecture/ArchitectureExplorer'
import Navbar from '../components/Navbar'
import { architectureProjects } from '../data/architectureProjects'
import { portfolioData } from '../data/portfolioData'

// Filled GitHub mark: no external asset dependency for repository links.
function GitHubMark({ size = 30 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .75a11.25 11.25 0 0 0-3.558 21.922c.562.104.768-.244.768-.542 0-.267-.01-.974-.015-1.912-3.13.68-3.79-1.508-3.79-1.508-.512-1.3-1.25-1.646-1.25-1.646-1.023-.7.077-.686.077-.686 1.13.08 1.724 1.16 1.724 1.16 1.006 1.723 2.64 1.225 3.283.936.102-.728.394-1.225.716-1.507-2.498-.284-5.124-1.25-5.124-5.564 0-1.23.44-2.234 1.16-3.022-.116-.285-.503-1.43.11-2.98 0 0 .945-.302 3.094 1.154A10.77 10.77 0 0 1 12 6.176c.956.004 1.918.129 2.817.379 2.148-1.456 3.091-1.154 3.091-1.154.615 1.55.228 2.695.112 2.98.722.788 1.158 1.792 1.158 3.022 0 4.325-2.63 5.277-5.136 5.556.404.35.765 1.041.765 2.099 0 1.516-.014 2.739-.014 3.111 0 .301.203.652.774.541A11.252 11.252 0 0 0 12 .75Z" /></svg>
}

const projectIcons = { copyagent: Workflow, 'brand-dna': Layers, rag: Database, 'llm-gateway': Cpu }

function ArchitectureHeroArt() {
  return (
    <svg className="ap-hero-art" viewBox="0 0 440 250" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="ap-core-glow"><stop stopColor="#e83627" stopOpacity=".27" /><stop offset="1" stopColor="#e83627" stopOpacity="0" /></radialGradient>
        <linearGradient id="ap-core-fill" x1="180" y1="80" x2="260" y2="160" gradientUnits="userSpaceOnUse"><stop stopColor="#51221e" /><stop offset="1" stopColor="#1c1418" /></linearGradient>
      </defs>
      <ellipse cx="220" cy="125" rx="190" ry="120" fill="url(#ap-core-glow)" />
      <ellipse cx="220" cy="125" rx="170" ry="87" stroke="#763b32" strokeOpacity=".5" strokeDasharray="2 7" />
      <ellipse cx="220" cy="125" rx="110" ry="110" stroke="#763b32" strokeOpacity=".25" />
      <path d="M84 68H145L187 110M356 68H295L253 110M84 186H145L187 140M356 186H295L253 140" stroke="#bd4b3e" strokeOpacity=".65" />
      <path d="M84 68H145L160 83M356 186H295L280 171" stroke="#ff6951" strokeWidth="2" />
      {[[84,68],[356,68],[84,186],[356,186]].map(([x,y], index) => {
        const Icon = [Database, Cpu, Layers, Workflow][index]
        return <g key={index}><rect x={x-24} y={y-24} width="48" height="48" rx="13" fill="#17181f" stroke="#734138" /><Icon x={x-9} y={y-9} width={18} height={18} color="#d9afa1" /><circle cx={x+20} cy={y-20} r="3" fill="#f05a43" /></g>
      })}
      <rect x="180" y="85" width="80" height="80" rx="23" fill="url(#ap-core-fill)" stroke="#e25c45" />
      <Workflow x={204} y={109} width={32} height={32} color="#ffb099" strokeWidth={1.2} />
      <circle cx="220" cy="15" r="3" fill="#ad4b3e" /><circle cx="220" cy="235" r="3" fill="#ad4b3e" />
    </svg>
  )
}

export default function ArchitecturePage() {
  const { projectId = 'copyagent' } = useParams()
  const project = architectureProjects.find(item => item.id === projectId)
  useEffect(() => {
    const oldTitle = document.title
    document.title = `${project?.name ?? 'Architecture'} | ${portfolioData.personal.name}`
    return () => { document.title = oldTitle }
  }, [project])

  if (!project) return <main className="architecture-page"><div className="ap-shell"><Link className="ap-back" to="/projects/architecture"><ArrowLeft size={15} /> All architecture diagrams</Link><div className="ap-intro"><div><h1>Diagram not found.</h1><p>Choose one of the documented projects in the architecture explorer.</p></div></div></div></main>

  return (
    <main className="architecture-page" data-nav-theme="light">
      <Navbar activeSection="projects" />
      <div className="ap-shell">
        <header className="ap-header"><Link className="ap-back" to="/#folders"><ArrowLeft size={15} /> Back to projects</Link><Link className="ap-wordmark" to="/">{portfolioData.personal.shortName} / ENGINEERING</Link></header>
        <div className="ap-intro">
          <div><span className="ap-eyebrow"><Workflow size={14} /> Projects / Architecture</span><h1>Beyond the <span>interface.</span></h1><p>Explore how the systems connect. Follow a request, inspect a component, and see the reasoning behind each boundary.</p></div>
          <div className="ap-hero-side">
            <ArchitectureHeroArt />
            <a className="ap-repo-link" href={project.repo ?? portfolioData.personal.github} target="_blank" rel="noopener noreferrer"><GitHubMark /><span><strong>{project.repo ? 'Explore the project on GitHub' : 'Discover more work on GitHub'}</strong><small>{project.repo ? 'Source, documentation & implementation updates' : 'Repositories & technical project details'}</small></span><ArrowUpRight size={20} /></a>
          </div>
        </div>
        <nav className="ap-project-nav" aria-label="Project architecture diagrams">
          {architectureProjects.map((item, index) => {
            const Icon = projectIcons[item.id]
            return <Link key={item.id} to={`/projects/architecture/${item.id}`} aria-current={item.id === project.id ? 'page' : undefined}><Icon size={14} aria-hidden="true" /><span>0{index + 1}</span>{item.name}</Link>
          })}
        </nav>
        <div className="ap-body">
          <div className="ap-project-content">
            <section aria-labelledby="ap-project-title">
              <div className="ap-project-heading"><div><span className="ap-eyebrow">{project.eyebrow}</span><h2 id="ap-project-title">{project.title}</h2><p>{project.description}</p></div></div>
              <ArchitectureExplorer key={project.id} project={project} />
            </section>
          </div>
        </div>
        <footer className="ap-footer"><span>Production System Architecture</span><Link className="ap-back" to="/#folders">Return to portfolio <ArrowRight size={13} /></Link></footer>
      </div>
    </main>
  )
}
