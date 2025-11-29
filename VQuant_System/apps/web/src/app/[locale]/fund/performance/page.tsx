"use client"

import { ArrowUpRight, ArrowDownRight, TrendingUp } from 'lucide-react'

export default function PerformancePage() {
    // Dummy Data for Monthly Returns
    const years = [2024, 2023, 2022]
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

    const getReturn = () => (Math.random() * 10 - 3).toFixed(1) // Random -3% to +7%

    const getColor = (val: number) => {
        if (val >= 5) return 'bg-green-500 text-white'
        if (val >= 2) return 'bg-green-500/80 text-white'
        if (val > 0) return 'bg-green-500/60 text-white'
        if (val === 0) return 'bg-slate-700 text-slate-300'
        if (val > -2) return 'bg-red-500/60 text-white'
        return 'bg-red-500 text-white'
    }

    return (
        <div className="space-y-8">
            {/* 1. Key Metrics */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                {[
                    { label: 'Current NAV', value: '18,245.50', change: '+1.2%', isUp: true },
                    { label: 'YTD Growth', value: '+24.5%', change: 'vs VN-Index +12%', isUp: true },
                    { label: 'AUM', value: '250.4B', unit: 'VND', change: '+5.4B this month', isUp: true },
                    { label: 'Sharpe Ratio', value: '2.85', change: 'Top 5% Funds', isUp: true },
                ].map((metric, idx) => (
                    <div key={idx} className="rounded-xl border border-slate-800 bg-[#0B0F19] p-6 shadow-lg">
                        <p className="text-sm font-medium text-slate-400">{metric.label}</p>
                        <div className="mt-2 flex items-baseline gap-2">
                            <span className="text-3xl font-bold text-white">{metric.value}</span>
                            {metric.unit && <span className="text-sm text-slate-400">{metric.unit}</span>}
                        </div>
                        <div className={`mt-2 flex items-center gap-1 text-sm ${metric.isUp ? 'text-green-400' : 'text-red-400'}`}>
                            {metric.isUp ? <ArrowUpRight className="h-4 w-4" /> : <ArrowDownRight className="h-4 w-4" />}
                            <span>{metric.change}</span>
                        </div>
                    </div>
                ))}
            </div>

            {/* 2. Growth Chart */}
            <div className="rounded-xl border border-slate-800 bg-[#0B0F19] p-6 shadow-lg">
                <div className="mb-6 flex items-center justify-between">
                    <div>
                        <h3 className="text-lg font-bold text-white">Cumulative Performance</h3>
                        <p className="text-sm text-slate-400">V-Capital vs VN-Index (Since Inception)</p>
                    </div>
                    <div className="flex items-center gap-4 text-sm">
                        <div className="flex items-center gap-2">
                            <div className="h-3 w-3 rounded-full bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.6)]" />
                            <span className="text-slate-300">V-Capital</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="h-3 w-3 rounded-full bg-slate-500" />
                            <span className="text-slate-400">VN-Index</span>
                        </div>
                    </div>
                </div>

                {/* Simulated Chart Area */}
                <div className="relative h-[300px] w-full overflow-hidden rounded-lg bg-[#020617]/50 border border-slate-800/50">
                    {/* Grid Lines */}
                    <div className="absolute inset-0 flex flex-col justify-between p-4">
                        {[...Array(5)].map((_, i) => (
                            <div key={i} className="w-full border-t border-slate-800/50 h-0" />
                        ))}
                    </div>

                    {/* SVG Chart Lines */}
                    <svg className="absolute inset-0 h-full w-full p-4" preserveAspectRatio="none">
                        {/* VN-Index (Gray) */}
                        <path
                            d="M0,250 C100,240 200,260 300,220 C400,230 500,200 600,210 C700,190 800,200 1200,150"
                            fill="none"
                            stroke="#64748b"
                            strokeWidth="2"
                            strokeDasharray="4 4"
                        />

                        {/* V-Capital (Neon Green) */}
                        <defs>
                            <linearGradient id="greenGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#4ade80" stopOpacity="0.2" />
                                <stop offset="100%" stopColor="#4ade80" stopOpacity="0" />
                            </linearGradient>
                        </defs>
                        <path
                            d="M0,250 C100,230 200,200 300,180 C400,190 500,140 600,120 C700,100 800,80 1200,20"
                            fill="url(#greenGradient)"
                            stroke="#4ade80"
                            strokeWidth="3"
                            filter="drop-shadow(0 0 4px rgba(74, 222, 128, 0.5))"
                        />
                    </svg>
                </div>
            </div>

            {/* 3. Monthly Returns Heatmap */}
            <div className="rounded-xl border border-slate-800 bg-[#0B0F19] p-6 shadow-lg">
                <h3 className="mb-6 text-lg font-bold text-white">Monthly Returns</h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr>
                                <th className="p-2 text-left text-slate-400">Year</th>
                                {months.map(m => <th key={m} className="p-2 text-center text-slate-400">{m}</th>)}
                                <th className="p-2 text-right text-white font-bold">YTD</th>
                            </tr>
                        </thead>
                        <tbody className="space-y-2">
                            {years.map(year => {
                                const returns = months.map(() => parseFloat(getReturn()))
                                const ytd = returns.reduce((a, b) => a + b, 0).toFixed(1)
                                return (
                                    <tr key={year} className="border-b border-slate-800/50">
                                        <td className="p-3 font-bold text-slate-300">{year}</td>
                                        {returns.map((val, idx) => (
                                            <td key={idx} className="p-1">
                                                <div className={`flex h-10 w-full items-center justify-center rounded ${getColor(val)}`}>
                                                    {val > 0 ? '+' : ''}{val}%
                                                </div>
                                            </td>
                                        ))}
                                        <td className={`p-3 text-right font-bold ${parseFloat(ytd) > 0 ? 'text-green-400' : 'text-red-400'}`}>
                                            {parseFloat(ytd) > 0 ? '+' : ''}{ytd}%
                                        </td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}
