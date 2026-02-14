'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'

interface Sakura {
  id: number
  left: number
  delay: number
  duration: number
}

export default function Celebration() {
  const [sakuras, setSakuras] = useState<Sakura[]>([])

  useEffect(() => {
    // Generate sakura flowers
    const flowers = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 0.5,
      duration: 4 + Math.random() * 3,
    }))
    setSakuras(flowers)
  }, [])

  return (
    <main className="relative w-full min-h-screen bg-gradient-to-br from-background via-background to-accent/20 flex items-center justify-center overflow-hidden py-12 px-4">
      {/* Falling sakura flowers */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {sakuras.map((sakura) => (
          <div
            key={sakura.id}
            className="absolute text-pink-300 text-2xl"
            style={{
              left: `${sakura.left}%`,
              top: '-10px',
              animation: `fall ${sakura.duration}s linear forwards`,
              animationDelay: `${sakura.delay}s`,
              opacity: 0.7,
            }}
          >
            🌸
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-2xl">
        <div className="mb-8 flex justify-center gap-4">
          <span className="text-5xl animate-bounce">💕</span>
          <span className="text-5xl animate-bounce" style={{ animationDelay: '0.2s' }}>
            🌸
          </span>
          <span className="text-5xl animate-bounce" style={{ animationDelay: '0.4s' }}>
            💕
          </span>
        </div>

        {/* Couple kissing image */}
        <div className="mb-8 rounded-2xl overflow-hidden shadow-2xl border-4 border-accent">
          <Image
            src="/kiss.jpg"
            alt="Couple kissing"
            width={400}
            height={300}
            className="w-full h-auto object-cover"
            priority
          />
        </div>

        {/* Cursive message */}
        <h2 className="text-5xl md:text-6xl font-serif text-primary mb-4 italic drop-shadow-lg">
          I love you
        </h2>

        <p className="text-xl text-foreground/80 mb-8 font-light">
          Forever and always
        </p>

        {/* Decorative line */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="h-px w-12 bg-accent"></div>
          <span className="text-2xl">🌸</span>
          <div className="h-px w-12 bg-accent"></div>
        </div>

        {/* Final message */}
        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 border-2 border-accent/30 mb-8">
          <p className="text-lg text-foreground italic">
            Happy Valentine&apos;s Day to my most precious person. 
            <br />
            Today and every day, I choose you.
          </p>
        </div>

        {/* Navigation */}
        <div className="flex gap-4 justify-center flex-wrap">
          <Link
            href="/"
            className="px-8 py-3 bg-primary text-white font-semibold rounded-full hover:bg-primary/90 transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            Start Over 💕
          </Link>
          <button
            onClick={() => window.location.reload()}
            className="px-8 py-3 bg-accent text-foreground font-semibold rounded-full hover:bg-accent/90 transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            Watch Again 🌸
          </button>
        </div>

        {/* Heart footer */}
        <div className="mt-12 text-accent/60">
          <p className="text-sm">~ Always yours ~</p>
          <p className="text-3xl mt-2">💕</p>
        </div>
      </div>

      {/* CSS animations */}
      <style jsx>{`
        @keyframes fall {
          0% {
            transform: translateY(0) translateX(0) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 0.7;
          }
          90% {
            opacity: 0.7;
          }
          100% {
            transform: translateY(100vh) translateX(50px) rotate(360deg);
            opacity: 0;
          }
        }


      `}</style>
    </main>
  )
}
