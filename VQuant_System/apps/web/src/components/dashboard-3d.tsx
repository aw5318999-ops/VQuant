"use client"

export function Dashboard3D() {
  // Generate random chart data points
  const generatePoints = (count: number, baseY: number, variance: number) => {
    return Array.from({ length: count }, (_, i) => {
      const x = (i / (count - 1)) * 100
      const y = baseY + (Math.random() - 0.5) * variance
      return { x, y }
    })
  }

  const line1 = generatePoints(20, 60, 30)
  const line2 = generatePoints(20, 40, 25)
  const line3 = generatePoints(20, 80, 20)

  const path1 = line1.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ')
  const path2 = line2.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ')
  const path3 = line3.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ')

  return (
    <div className="group relative h-[500px] w-full md:h-[600px]">
      <div
        className="absolute inset-0 rounded-2xl border border-white/20 bg-slate-900/60 p-8 shadow-2xl backdrop-blur-xl transition-all duration-700 group-hover:scale-100 dark:bg-slate-800/40 md:p-12"
        style={{
          transform: 'perspective(1000px) rotateX(20deg) scale(0.9)',
          transformStyle: 'preserve-3d',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'perspective(1000px) rotateX(0deg) scale(1)'
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'perspective(1000px) rotateX(20deg) scale(0.9)'
        }}
      >
        {/* Dashboard Header */}
        <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4 md:mb-8 md:pb-6">
          <div>
            <h3 className="font-mono text-base font-semibold text-cyan-400 md:text-lg">VN-INDEX</h3>
            <p className="font-mono text-3xl font-bold text-white md:text-4xl">1,250.45</p>
          </div>
          <div className="rounded-md bg-green-500/20 px-4 py-2">
            <span className="font-mono text-sm font-semibold text-green-400 md:text-base">+0.8%</span>
          </div>
        </div>

        {/* Chart Area */}
        <div className="relative h-[360px] w-full md:h-[440px]">
          <svg viewBox="0 0 100 100" className="h-full w-full" preserveAspectRatio="none">
            {/* Grid Lines */}
            {[20, 40, 60, 80].map((y) => (
              <line
                key={y}
                x1="0"
                y1={y}
                x2="100"
                y2={y}
                stroke="rgba(255, 255, 255, 0.1)"
                strokeWidth="0.5"
              />
            ))}

            {/* Chart Lines */}
            <path
              d={path1}
              fill="none"
              stroke="url(#gradient1)"
              strokeWidth="1.5"
              className="animate-pulse"
            />
            <path
              d={path2}
              fill="none"
              stroke="url(#gradient2)"
              strokeWidth="1.5"
              className="animate-pulse"
              style={{ animationDelay: '0.5s' }}
            />
            <path
              d={path3}
              fill="none"
              stroke="url(#gradient3)"
              strokeWidth="1.5"
              className="animate-pulse"
              style={{ animationDelay: '1s' }}
            />

            {/* Gradients */}
            <defs>
              <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.4" />
              </linearGradient>
              <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#a855f7" stopOpacity="0.4" />
              </linearGradient>
              <linearGradient id="gradient3" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#10b981" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#34d399" stopOpacity="0.4" />
              </linearGradient>
            </defs>

            {/* Animated Glow Effect */}
            <path
              d={path1}
              fill="none"
              stroke="url(#glow1)"
              strokeWidth="3"
              opacity="0.3"
              className="animate-pulse"
            />
            <defs>
              <linearGradient id="glow1" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#06b6d4" />
                <stop offset="100%" stopColor="#3b82f6" />
              </linearGradient>
            </defs>
          </svg>

          {/* Floating Data Points */}
          <div className="absolute right-4 top-4 space-y-3 md:right-6 md:top-6 md:space-y-4">
            <div className="flex items-center gap-2 rounded-md bg-cyan-500/20 px-3 py-2 backdrop-blur-sm">
              <div className="h-2.5 w-2.5 rounded-full bg-cyan-400" />
              <span className="font-mono text-sm text-cyan-300 md:text-base">VN30</span>
            </div>
            <div className="flex items-center gap-2 rounded-md bg-purple-500/20 px-3 py-2 backdrop-blur-sm">
              <div className="h-2.5 w-2.5 rounded-full bg-purple-400" />
              <span className="font-mono text-sm text-purple-300 md:text-base">HNX</span>
            </div>
            <div className="flex items-center gap-2 rounded-md bg-green-500/20 px-3 py-2 backdrop-blur-sm">
              <div className="h-2.5 w-2.5 rounded-full bg-green-400" />
              <span className="font-mono text-sm text-green-300 md:text-base">GOLD</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

