import React, { useEffect, useId, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Activity, ArrowRight, Box, ChevronDown, ChevronLeft, ChevronRight, Cpu, Database, Expand, Layers, LayoutGrid, List, Minus, MousePointer2, Plus, RotateCcw, Server, Workflow, X } from 'lucide-react'
import { implementationStatuses } from '../../data/architectureProjects'
import { connectionPath, fitView, layoutGraph, NODE_HEIGHT, NODE_WIDTH, zoomAt } from './geometry'
import './architecture.css'

const types = {
  client: { icon: LayoutGrid, label: 'Interface', color: '#d8dce8' },
  service: { icon: Server, label: 'Service', color: '#a6b9ec' },
  storage: { icon: Database, label: 'Storage', color: '#6ed4bd' },
  provider: { icon: Cpu, label: 'Provider', color: '#c3a9ed' },
  queue: { icon: Layers, label: 'Queue', color: '#e3be7b' },
  worker: { icon: Workflow, label: 'Worker', color: '#8fcae3' },
  observability: { icon: Activity, label: 'Observability', color: '#e5a7a0' },
  group: { icon: Box, label: 'Layer', color: '#a6b9ec' },
}

function Status({ status }) {
  return <span className={`ae-status ae-status-${status}`}><i aria-hidden="true" />{implementationStatuses[status].label}</span>
}

export default function ArchitectureExplorer({ project }) {
  const uniqueId = useId().replace(/:/g, '')
  const canvasRef = useRef(null)
  const panelRef = useRef(null)
  const pointers = useRef(new Map())
  const lastNode = useRef(null)
  const [selected, setSelected] = useState(null)
  const [showAdvanced, setShowAdvanced] = useState(false)
  const [expandedGroups, setExpandedGroups] = useState(project.groups.map(group => group.id))
  const [mode, setMode] = useState(() => window.matchMedia('(max-width: 639px)').matches ? 'outline' : 'diagram')
  const [view, setView] = useState({ x: 20, y: 20, scale: 0.7 })
  const [dragging, setDragging] = useState(false)
  const [step, setStep] = useState(null)
  const graph = useMemo(() => layoutGraph(project, expandedGroups, showAdvanced), [project, expandedGroups, showAdvanced])
  const node = project.nodes.find(item => item.id === selected)
  const hasAdvanced = project.groups.some(group => group.advanced)

  function fit() {
    const element = canvasRef.current
    if (element) setView(fitView(element.clientWidth, element.clientHeight, graph.width, graph.height))
  }

  useEffect(() => {
    const element = canvasRef.current
    if (!element || mode !== 'diagram') return
    const update = () => setView(fitView(element.clientWidth, element.clientHeight, graph.width, graph.height))
    update()
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', update)
      return () => window.removeEventListener('resize', update)
    }
    const observer = new ResizeObserver(update)
    observer.observe(element)
    return () => observer.disconnect()
  }, [graph.width, graph.height, mode])

  useEffect(() => {
    const element = canvasRef.current
    if (!element || mode !== 'diagram') return
    function wheel(event) {
      if (!event.ctrlKey && !event.metaKey) return
      event.preventDefault()
      const bounds = element.getBoundingClientRect()
      setView(current => zoomAt(current, Math.exp(-event.deltaY * 0.003), { x: event.clientX - bounds.left, y: event.clientY - bounds.top }))
    }
    element.addEventListener('wheel', wheel, { passive: false })
    return () => element.removeEventListener('wheel', wheel)
  }, [mode])

  function selectNode(id, target) {
    setSelected(id)
    if (target) lastNode.current = target
    if (window.matchMedia('(max-width: 1023px)').matches) {
      requestAnimationFrame(() => panelRef.current?.scrollIntoView({ block: 'nearest', behavior: 'instant' }))
    }
  }

  function toggleGroup(id) {
    setExpandedGroups(current => current.includes(id) ? current.filter(item => item !== id) : [...current, id])
  }

  function zoom(factor) {
    const element = canvasRef.current
    if (element) setView(current => zoomAt(current, factor, { x: element.clientWidth / 2, y: element.clientHeight / 2 }))
  }

  function canvasKey(event) {
    if (event.target !== event.currentTarget) return
    const moves = { ArrowLeft: [40, 0], ArrowRight: [-40, 0], ArrowUp: [0, 40], ArrowDown: [0, -40] }
    if (moves[event.key]) {
      event.preventDefault()
      const [x, y] = moves[event.key]
      setView(current => ({ ...current, x: current.x + x, y: current.y + y }))
    } else if (['+', '=', '-', '0', 'r', 'R'].includes(event.key)) {
      event.preventDefault()
      if (event.key === '-') zoom(1 / 1.2)
      else if (event.key === '+' || event.key === '=') zoom(1.2)
      else reset()
    }
  }

  function reset() {
    setExpandedGroups(project.groups.map(group => group.id))
    setStep(null)
    setSelected(null)
    fit()
  }

  function pointerDown(event) {
    if (event.button !== 0 || event.target.closest('[data-node], [data-layer]')) return
    event.currentTarget.setPointerCapture(event.pointerId)
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY })
    setDragging(true)
  }

  function pointerMove(event) {
    if (!pointers.current.has(event.pointerId)) return
    const before = [...pointers.current.values()]
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY })
    const after = [...pointers.current.values()]
    if (before.length === 1) {
      setView(current => ({ ...current, x: current.x + after[0].x - before[0].x, y: current.y + after[0].y - before[0].y }))
    } else if (before.length === 2) {
      const distance = points => Math.hypot(points[0].x - points[1].x, points[0].y - points[1].y)
      const center = points => ({ x: (points[0].x + points[1].x) / 2, y: (points[0].y + points[1].y) / 2 })
      const oldCenter = center(before)
      const newCenter = center(after)
      const bounds = canvasRef.current.getBoundingClientRect()
      setView(current => {
        const next = zoomAt(current, distance(after) / (distance(before) || 1), { x: oldCenter.x - bounds.left, y: oldCenter.y - bounds.top })
        return { ...next, x: next.x + newCenter.x - oldCenter.x, y: next.y + newCenter.y - oldCenter.y }
      })
    }
  }

  function pointerUp(event) {
    pointers.current.delete(event.pointerId)
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId)
    setDragging(pointers.current.size > 0)
  }

  function trace(next) {
    const index = Math.max(0, Math.min(project.walkthrough.length - 1, next))
    const id = project.walkthrough[index]
    const target = project.nodes.find(item => item.id === id)
    const group = project.groups.find(item => item.id === target.group)
    if (group.advanced) setShowAdvanced(true)
    setExpandedGroups(current => current.includes(target.group) ? current : [...current, target.group])
    setStep(index)
    selectNode(id)
    // Center the selected component without changing zoom; a walkthrough works after panning too.
    const nextGraph = layoutGraph(project, project.groups.map(item => item.id), showAdvanced || group.advanced)
    const position = nextGraph.nodes.find(item => item.id === id)
    const element = canvasRef.current
    if (element && position) setView(current => ({ ...current, x: element.clientWidth / 2 - (position.x + NODE_WIDTH / 2) * current.scale, y: element.clientHeight / 2 - (position.y + NODE_HEIGHT / 2) * current.scale }))
  }

  if (!project.nodes.length) return <div className="ae-empty" role="status">No architecture components are documented yet.</div>

  return (
    <section className="ae-explorer" aria-label={`${project.name} interactive architecture`}>
      <div className="ae-toolbar">
        <span className="ae-toolbar-title"><span className="ae-live-dot" /> SYSTEM MAP</span>
        <div className="ae-controls">
          <div className="ae-mode-switch" aria-label="Architecture view">
            <button type="button" aria-pressed={mode === 'diagram'} onClick={() => setMode('diagram')}><LayoutGrid size={14} /> Diagram</button>
            <button type="button" aria-pressed={mode === 'outline'} onClick={() => setMode('outline')}><List size={14} /> Outline</button>
          </div>
          {mode === 'diagram' && <>
            <button type="button" aria-label="Zoom out" title="Zoom out" onClick={() => zoom(1 / 1.2)}><Minus size={16} /></button>
            <span className="ae-zoom" aria-live="polite">{Math.round(view.scale * 100)}%</span>
            <button type="button" aria-label="Zoom in" title="Zoom in" onClick={() => zoom(1.2)}><Plus size={16} /></button>
            <button type="button" aria-label="Fit diagram to screen" title="Fit to screen" onClick={fit}><Expand size={16} /></button>
            <button type="button" aria-label="Reset diagram" title="Reset view" onClick={reset}><RotateCcw size={16} /></button>
          </>}
        </div>
      </div>
      <div className={`ae-workspace${node ? ' ae-has-selection' : ''}`}>
        <div className="ae-map-column">
          <div className="ae-layer-controls">
            <span><Layers size={13} /> Layers</span>
            {project.groups.filter(group => !group.advanced || showAdvanced).map(group => (
              <button type="button" key={group.id} aria-expanded={expandedGroups.includes(group.id)} onClick={() => toggleGroup(group.id)}>{group.title}<ChevronDown size={12} className={expandedGroups.includes(group.id) ? '' : 'ae-collapsed-icon'} /></button>
            ))}
            {hasAdvanced && <label className="ae-advanced"><input type="checkbox" checked={showAdvanced} onChange={event => setShowAdvanced(event.target.checked)} /> {project.id === 'llm-gateway' ? 'Show roadmap' : 'Show deeper layers'}</label>}
          </div>
          {mode === 'diagram' ? (
            <svg ref={canvasRef} className={`ae-canvas${dragging ? ' ae-dragging' : ''}`} tabIndex={0} role="group" aria-labelledby={`${uniqueId}-title`} aria-describedby={`${uniqueId}-help`} onKeyDown={canvasKey} onPointerDown={pointerDown} onPointerMove={pointerMove} onPointerUp={pointerUp} onPointerCancel={pointerUp} onLostPointerCapture={event => { pointers.current.delete(event.pointerId); setDragging(pointers.current.size > 0) }}>
              <title id={`${uniqueId}-title`}>{project.name} architecture diagram</title>
              <desc id={`${uniqueId}-help`}>Drag the background to pan. Use zoom controls or Control plus wheel. Focus this canvas and use arrow keys to pan, plus or minus to zoom, zero to reset. Tab to components and press Enter for details. Dashed connections are provisional, in progress, or planned. The Outline view lists all components and connections.</desc>
              <defs>
                <pattern id={`${uniqueId}-grid`} width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="0.7" fill="#d5dce6" /></pattern>
                <marker id={`${uniqueId}-arrow`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#8090ac" /></marker>
              </defs>
              <rect width="100%" height="100%" fill={`url(#${uniqueId}-grid)`} />
              <g transform={`translate(${view.x} ${view.y}) scale(${view.scale})`}>
                {graph.groups.map((group, index) => (
                  <g key={group.id} aria-hidden="true">
                    <rect x={group.x} y={group.y} width={group.width} height={group.height} rx="16" className="ae-layer-box" />
                    <text x={group.x + 20} y={group.y + 31} className="ae-layer-number">0{index + 1}</text>
                    <text x={group.x + 47} y={group.y + 31} className="ae-layer-title">{group.title}</text>
                    <line x1={group.x + 18} x2={group.x + group.width - 18} y1={group.y + 50} y2={group.y + 50} stroke="#252c38" />
                  </g>
                ))}
                {graph.edges.map(edge => {
                  const path = connectionPath(edge.fromNode, edge.toNode)
                  const active = selected === edge.from || selected === edge.to
                  return <g key={edge.id} aria-hidden="true" className={`ae-connection ${active ? 'ae-connection-active' : ''} ${edge.status !== 'documented' ? 'ae-connection-provisional' : ''}`}>
                    <path d={path.d} fill="none" markerEnd={`url(#${uniqueId}-arrow)`} className="ae-wire" />
                    {edge.status === 'documented' && <path d={path.d} fill="none" className="ae-flow" />}
                    <text x={path.labelX} y={path.labelY} className="ae-edge-label" textAnchor={edge.fromNode.group === edge.toNode.group ? 'start' : 'middle'}>{edge.label}</text>
                  </g>
                })}
                {graph.nodes.map(item => {
                  const kind = types[item.type] ?? types.service
                  const Icon = kind.icon
                  const collapsed = item.type === 'group'
                  const status = implementationStatuses[item.status]
                  const activate = event => collapsed ? toggleGroup(item.group) : selectNode(item.id, event.currentTarget)
                  return <g key={item.id} transform={`translate(${item.x} ${item.y})`} role="button" tabIndex={0} data-node={item.id} aria-label={`${item.title}${status ? `, ${status.label}` : ', expand layer'}`} aria-pressed={collapsed ? undefined : selected === item.id} onClick={activate} onKeyDown={event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); activate(event) } }} className={`ae-node ${selected === item.id ? 'ae-node-selected' : ''} ae-node-${item.status ?? 'unverified'}`} style={{ color: kind.color }}>
                    <rect className="ae-node-body" width={NODE_WIDTH} height={NODE_HEIGHT} rx="12" />
                    <rect x="15" y="15" width="30" height="30" rx="8" className="ae-node-icon-box" />
                    <Icon x={22} y={22} width={16} height={16} color={kind.color} aria-hidden="true" />
                    <text x="55" y="34" className="ae-node-kind">{kind.label}</text>
                    <text x="16" y="66" className="ae-node-title">{item.title}</text>
                    <text x="16" y="86" className="ae-node-subtitle">{item.subtitle}</text>
                    <circle cx="205" cy="29" r="3.5" className={`ae-node-status-${item.status ?? 'unverified'}`} />
                  </g>
                })}
              </g>
            </svg>
          ) : (
            <div className="ae-outline" aria-label="Architecture text outline">
              {project.groups.filter(group => !group.advanced || showAdvanced).map(group => (
                <section key={group.id}>
                  <h3>{group.title}</h3>
                  {expandedGroups.includes(group.id) ? project.nodes.filter(item => item.group === group.id).map(item => {
                    const Icon = (types[item.type] ?? types.service).icon
                    return <button type="button" key={item.id} className={`ae-outline-node ${selected === item.id ? 'ae-outline-selected' : ''}`} aria-pressed={selected === item.id} onClick={event => selectNode(item.id, event.currentTarget)}>
                      <Icon size={18} /><span><strong>{item.title}</strong><small>{item.subtitle}</small></span><Status status={item.status} /><ChevronRight size={15} />
                    </button>
                  }) : <button type="button" className="ae-outline-expand" onClick={() => toggleGroup(group.id)}>Expand {group.title}</button>}
                </section>
              ))}
              <details className="ae-text-connections"><summary>Read directional connections</summary><ul>{project.edges.map((edge, index) => <li key={index}>{project.nodes.find(item => item.id === edge.from)?.title} <ArrowRight size={12} aria-hidden="true" /> {project.nodes.find(item => item.id === edge.to)?.title}<small>{edge.label} · {implementationStatuses[edge.status].label}</small></li>)}</ul></details>
            </div>
          )}
          <div className="ae-canvas-footer"><span><MousePointer2 size={12} /> {mode === 'diagram' ? 'Drag to pan · Ctrl + scroll to zoom · Click a node' : 'Select a component to read its role and evidence'}</span><span>Arrows = data direction</span></div>
        </div>
        {node && <aside ref={panelRef} className="ae-detail" tabIndex={-1} aria-label="Selected component details">
            <div className="ae-detail-top"><span>COMPONENT DETAILS</span><button type="button" aria-label="Close component details" onClick={() => { setSelected(null); lastNode.current?.focus() }}><X size={16} /></button></div>
            <div aria-live="polite" aria-atomic="true"><Status status={node.status} /><h3>{node.title}</h3><p>{node.purpose}</p></div>
            <dl>{[['Inputs', node.inputs], ['Outputs', node.outputs], ['Why it exists', node.why], ['Failure modes', node.failures]].map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
            <div className="ae-evidence"><span>IMPLEMENTATION EVIDENCE</span><p>{implementationStatuses[node.status].description}</p>{node.evidence.url ? <a href={node.evidence.url} target="_blank" rel="noopener noreferrer">{node.evidence.label} <ArrowRight size={12} /></a> : <p className="ae-source-path">{node.evidence.path}</p>}</div>
            {node.drilldown && <Link className="ae-drilldown" to={`/projects/architecture/${node.drilldown}`}>Explore {node.drilldown === 'copyagent' ? 'full system' : 'component'} <ArrowRight size={15} /></Link>}
        </aside>}
      </div>
      <div className="ae-bottom-bar">
        <div className="ae-legend" aria-label="Implementation status legend">{Object.entries(implementationStatuses).map(([status, info]) => <span key={status} title={info.description}><Status status={status} /></span>)}</div>
        <div className="ae-trace">
          {step === null ? <button type="button" onClick={() => trace(0)}><Workflow size={14} /> Trace the request <ArrowRight size={14} /></button> : <><span aria-live="polite">Step {step + 1} / {project.walkthrough.length}</span><button type="button" aria-label="Previous request step" disabled={step === 0} onClick={() => trace(step - 1)}><ChevronLeft size={16} /></button><button type="button" aria-label="Next request step" disabled={step === project.walkthrough.length - 1} onClick={() => trace(step + 1)}><ChevronRight size={16} /></button><button type="button" aria-label="End walkthrough" onClick={() => { setStep(null); fit() }}><X size={14} /></button></>}
        </div>
      </div>
    </section>
  )
}
