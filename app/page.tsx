'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function Home() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [hearts, setHearts] = useState<Array<{ id: number; left: number; delay: number; duration: number }>>([])
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
    // Generate hearts only on client after hydration
    const newHearts = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 0.5,
      duration: 3 + Math.random() * 2,
    }))
    setHearts(newHearts)

    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <main className="relative w-full h-screen overflow-hidden bg-gradient-to-br from-background via-background to-accent/20">
      {/* Floating hearts background */}
      {isClient && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {hearts.map((heart) => (
            <div
              key={heart.id}
              className="absolute text-accent text-4xl opacity-60 animate-pulse"
              style={{
                left: `${heart.left}%`,
                top: '-20px',
                animation: `float ${heart.duration}s ease-in infinite`,
                animationDelay: `${heart.delay}s`,
              }}
            >
              ♥
            </div>
          ))}
        </div>
      )}

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center px-4">
        <div className="text-center max-w-2xl">
          {/* Decorative elements */}
          <div className="mb-8 flex justify-center gap-4">
            <span className="text-5xl animate-bounce" style={{ animationDelay: '0s' }}>
              ✨
            </span>
            <span className="text-5xl animate-bounce" style={{ animationDelay: '0.2s' }}>
              💕
            </span>
            <span className="text-5xl animate-bounce" style={{ animationDelay: '0.4s' }}>
              ✨
            </span>
          </div>

          {/* Main heading */}
          <h1 className="text-6xl md:text-7xl font-bold text-primary mb-6 drop-shadow-lg">
            Happy
            <br />
            Valentine&apos;s Day
          </h1>

          {/* Subheading with mystery */}
          <p className="text-xl md:text-2xl text-foreground/80 mb-8 font-light leading-relaxed">
            There&apos;s something special waiting for you...
          </p>

          {/* Intriguing message */}
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 mb-8 border-2 border-accent/30">
            <p className="text-lg text-foreground italic mb-4">
              &quot;You make my heart skip a beat in the most unexpected ways.&quot;
            </p>
            <p className="text-sm text-muted-foreground">
              Click below to see what I have to say...
            </p>
          </div>

          {/* Call to action button */}
          <Link
            href="/prove-love"
            className="inline-block px-12 py-4 bg-primary text-white text-lg font-semibold rounded-full hover:bg-primary/90 transition-all duration-300 transform hover:scale-105 cursor-pointer shadow-lg hover:shadow-2xl"
          >
            Enter My Heart 💕
          </Link>

          {/* Decorative bottom text */}
          <div className="mt-16 text-accent/60 text-sm">
            <p>~ A message just for you ~</p>
          </div>
        </div>
      </div>

      {/* CSS animations */}
      <style jsx>{`
        @keyframes float {
          0% {
            transform: translateY(0) translateX(0);
            opacity: 0;
          }
          10% {
            opacity: 0.6;
          }
          90% {
            opacity: 0.6;
          }
          100% {
            transform: translateY(100vh) translateX(50px);
            opacity: 0;
          }
        }
      `}</style>
    </main>
  )
}
