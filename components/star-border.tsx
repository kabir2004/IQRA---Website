"use client"

import React from 'react'

interface StarBorderProps {
  children: React.ReactNode
  className?: string
  color?: string
  speed?: string
  thickness?: number
}

const StarBorder = ({
  className = '',
  color = 'rgba(55,50,47,0.3)',
  speed = '8s',
  thickness = 1,
  children,
}: StarBorderProps) => {
  return (
    <div
      className={`relative inline-block overflow-hidden ${className}`}
      style={{
        padding: `${thickness}px 0`,
      }}
    >
      {/* Bottom gradient */}
      <div
        className="absolute w-[300%] h-[50%] opacity-70 -bottom-3 -right-[250%] rounded-[50%] z-0 animate-star-movement-bottom"
        style={{
          background: `radial-gradient(circle, ${color}, transparent 10%)`,
          animationDuration: speed,
        }}
      />

      {/* Top gradient */}
      <div
        className="absolute opacity-70 w-[300%] h-[50%] -top-3 -left-[250%] rounded-[50%] z-0 animate-star-movement-top"
        style={{
          background: `radial-gradient(circle, ${color}, transparent 10%)`,
          animationDuration: speed,
        }}
      />

      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  )
}

export default StarBorder
