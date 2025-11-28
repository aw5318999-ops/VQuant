"use client"

import { useMemo } from 'react'

export function FuturisticBackground() {
  // Generate random candlesticks - memoized for consistency
  const candlesticks = useMemo(
    () =>
      Array.from({ length: 15 }, (_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        bottom: `${Math.random() * 20}%`,
        height: `${20 + Math.random() * 60}px`,
        delay: `${Math.random() * 5}s`,
        duration: `${10 + Math.random() * 10}s`,
        isGreen: Math.random() > 0.5,
      })),
    [],
  )

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden">
      {/* 3D Grid Background */}
      <div
        className="absolute inset-0 opacity-20 dark:opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
          transform: 'perspective(1000px) rotateX(60deg) scale(1.5)',
          transformOrigin: 'center center',
        }}
      />

      {/* Glow Blobs */}
      <div className="absolute -left-1/4 -top-1/4 h-96 w-96 animate-pulse rounded-full bg-purple-500/20 blur-3xl dark:bg-purple-400/30" />
      <div
        className="absolute -bottom-1/4 -right-1/4 h-96 w-96 animate-pulse rounded-full bg-cyan-500/20 blur-3xl dark:bg-cyan-400/30"
        style={{ animationDelay: '2s' }}
      />
      <div
        className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 animate-pulse rounded-full bg-blue-500/10 blur-3xl dark:bg-blue-400/20"
        style={{ animationDelay: '4s' }}
      />

      {/* Floating Candlesticks */}
      {candlesticks.map((candle) => (
        <div
          key={candle.id}
          className="absolute animate-float"
          style={{
            left: candle.left,
            bottom: candle.bottom,
            height: candle.height,
            width: '4px',
            animationDelay: candle.delay,
            animationDuration: candle.duration,
          }}
        >
          <div
            className={`h-full w-full rounded-t ${
              candle.isGreen
                ? 'bg-gradient-to-t from-green-500/80 to-cyan-400/60 dark:from-green-400/90 dark:to-cyan-300/70'
                : 'bg-gradient-to-t from-red-500/80 to-pink-400/60 dark:from-red-400/90 dark:to-pink-300/70'
            } blur-sm`}
          />
        </div>
      ))}
    </div>
  )
}

