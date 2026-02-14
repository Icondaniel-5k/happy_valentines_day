'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function Letter() {
  const [showLetter, setShowLetter] = useState(false)

  return (
    <main className="relative w-full min-h-screen bg-gradient-to-br from-background via-background to-accent/20 flex items-center justify-center py-12 px-4 overflow-hidden">
      {!showLetter ? (
        // Locked letter animation
        <div className="relative z-10 text-center">
          <div className="mb-8 flex justify-center">
            <div className="relative animate-bounce">
              <div className="text-7xl">💌</div>
              <div className="absolute -top-4 -right-4 text-5xl animate-spin">🔓</div>
            </div>
          </div>

          <h2 className="text-4xl font-bold text-primary mb-4">My Love Letter</h2>
          <p className="text-lg text-foreground/80 mb-8">
            A message from my heart to yours...
          </p>

          <button
            onClick={() => setShowLetter(true)}
            className="px-12 py-4 bg-primary text-white text-lg font-semibold rounded-full hover:bg-primary/90 transition-all duration-300 transform hover:scale-105 shadow-lg mb-4"
          >
            Open the Letter 💌
          </button>
        </div>
      ) : (
        // Letter content
        <div className="relative z-10 max-w-2xl w-full bg-white/80 backdrop-blur-sm rounded-2xl p-8 md:p-12 border-2 border-accent/30 shadow-2xl">
          <div className="mb-8 text-right text-accent/60 italic text-sm">
            ~ A letter from my heart ~
          </div>

          <h3 className="text-2xl md:text-3xl font-bold text-primary mb-6 text-center">
            My Dearest Princess
          </h3>

          <div className="text-foreground/90 space-y-4 leading-relaxed text-lg">
            <p>
              Where do I even begin? You&apos;ve made me question everything I thought I knew about love. 
              When I first saw you, there was a spark I couldn&apos;t explain. I remember thinking, "Maybe this 
              is just infatuation," but as days turned into weeks and weeks into months, I realized something 
              extraordinary was happening.
            </p>

            <p>
              You see, I used to be someone who walked through life with uncertainty, never really knowing 
              where things were headed or if anything would stick. But then you came along, and suddenly, 
              the uncertainty didn&apos;t scare me anymore. Instead, it became an adventure I wanted to take 
              with you by my side.
            </p>

            <p>
              I can&apos;t believe how unpredictable our love story has been. Every moment with you feels like 
              a beautiful surprise that I didn&apos;t know I needed. From those nervous first conversations to 
              the inside jokes that only we understand, from the quiet moments where we just sit together to 
              the times we can&apos;t stop laughing—it&apos;s all been so perfectly imperfect.
            </p>

            <p>
              What amazes me most is how you see me. You know all my flaws, all my insecurities, every 
              imperfect part of me, and yet you chose to stay. You chose to love me. Do you have any idea 
              how rare that is? How precious that makes you to me?
            </p>

            <p>
              There have been moments where I look at you and think, "I can&apos;t believe she&apos;s mine." 
              Those moments terrify me a little because now I understand what it means to have something 
              you absolutely cannot afford to lose. The thought of a future without you doesn&apos;t just sadden 
              me—it breaks me. You&apos;ve become essential to me, like breathing.
            </p>

            <p>
              You are my calm in chaos, my laughter during hard times, my home no matter where we are. 
              You are the person I want to tell everything to, the one whose opinion matters most, the 
              one whose hand I want to hold through all of life&apos;s adventures.
            </p>

            <p>
              I love your strength, your kindness, your weird sense of humor, the way you care so deeply 
              about the people you love, and even the way you steal the blankets at night. I love all of 
              you—the good, the bad, and the beautifully human parts.
            </p>

            <p>
              So on this Valentine&apos;s Day and every day after, I want you to know that you are 
              everything to me. You are my greatest love story, my most unexpected blessing, and my 
              forever person. I promise to spend the rest of my life cherishing you, supporting you, 
              and loving you with everything I have.
            </p>

            <p className="font-semibold">
              Forever yours,
              <br />
              The one who loves you more each day
            </p>
          </div>

          <div className="mt-8 pt-8 border-t border-accent/20 text-center">
            <Link
              href="/celebration"
              className="inline-block px-12 py-4 bg-primary text-white text-lg font-semibold rounded-full hover:bg-primary/90 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              See My Celebration 💕
            </Link>
          </div>
        </div>
      )}
    </main>
  )
}
