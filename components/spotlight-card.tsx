"use client"

import { useRef } from 'react'

interface SpotlightCardProps {
  children: React.ReactNode
  className?: string
  spotlightColor?: string
}

const SpotlightCard = ({
  children,
  className = '',
  spotlightColor = 'rgba(55,50,47,0.08)'
}: SpotlightCardProps) => {
  const divRef = useRef<HTMLDivElement>(null)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!divRef.current) return

    const rect = divRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    divRef.current.style.setProperty('--mouse-x', `${x}px`)
    divRef.current.style.setProperty('--mouse-y', `${y}px`)
    divRef.current.style.setProperty('--spotlight-color', spotlightColor)
  }

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      className={`relative overflow-hidden ${className}`}
      style={{
        // @ts-ignore - CSS custom properties
        '--mouse-x': '50%',
        '--mouse-y': '50%',
        '--spotlight-color': spotlightColor,
      }}
    >
      {/* Spotlight effect */}
      <div
        className="absolute inset-0 opacity-0 hover:opacity-60 transition-opacity duration-500 pointer-events-none"
        style={{
          background: 'radial-gradient(circle 400px at var(--mouse-x) var(--mouse-y), var(--spotlight-color), transparent 80%)'
        }}
      />
      {children}
    </div>
  )
}

export default SpotlightCard
