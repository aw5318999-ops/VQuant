"use client"

export default function AnalysisVScorePage() {
    const score = 8.5
    const rating = 'A'

    // Radar Chart Data Points (0-100)
    // Growth, Profitability, Valuation, Financial Health, Cash Flow
    const points = [80, 90, 60, 95, 85]

    // Calculate polygon points for SVG
    const getPolygonPoints = (data: number[], radius: number, center: number) => {
        const angleStep = (Math.PI * 2) / data.length
        return data.map((val, i) => {
            const angle = i * angleStep - Math.PI / 2 // Start at top
            const r = (val / 100) * radius
            const x = center + r * Math.cos(angle)
            const y = center + r * Math.sin(angle)
            return `${x},${y}`
        }).join(' ')
    }

    const radarPoints = getPolygonPoints(points, 100, 150)
    const bgPoints = getPolygonPoints([100, 100, 100, 100, 100], 100, 150)
    const midPoints = getPolygonPoints([50, 50, 50, 50, 50], 100, 150)

    const labels = ['Growth', 'Profitability', 'Valuation', 'Health', 'Cash Flow']

    return (
        <div className="grid gap-6 lg:grid-cols-2">
            {/* 1. V-Score Radar Chart */}
            <div className="rounded-xl border border-slate-800 bg-[#080a10] p-6 flex flex-col items-center justify-center relative">
                <div className="absolute top-6 left-6">
                    <h3 className="text-lg font-bold text-white">V-Score Analysis</h3>
                    <p className="text-sm text-slate-400">Comprehensive Health Check</p>
                </div>

                <div className="absolute top-6 right-6 text-right">
                    <div className="text-4xl font-bold text-emerald-400">{score}<span className="text-lg text-slate-500">/10</span></div>
                    <div className="text-sm font-bold text-white bg-emerald-600/20 px-2 py-0.5 rounded inline-block mt-1">Rating: {rating}</div>
                </div>

                <div className="relative h-[320px] w-[320px] mt-8">
                    <svg className="h-full w-full" viewBox="0 0 300 300">
                        {/* Background Grid */}
                        <polygon points={bgPoints} fill="none" stroke="#334155" strokeWidth="1" />
                        <polygon points={midPoints} fill="none" stroke="#334155" strokeWidth="1" strokeDasharray="4 4" />

                        {/* Axis Lines */}
                        {labels.map((_, i) => {
                            const angle = i * (Math.PI * 2) / 5 - Math.PI / 2
                            const x = 150 + 100 * Math.cos(angle)
                            const y = 150 + 100 * Math.sin(angle)
                            return <line key={i} x1="150" y1="150" x2={x} y2={y} stroke="#334155" strokeWidth="1" />
                        })}

                        {/* Data Polygon */}
                        <polygon points={radarPoints} fill="rgba(168, 85, 247, 0.2)" stroke="#a855f7" strokeWidth="2" />

                        {/* Data Points */}
                        {points.map((val, i) => {
                            const angle = i * (Math.PI * 2) / 5 - Math.PI / 2
                            const r = (val / 100) * 100
                            const x = 150 + r * Math.cos(angle)
                            const y = 150 + r * Math.sin(angle)
                            return <circle key={i} cx={x} cy={y} r="4" fill="#a855f7" stroke="#fff" strokeWidth="1" />
                        })}

                        {/* Labels */}
                        {labels.map((label, i) => {
                            const angle = i * (Math.PI * 2) / 5 - Math.PI / 2
                            const r = 125 // Label radius
                            const x = 150 + r * Math.cos(angle)
                            const y = 150 + r * Math.sin(angle)
                            return (
                                <text
                                    key={i}
                                    x={x}
                                    y={y}
                                    textAnchor="middle"
                                    dominantBaseline="middle"
                                    fill="#94a3b8"
                                    fontSize="12"
                                    fontWeight="500"
                                >
                                    {label}
                                </text>
                            )
                        })}
                    </svg>
                </div>
            </div>

            {/* 2. Valuation Bands */}
            <div className="space-y-6">
                {/* P/E Band */}
                <div className="rounded-xl border border-slate-800 bg-[#080a10] p-6">
                    <h3 className="mb-4 text-lg font-bold text-white">P/E Band</h3>
                    <div className="h-48 w-full bg-slate-800/20 rounded-lg border border-slate-800 relative overflow-hidden flex items-end p-4 gap-2">
                        {/* Simulated Bars */}
                        {[...Array(20)].map((_, i) => {
                            const h = 30 + Math.random() * 60
                            return (
                                <div key={i} className="flex-1 bg-blue-500/40 hover:bg-blue-500 transition-colors rounded-t-sm" style={{ height: `${h}%` }} />
                            )
                        })}
                        {/* Average Line */}
                        <div className="absolute left-0 right-0 top-1/2 border-t border-dashed border-white/50 flex items-center">
                            <span className="text-[10px] text-white bg-slate-900 px-1 ml-2 -mt-2">Avg: 14.5x</span>
                        </div>
                    </div>
                </div>

                {/* P/B Band */}
                <div className="rounded-xl border border-slate-800 bg-[#080a10] p-6">
                    <h3 className="mb-4 text-lg font-bold text-white">P/B Band</h3>
                    <div className="h-48 w-full bg-slate-800/20 rounded-lg border border-slate-800 relative overflow-hidden flex items-end p-4 gap-2">
                        {/* Simulated Bars */}
                        {[...Array(20)].map((_, i) => {
                            const h = 40 + Math.random() * 40
                            return (
                                <div key={i} className="flex-1 bg-purple-500/40 hover:bg-purple-500 transition-colors rounded-t-sm" style={{ height: `${h}%` }} />
                            )
                        })}
                        {/* Average Line */}
                        <div className="absolute left-0 right-0 top-[40%] border-t border-dashed border-white/50 flex items-center">
                            <span className="text-[10px] text-white bg-slate-900 px-1 ml-2 -mt-2">Avg: 2.8x</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
