"use client"

import { useEffect, useState } from "react"

export function RainAnimation() {
  const [raindrops, setRaindrops] = useState<
    Array<{
      id: number
      left: number
      delay: number
      duration: number
      opacity: number
      size: number
    }>
  >([])

  useEffect(() => {
    const drops = Array.from({ length: 80 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 4,
      duration: 3 + Math.random() * 4, // Changed from 1.5-4 to 3-7 seconds
      opacity: 0.3 + Math.random() * 0.3, // Changed from 0.6-1.0 to 0.3-0.6
      size: 0.5 + Math.random() * 0.5, // Changed from 1.5-2.5 to 0.5-1.0
    }))

    setRaindrops(drops)

    const interval = setInterval(() => {
      setRaindrops((prevDrops) =>
        prevDrops.map((drop) => ({
          ...drop,
          left: Math.random() * 100,
          delay: Math.random() * 4,
          duration: 3 + Math.random() * 4,
          opacity: 0.3 + Math.random() * 0.3,
        })),
      )
    }, 8000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {raindrops.map((drop) => (
        <div
          key={drop.id}
          className="absolute"
          style={{
            left: `${drop.left}%`,
            top: "-20px",
            width: `${drop.size * 1.5}px`, // Changed from 3 to 1.5
            height: `${drop.size * 15}px`, // Changed from 25 to 15
            background: `linear-gradient(to bottom, transparent, rgba(59, 130, 246, ${drop.opacity}), rgba(59, 130, 246, ${drop.opacity * 0.8}), transparent)`,
            animation: `rainDrop ${drop.duration}s linear infinite`,
            animationDelay: `${drop.delay}s`,
            borderRadius: "50px",
            boxShadow: `0 0 ${drop.size}px rgba(59, 130, 246, ${drop.opacity * 0.3})`,
          }}
        />
      ))}
    </div>
  )
}
