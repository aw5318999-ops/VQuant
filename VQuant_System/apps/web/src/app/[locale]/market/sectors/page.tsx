"use client"

export default function MarketSectorsPage() {
    const sectors = [
        { name: 'Banks', change: 2.5, size: 'col-span-4 row-span-4', color: 'bg-emerald-600' },
        { name: 'Real Estate', change: -1.2, size: 'col-span-3 row-span-3', color: 'bg-rose-600' },
        { name: 'Steel', change: 1.8, size: 'col-span-2 row-span-2', color: 'bg-emerald-500' },
        { name: 'Securities', change: 3.2, size: 'col-span-2 row-span-2', color: 'bg-emerald-400' },
        { name: 'Retail', change: -0.5, size: 'col-span-2 row-span-1', color: 'bg-rose-500' },
        { name: 'Technology', change: 1.5, size: 'col-span-1 row-span-2', color: 'bg-emerald-500' },
        { name: 'Energy', change: -2.1, size: 'col-span-1 row-span-1', color: 'bg-rose-700' },
        { name: 'Food & Bev', change: 0.8, size: 'col-span-1 row-span-1', color: 'bg-emerald-600' },
        { name: 'Construction', change: -0.2, size: 'col-span-1 row-span-1', color: 'bg-rose-500' },
        { name: 'Logistics', change: 1.1, size: 'col-span-1 row-span-1', color: 'bg-emerald-600' },
    ]

    const netFlows = [
        { name: 'Banks', flow: 520, isPositive: true },
        { name: 'Securities', flow: 230, isPositive: true },
        { name: 'Technology', flow: 150, isPositive: true },
        { name: 'Real Estate', flow: -120, isPositive: false },
        { name: 'Energy', flow: -80, isPositive: false },
    ]

    return (
        <div className="space-y-6">
            {/* 1. Treemap (CSS Grid Simulation) */}
            <div className="rounded-lg border border-slate-800 bg-[#080a10] p-6">
                <h3 className="mb-4 text-lg font-bold text-white">Market Heatmap</h3>
                <div className="grid h-[500px] grid-cols-8 grid-rows-6 gap-1">
                    {sectors.map((sector, i) => (
                        <div
                            key={i}
                            className={`${sector.size} ${sector.color} relative flex flex-col items-center justify-center p-2 text-center transition-transform hover:scale-[1.01] hover:z-10 cursor-pointer border border-black/20`}
                        >
                            <span className="font-bold text-white text-sm md:text-base truncate w-full px-1">{sector.name}</span>
                            <span className="text-xs md:text-sm font-bold text-white/90">
                                {sector.change > 0 ? '+' : ''}{sector.change}%
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            {/* 2. Net Flow Bar Chart */}
            <div className="rounded-lg border border-slate-800 bg-[#080a10] p-6">
                <h3 className="mb-4 text-lg font-bold text-white">Net Flow (Top 5)</h3>
                <div className="space-y-4">
                    {netFlows.map((item, i) => (
                        <div key={i} className="flex items-center gap-4">
                            <div className="w-32 text-sm font-medium text-slate-400">{item.name}</div>
                            <div className="flex-1 h-6 bg-slate-800/50 rounded-sm relative overflow-hidden">
                                {/* Center Line */}
                                <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-slate-600" />

                                {/* Bar */}
                                <div
                                    className={`absolute top-0 bottom-0 ${item.isPositive ? 'left-1/2 bg-emerald-500' : 'right-1/2 bg-rose-500'}`}
                                    style={{ width: `${Math.abs(item.flow) / 6}%` }} // Scale factor
                                />
                            </div>
                            <div className={`w-20 text-right font-mono text-sm font-bold ${item.isPositive ? 'text-emerald-500' : 'text-rose-500'}`}>
                                {item.isPositive ? '+' : ''}{item.flow}B
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
