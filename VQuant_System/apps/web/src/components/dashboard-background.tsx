"use client"

export function DashboardBackground() {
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
    <div className="h-[500px] w-[600px] md:h-[600px] md:w-[700px]">
      <div className="h-full w-full rounded-2xl border border-slate-200 bg-slate-50 p-8 shadow-2xl shadow-slate-200 backdrop-blur-xl dark:border-white/20 dark:bg-slate-900/60 md:p-12">
        {/* Dashboard Header */}
        <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4 md:mb-8 md:pb-6">
          <div>
            <h3 className="font-mono text-base font-semibold text-slate-600 dark:text-cyan-400 md:text-lg">VN-INDEX</h3>
            <p className="font-mono text-3xl font-bold text-slate-900 dark:text-white md:text-4xl">1,250.45</p>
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
                stroke="currentColor"
                strokeWidth="0.5"
                className="text-slate-300 dark:text-white/10"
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
          </svg>
        </div>
      </div>
    </div>
  )
}

