"use client"

export default function AnalysisFinancialsPage() {
    const financials = [
        { year: 2020, revenue: 49000, profit: 23000 },
        { year: 2021, revenue: 56000, profit: 27000 },
        { year: 2022, revenue: 68000, profit: 37000 },
        { year: 2023, revenue: 82000, profit: 41000 },
        { year: 2024, revenue: 95000, profit: 45000 }, // Forecast
    ]

    const maxRevenue = Math.max(...financials.map(f => f.revenue))

    return (
        <div className="space-y-6">
            {/* 1. Revenue & Profit Chart (Stacked Bar) */}
            <div className="rounded-xl border border-slate-800 bg-[#080a10] p-6">
                <h3 className="mb-6 text-lg font-bold text-white">Revenue & Profit Growth (Billions VND)</h3>
                <div className="flex h-64 items-end justify-between gap-4 px-4">
                    {financials.map((item, i) => (
                        <div key={i} className="group relative flex flex-1 flex-col justify-end gap-1">
                            {/* Tooltip */}
                            <div className="absolute -top-12 left-1/2 -translate-x-1/2 rounded bg-slate-800 px-2 py-1 text-xs text-white opacity-0 transition-opacity group-hover:opacity-100 whitespace-nowrap z-10">
                                Rev: {item.revenue.toLocaleString()} | PAT: {item.profit.toLocaleString()}
                            </div>

                            {/* Profit Bar (Top) */}
                            <div
                                className="w-full rounded-t-sm bg-emerald-500/80 transition-all hover:bg-emerald-500"
                                style={{ height: `${(item.profit / maxRevenue) * 100}%` }}
                            />
                            {/* Revenue Bar (Bottom - actually remaining revenue) */}
                            <div
                                className="w-full rounded-b-sm bg-blue-500/80 transition-all hover:bg-blue-500"
                                style={{ height: `${((item.revenue - item.profit) / maxRevenue) * 100}%` }}
                            />

                            <div className="mt-2 text-center text-sm font-medium text-slate-400">{item.year}</div>
                        </div>
                    ))}
                </div>
                <div className="mt-6 flex justify-center gap-6">
                    <div className="flex items-center gap-2">
                        <div className="h-3 w-3 rounded-sm bg-blue-500" />
                        <span className="text-sm text-slate-400">Revenue</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="h-3 w-3 rounded-sm bg-emerald-500" />
                        <span className="text-sm text-slate-400">Profit After Tax</span>
                    </div>
                </div>
            </div>

            {/* 2. Detailed Financial Table */}
            <div className="rounded-xl border border-slate-800 bg-[#080a10] p-6">
                <h3 className="mb-4 text-lg font-bold text-white">Financial Statements</h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b border-slate-800 text-left text-slate-500">
                                <th className="pb-4 font-medium">Metric</th>
                                {financials.map(f => (
                                    <th key={f.year} className="pb-4 font-medium text-right">{f.year}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/50">
                            <tr className="group hover:bg-slate-800/30">
                                <td className="py-4 font-medium text-slate-300">Total Revenue</td>
                                {financials.map(f => <td key={f.year} className="py-4 text-right font-mono text-white">{f.revenue.toLocaleString()}</td>)}
                            </tr>
                            <tr className="group hover:bg-slate-800/30">
                                <td className="py-4 font-medium text-slate-300">Profit After Tax</td>
                                {financials.map(f => <td key={f.year} className="py-4 text-right font-mono text-emerald-400 font-bold">{f.profit.toLocaleString()}</td>)}
                            </tr>
                            <tr className="group hover:bg-slate-800/30">
                                <td className="py-4 font-medium text-slate-300">Net Margin</td>
                                {financials.map(f => <td key={f.year} className="py-4 text-right font-mono text-slate-400">{((f.profit / f.revenue) * 100).toFixed(1)}%</td>)}
                            </tr>
                            <tr className="group hover:bg-slate-800/30">
                                <td className="py-4 font-medium text-slate-300">Growth (YoY)</td>
                                {financials.map((f, i) => {
                                    if (i === 0) return <td key={f.year} className="py-4 text-right font-mono text-slate-500">-</td>
                                    const prev = financials[i - 1]
                                    const growth = ((f.profit - prev.profit) / prev.profit) * 100
                                    return <td key={f.year} className="py-4 text-right font-mono text-emerald-500">+{growth.toFixed(1)}%</td>
                                })}
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}
