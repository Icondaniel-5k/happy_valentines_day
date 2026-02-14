'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function Padlock() {
  const [noClicked, setNoClicked] = useState(0)
  const [showSadEmoji, setShowSadEmoji] = useState(false)
  const [yesClicked, setYesClicked] = useState(false)

  const sadMessages = [
    'You don\'t love me?',
    'That breaks my heart...',
    'Are you sure?',
    'My heart is sinking...',
    'Please reconsider...',
    'I\'m so sad right now...',
    'You\'re breaking my heart!',
  ]

  const handleNoClick = () => {
    setNoClicked(noClicked + 1)
    setShowSadEmoji(true)
  }

  const handleYesClick = () => {
    setYesClicked(true)
  }

  if (yesClicked) {
    return (
      <main className="relative w-full h-screen bg-gradient-to-br from-background via-background to-accent/20 flex items-center justify-center overflow-hidden">
        {/* Unlock animation background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 animate-pulse bg-accent/20"></div>
          {Array.from({ length: 30 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-primary rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animation: `burst ${0.8}s ease-out forwards`,
                animationDelay: `${(i * 0.03)}s`,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 text-center">
          <div className="mb-8 text-7xl animate-bounce">🔓</div>
          <h2 className="text-4xl font-bold text-primary mb-4">Unlocked!</h2>
          <p className="text-xl text-foreground/80 mb-8">
            You&apos;ve unlocked my heart...
          </p>

          <Link
            href="/letter"
            className="inline-block px-12 py-4 bg-primary text-white text-lg font-semibold rounded-full hover:bg-primary/90 transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            Read My Letter 💌
          </Link>
        </div>

        <style jsx>{`
          @keyframes burst {
            0% {
              transform: translate(0, 0);
              opacity: 1;
            }
            100% {
              transform: translate(${(Math.random() - 0.5) * 200}px, ${(Math.random() - 0.5) * 200}px);
              opacity: 0;
            }
          }
        `}</style>
      </main>
    )
  }

  const noButtonSize = Math.max(100 - noClicked * 20, 0)
  const yesButtonSize = 100 + noClicked * 5

  return (
    <main className="relative w-full h-screen bg-gradient-to-br from-background via-background to-accent/20 flex items-center justify-center overflow-hidden px-4">
      {/* Sad emoji indicator */}
      {showSadEmoji && (
        <div className="fixed top-1/4 right-8 z-50 animate-pulse">
          <div className="relative">
            <div className="text-6xl">😢</div>
            <div className="absolute -top-16 right-0 bg-white shadow-lg rounded-lg p-4 w-48 border-2 border-primary">
              <div className="relative">
                <div className="absolute -top-2 right-6 w-4 h-4 bg-white border-t-2 border-r-2 border-primary rotate-45"></div>
                <p className="text-sm text-foreground font-medium">
                  {sadMessages[Math.min(noClicked, sadMessages.length - 1)]}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="relative z-10 text-center max-w-2xl">
        {/* Padlock icon */}
        <div className="mb-12 text-8xl animate-bounce">🔒</div>

        {/* Question */}
        <h1 className="text-4xl md:text-5xl font-bold text-primary mb-12">
          Do you love me?
        </h1>

        {/* Buttons with dynamic sizing */}
        <div className="flex gap-6 justify-center flex-wrap">
          <button
            onClick={handleYesClick}
            style={{
              transform: `scale(${(100 + noClicked * 5) / 100})`,
            }}
            className="px-12 py-4 bg-primary text-white text-lg font-semibold rounded-full hover:bg-primary/90 transition-all duration-300 shadow-lg whitespace-nowrap"
          >
            Yes 💕
          </button>

          {Math.max(100 - noClicked * 20, 0) > 0 && (
            <button
              onClick={handleNoClick}
              style={{
                transform: `scale(${Math.max(100 - noClicked * 20, 0) / 100})`,
              }}
              className="px-12 py-4 bg-red-500 text-white text-lg font-semibold rounded-full hover:bg-red-600 transition-all duration-300 shadow-lg whitespace-nowrap"
            >
              No
            </button>
          )}
        </div>

        {noClicked >= 5 && (
          <p className="mt-8 text-lg text-primary font-semibold animate-pulse">
            The "No" button is giving up... Just say Yes! 😢
          </p>
        )}
      </div>

      <style jsx>{`
        @keyframes heartbeat {
          0%,
          100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.1);
          }
        }
      `}</style>
    </main>
  )
}
