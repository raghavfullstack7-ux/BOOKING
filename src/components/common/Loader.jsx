import { useState, useEffect } from 'react'
import Logo from './Logo'

export default function Loader() {
  const [isLoading, setIsLoading] = useState(true)
  const [isExiting, setIsExiting] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    // Simulate loading progress
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          return 100
        }
        // Ease-out curve for natural feel
        const increment = prev < 50 ? Math.random() * 15 + 8 : Math.random() * 4 + 2
        return Math.min(prev + increment, 100)
      })
    }, 60)

    // Ensure minimum display time
    const minTime = setTimeout(() => {
      setProgress(100)
    }, 500)

    // Complete and exit
    const complete = setTimeout(() => {
      setIsExiting(true)
      setTimeout(() => setIsLoading(false), 350)
    }, 700)

    return () => {
      clearInterval(interval)
      clearTimeout(minTime)
      clearTimeout(complete)
    }
  }, [])

  // When loading is done, render null (the App content is already in DOM below Loader)
  if (!isLoading) return null

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-white transition-all duration-300 ${
        isExiting ? 'opacity-0 scale-[1.02]' : 'opacity-100'
      }`}
    >
      {/* Gradient atmosphere */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-blue-50/50 to-purple-50/30" />

      {/* Ambient glows */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 -left-20 w-96 h-96 bg-blue-400/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-purple-400/5 rounded-full blur-3xl" />
      </div>

      {/* Centered content */}
      <div className="relative z-10 flex flex-col items-center">
        {/* Logo with subtle animation */}
        <div className={`transition-all duration-500 ${isExiting ? 'opacity-0 scale-90' : 'opacity-100 scale-100'}`}>
          <Logo size="xl" asLink={false} />
        </div>

        {/* Progress indicator */}
        <div className="mt-10 w-48">
          <div className="h-0.5 bg-gray-100 rounded-full overflow-hidden shadow-inner">
            <div
              className="h-full bg-gradient-to-r from-blue-600 to-blue-400 rounded-full transition-all duration-150 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Status text */}
        <div className="mt-6 flex items-center gap-2">
          <span className="text-sm text-gray-400 font-medium">Loading</span>
          <span className="text-sm text-blue-600 font-bold tabular-nums">{Math.round(progress)}%</span>
        </div>

        {/* Bouncing dots */}
        <div className="flex gap-1.5 mt-3">
          {[0, 1, 2].map(i => (
            <div
              key={i}
              className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce"
              style={{
                animationDelay: `${i * 0.15}s`,
                animationDuration: '0.5s'
              }}
            />
          ))}
        </div>
      </div>

      {/* Tagline */}
      <div className="absolute bottom-12">
        <p className="text-[10px] text-gray-300 font-semibold uppercase tracking-[0.25em]">
          Travel smarter, travel better
        </p>
      </div>
    </div>
  )
}
