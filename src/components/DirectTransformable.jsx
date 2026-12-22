import React, { useState, useEffect, useRef } from 'react'
import { Move, RotateCcw } from 'lucide-react'

export default function DirectTransformable({
  id,
  defaultText = '',
  defaultX = 0,
  defaultY = 0,
  defaultScale = 1,
  isSelected = false,
  onSelect,
  className = '',
  renderContent,
  children,
  singleLine = false,
  origin = 'top left',
  title = 'Click to edit, drag or resize',
}) {
  const [posX, setPosX] = useState(() => {
    const saved = localStorage.getItem(`hero_pos_${id}`)
    if (saved) {
      try { return JSON.parse(saved).x ?? defaultX } catch (e) {}
    }
    return defaultX
  })

  const [posY, setPosY] = useState(() => {
    const saved = localStorage.getItem(`hero_pos_${id}`)
    if (saved) {
      try { return JSON.parse(saved).y ?? defaultY } catch (e) {}
    }
    return defaultY
  })

  const [scale, setScale] = useState(() => {
    const saved = localStorage.getItem(`hero_scale_${id}`)
    return saved ? Number(saved) : defaultScale
  })

  const [text, setText] = useState(() => {
    const saved = localStorage.getItem(`hero_text_${id}`)
    if (saved && saved !== 'APPLIED AI ENGINEER' && saved !== 'Building AI Systems That Actually Ship.' && !(id === 'name' && saved === 'TUSHAR')) {
      return saved
    }
    return defaultText ?? ''
  })

  const isDraggingRef = useRef(false)
  const isResizingRef = useRef(false)

  // Drag move logic
  const handleDragStart = (e) => {
    e.stopPropagation()
    isDraggingRef.current = true
    const startMouseX = e.clientX
    const startMouseY = e.clientY
    const startPosX = posX
    const startPosY = posY

    const handleMouseMove = (moveEvent) => {
      if (!isDraggingRef.current) return
      const dx = moveEvent.clientX - startMouseX
      const dy = moveEvent.clientY - startMouseY
      const newX = Math.round(startPosX + dx)
      const newY = Math.round(startPosY + dy)
      setPosX(newX)
      setPosY(newY)
    }

    const handleMouseUp = (upEvent) => {
      if (!isDraggingRef.current) return
      isDraggingRef.current = false
      const dx = upEvent.clientX - startMouseX
      const dy = upEvent.clientY - startMouseY
      const finalX = Math.round(startPosX + dx)
      const finalY = Math.round(startPosY + dy)
      setPosX(finalX)
      setPosY(finalY)
      localStorage.setItem(`hero_pos_${id}`, JSON.stringify({ x: finalX, y: finalY }))
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseup', handleMouseUp)
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseup', handleMouseUp)
  }

  // Corner resize logic
  const handleResizeStart = (e, corner) => {
    e.stopPropagation()
    e.preventDefault()
    isResizingRef.current = true
    const startMouseX = e.clientX
    const startMouseY = e.clientY
    const startScale = scale

    const handleMouseMove = (moveEvent) => {
      if (!isResizingRef.current) return
      const dx = moveEvent.clientX - startMouseX
      const dy = moveEvent.clientY - startMouseY
      
      let delta = 0
      if (corner === 'se') delta = (dx + dy) / 2
      else if (corner === 'sw') delta = (-dx + dy) / 2
      else if (corner === 'ne') delta = (dx - dy) / 2
      else if (corner === 'nw') delta = (-dx - dy) / 2

      const newScale = Math.max(0.35, Math.min(3.5, Number((startScale + delta * 0.005).toFixed(2))))
      setScale(newScale)
    }

    const handleMouseUp = (upEvent) => {
      if (!isResizingRef.current) return
      isResizingRef.current = false
      const dx = upEvent.clientX - startMouseX
      const dy = upEvent.clientY - startMouseY
      
      let delta = 0
      if (corner === 'se') delta = (dx + dy) / 2
      else if (corner === 'sw') delta = (-dx + dy) / 2
      else if (corner === 'ne') delta = (dx - dy) / 2
      else if (corner === 'nw') delta = (-dx - dy) / 2

      const finalScale = Math.max(0.35, Math.min(3.5, Number((startScale + delta * 0.005).toFixed(2))))
      setScale(finalScale)
      localStorage.setItem(`hero_scale_${id}`, finalScale.toString())
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseup', handleMouseUp)
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseup', handleMouseUp)
  }

  // Keyboard nudging when selected (like Figma/Canva)
  useEffect(() => {
    if (!isSelected) return

    const handleKeyDown = (e) => {
      if (document.activeElement?.getAttribute('contenteditable') === 'true') {
        return
      }

      const step = e.shiftKey ? 10 : 1
      if (e.key === 'ArrowUp') {
        e.preventDefault()
        setPosY((prevY) => {
          const nextY = prevY - step
          localStorage.setItem(`hero_pos_${id}`, JSON.stringify({ x: posX, y: nextY }))
          return nextY
        })
      } else if (e.key === 'ArrowDown') {
        e.preventDefault()
        setPosY((prevY) => {
          const nextY = prevY + step
          localStorage.setItem(`hero_pos_${id}`, JSON.stringify({ x: posX, y: nextY }))
          return nextY
        })
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        setPosX((prevX) => {
          const nextX = prevX - step
          localStorage.setItem(`hero_pos_${id}`, JSON.stringify({ x: nextX, y: posY }))
          return nextX
        })
      } else if (e.key === 'ArrowRight') {
        e.preventDefault()
        setPosX((prevX) => {
          const nextX = prevX + step
          localStorage.setItem(`hero_pos_${id}`, JSON.stringify({ x: nextX, y: posY }))
          return nextX
        })
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isSelected, id, posX, posY])

  const handleReset = (e) => {
    e.stopPropagation()
    setPosX(defaultX)
    setPosY(defaultY)
    setScale(defaultScale)
    localStorage.removeItem(`hero_pos_${id}`)
    localStorage.removeItem(`hero_scale_${id}`)
  }

  return (
    <div
      onClick={(e) => {
        e.stopPropagation()
        onSelect?.(id)
      }}
      onMouseDown={(e) => {
        if (isSelected && e.target.getAttribute('contenteditable') !== 'true') {
          handleDragStart(e)
        }
      }}
      style={{
        transform: `translate3d(${posX}px, ${posY}px, 0px) scale(${scale})`,
        transformOrigin: origin,
      }}
      className={`relative transition-shadow ${className || 'inline-block'} ${
        isSelected
          ? 'z-40'
          : 'hover:outline-dashed hover:outline-1 hover:outline-blue-400/60 z-20 cursor-pointer'
      }`}
      title={title}
    >
      {/* DIRECT BOUNDING BOX WITH NODES */}
      {isSelected && (
        <div className="absolute -inset-2 pointer-events-none z-30">
          {/* Border Outline */}
          <div className="absolute inset-0 border border-blue-500 ring-1 ring-blue-500/20 bg-blue-500/[0.02] rounded-xs pointer-events-none" />

          {/* Top Floating Control Bar */}
          <div
            onMouseDown={handleDragStart}
            className="absolute -top-7 left-0 pointer-events-auto flex items-center gap-1.5 px-2 py-0.5 bg-neutral-900 text-white rounded-md text-[10px] font-mono tracking-wider shadow-md select-none cursor-grab active:cursor-grabbing whitespace-nowrap z-40"
          >
            <Move size={11} className="text-blue-400 shrink-0" />
            <span>Drag</span>
            <span className="text-neutral-500">|</span>
            <span>{Math.round(scale * 100)}%</span>
            <button
              type="button"
              onClick={handleReset}
              title="Reset position and size"
              className="ml-1 p-0.5 hover:text-red-400 transition-colors pointer-events-auto cursor-pointer"
            >
              <RotateCcw size={10} />
            </button>
          </div>

          {/* Corner Node Handles (Direct nodes like Figma/Canva) */}
          {/* Top-Left */}
          <div
            onMouseDown={(e) => handleResizeStart(e, 'nw')}
            className="absolute -top-1.5 -left-1.5 w-3 h-3 bg-white border-2 border-blue-600 rounded-[2px] shadow-xs cursor-nwse-resize pointer-events-auto z-40 hover:scale-125 transition-transform"
            title="Drag corner to resize"
          />
          {/* Top-Right */}
          <div
            onMouseDown={(e) => handleResizeStart(e, 'ne')}
            className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-white border-2 border-blue-600 rounded-[2px] shadow-xs cursor-nesw-resize pointer-events-auto z-40 hover:scale-125 transition-transform"
            title="Drag corner to resize"
          />
          {/* Bottom-Left */}
          <div
            onMouseDown={(e) => handleResizeStart(e, 'sw')}
            className="absolute -bottom-1.5 -left-1.5 w-3 h-3 bg-white border-2 border-blue-600 rounded-[2px] shadow-xs cursor-nesw-resize pointer-events-auto z-40 hover:scale-125 transition-transform"
            title="Drag corner to resize"
          />
          {/* Bottom-Right */}
          <div
            onMouseDown={(e) => handleResizeStart(e, 'se')}
            className="absolute -bottom-1.5 -right-1.5 w-3 h-3 bg-white border-2 border-blue-600 rounded-[2px] shadow-xs cursor-nwse-resize pointer-events-auto z-40 hover:scale-125 transition-transform"
            title="Drag corner to resize"
          />
        </div>
      )}

      {/* Content Rendering */}
      <div className="relative z-20">
        {children ? (
          children
        ) : renderContent ? (
          renderContent({ text, setText, isSelected, handleDragStart })
        ) : (
          <div
            contentEditable
            suppressContentEditableWarning
            onBlur={(e) => {
              const val = e.currentTarget.innerText.trim()
              if (val) {
                setText(val)
                localStorage.setItem(`hero_text_${id}`, val)
              }
            }}
            onKeyDown={(e) => {
              if (singleLine && e.key === 'Enter') {
                e.preventDefault()
                e.currentTarget.blur()
              }
            }}
            className={`${className} outline-none cursor-text select-text`}
          >
            {text}
          </div>
        )}
      </div>
    </div>
  )
}
