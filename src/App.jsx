import React from 'react'
import { Routes, Route } from 'react-router-dom'
import ScrollToTop from './components/ScrollToTop'
import HomePage from './pages/HomePage'
import SkillsPage from './pages/SkillsPage'
import ExperiencePage from './pages/ExperiencePage'

const ArchitecturePage = React.lazy(() => import('./pages/ArchitecturePage'))

function ArchitectureRoute() {
  return (
    <React.Suspense fallback={<div className="min-h-screen bg-[#FAF9F6] p-10 text-[#111215]" role="status">Loading architecture explorer…</div>}>
      <ArchitecturePage />
    </React.Suspense>
  )
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/skills" element={<SkillsPage />} />
        <Route path="/experience" element={<ExperiencePage />} />
        <Route path="/projects/architecture" element={<ArchitectureRoute />} />
        <Route path="/projects/architecture/:projectId" element={<ArchitectureRoute />} />
        {/* Fallback route */}
        <Route path="*" element={<HomePage />} />
      </Routes>
    </>
  )
}
