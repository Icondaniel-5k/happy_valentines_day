'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function ProveLove() {
  const [gameStarted, setGameStarted] = useState(false)
  const [gameWon, setGameWon] = useState(false)
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([])
  const [showError, setShowError] = useState(false)

  const questions = [
    {
      question: 'What is the color of my love for you?',
      options: ['Red', 'Pink', 'Blue', 'Yellow'],
      correct: [0, 1], // Red or Pink
    },
    {
      question: 'How many times a day do I think of you?',
      options: ['Never', 'All the time', 'Sometimes', 'Rarely'],
      correct: 1, // All the time
    },
    {
      question: 'What feeling do you give me?',
      options: ['Confused', 'Complete', 'Tired', 'Bored'],
      correct: 1, // Complete
    },
    {
      question: 'If love was a distance, how far would I go for you?',
      options: ['A few steps', 'To the moon', 'Around the block', 'Nowhere'],
      correct: 1, // To the moon
    },
  ]

  const handleAnswer = (questionIndex: number, answerIndex: number) => {
    const newAnswers = [...selectedAnswers]
    newAnswers[questionIndex] = answerIndex
    setSelectedAnswers(newAnswers)
    setShowError(false)
  }

  const handleSubmit = () => {
    if (selectedAnswers.length < questions.length) {
      setShowError(true)
      return
    }

    const allCorrect = selectedAnswers.every((answer, index) => {
      const correctAnswer = questions[index].correct
      // Handle both single answer and multiple correct answers
      if (Array.isArray(correctAnswer)) {
        return correctAnswer.includes(answer)
      }
      return answer === correctAnswer
    })

    if (allCorrect) {
      setGameWon(true)
    } else {
      setShowError(true)
      setSelectedAnswers([])
    }
  }

  if (gameWon) {
    return (
      <main className="relative w-full h-screen bg-gradient-to-br from-background via-background to-accent/20 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {Array.from({ length: 20 }).map((_, i) => (
            <div
              key={i}
              className="absolute text-accent/40 text-3xl"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animation: `twinkle ${2 + Math.random() * 2}s ease-in-out infinite`,
                animationDelay: `${Math.random() * 1}s`,
              }}
            >
              ✨
            </div>
          ))}
        </div>

        <div className="relative z-10 text-center max-w-2xl px-4">
          <div className="mb-8 flex justify-center gap-4">
            <span className="text-6xl animate-bounce">💕</span>
            <span className="text-6xl animate-bounce" style={{ animationDelay: '0.2s' }}>
              ✨
            </span>
            <span className="text-6xl animate-bounce" style={{ animationDelay: '0.4s' }}>
              💕
            </span>
          </div>

          <h2 className="text-5xl font-bold text-primary mb-6">You Know Me!</h2>
          <p className="text-xl text-foreground/80 mb-8">
            You answered every question perfectly. Your love is true and deep.
          </p>

          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 mb-8 border-2 border-accent/30">
            <p className="text-lg text-foreground italic">
              Now, let&apos;s unlock what&apos;s in my heart for you...
            </p>
          </div>

          <Link
            href="/padlock"
            className="inline-block px-12 py-4 bg-primary text-white text-lg font-semibold rounded-full hover:bg-primary/90 transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            Proceed to My Heart 💌
          </Link>
        </div>

        <style jsx>{`
          @keyframes twinkle {
            0%,
            100% {
              opacity: 0;
              transform: scale(0);
            }
            50% {
              opacity: 1;
              transform: scale(1);
            }
          }
        `}</style>
      </main>
    )
  }

  return (
    <main className="relative w-full min-h-screen bg-gradient-to-br from-background via-background to-accent/20 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center text-primary hover:text-primary/80 mb-8 transition-colors"
        >
          ← Back
        </Link>

        {!gameStarted ? (
          <div className="text-center py-20">
            <h1 className="text-5xl font-bold text-primary mb-6">Prove Your Love</h1>
            <p className="text-xl text-foreground/80 mb-8">
              Answer these questions correctly to unlock my heart and read what I have to say.
            </p>

            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 mb-8 border-2 border-accent/30">
              <p className="text-lg text-foreground italic mb-4">
                Do you know me well enough to unlock my true feelings?
              </p>
              <p className="text-sm text-muted-foreground">
                4 simple questions. Get them all right to proceed.
              </p>
            </div>

            <button
              onClick={() => setGameStarted(true)}
              className="px-12 py-4 bg-primary text-white text-lg font-semibold rounded-full hover:bg-primary/90 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Start the Quiz 💕
            </button>
          </div>
        ) : (
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 border-2 border-accent/30">
            <h2 className="text-3xl font-bold text-primary mb-8">Love Quiz</h2>

            {showError && (
              <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
                <p className="font-semibold">
                  {selectedAnswers.length < questions.length
                    ? 'Please answer all questions'
                    : 'Not quite right. Try again!'}
                </p>
              </div>
            )}

            {questions.map((q, qIndex) => (
              <div key={qIndex} className="mb-8">
                <h3 className="text-lg font-semibold text-foreground mb-4">
                  {qIndex + 1}. {q.question}
                </h3>

                <div className="space-y-2">
                  {q.options.map((option, oIndex) => (
                    <label
                      key={oIndex}
                      className="flex items-center p-4 border-2 rounded-lg cursor-pointer transition-all duration-200"
                      style={{
                        borderColor:
                          selectedAnswers[qIndex] === oIndex
                            ? 'rgb(var(--primary))'
                            : 'rgb(var(--border))',
                        backgroundColor:
                          selectedAnswers[qIndex] === oIndex
                            ? 'rgb(var(--accent) / 0.1)'
                            : 'transparent',
                      }}
                    >
                      <input
                        type="radio"
                        name={`question-${qIndex}`}
                        onChange={() => handleAnswer(qIndex, oIndex)}
                        checked={selectedAnswers[qIndex] === oIndex}
                        className="w-4 h-4"
                      />
                      <span className="ml-4 text-foreground">{option}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}

            <button
              onClick={handleSubmit}
              className="w-full px-12 py-4 bg-primary text-white text-lg font-semibold rounded-full hover:bg-primary/90 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Submit Answers 💕
            </button>
          </div>
        )}
      </div>
    </main>
  )
}
