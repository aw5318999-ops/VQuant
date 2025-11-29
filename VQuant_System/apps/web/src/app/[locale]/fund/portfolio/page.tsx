"use client"

export default function PortfolioPage() {
    // Dummy Allocation Data
    const allocation = [
        { label: 'Banks', value: 35, color: '#3b82f6' }, // Blue
        { label: 'Real Estate', value: 25, color: '#f59e0b' }, // Amber
        { label: 'Steel', value: 15, color: '#64748b' }, // Slate
        { label: 'Retail', value: 10, color: '#10b981' }, // Emerald
        { label: 'Technology', value: 10, color: '#8b5cf6' }, // Violet
        { label: 'Cash', value: 5, color: '#ef4444' }, // Red
    ]

    // Dummy Holdings Data
    const holdings = [
        { code: 'FPT', name: 'FPT Corporation', weight: 12.5, cost: 85000, price: 112000, profit: 31.7 },
        { code: 'VCB', name: 'Vietcombank', weight: 10.2, cost: 82000, price: 91000, profit: 10.9 },
        { code: 'HPG', name: 'Hoa Phat Group', weight: 8.5, cost: 22000, price: 28500, profit: 29.5 },
        { code: 'MWG', name: 'Mobile World', weight: 7.8, cost: 45000, price: 48000, profit: 6.6 },
        { code: 'VHM', name: 'Vinhomes', weight: 6.5, cost: 55000, price: 42000, profit: -23.6 },
        { code: 'MBB', name: 'MB Bank', weight: 5.4, cost: 18000, price: 22500, profit: 25.0 },
        { code: 'STB', name: 'Sacombank', weight: 4.8, cost: 28000, price: 31000, profit: 10.7 },
    ]

    // Create conic gradient string for donut chart
    let currentAngle = 0
    const gradientParts = allocation.map(item => {
        const start = currentAngle
        const end = currentAngle + (item.value / 100) * 360
        currentAngle = end
        return `${item.color} ${start}deg ${end}deg`
    })
    const conicGradient = `conic-gradient(${gradientParts.join(', ')})`

    return (
        <div className="grid gap-8 lg:grid-cols-3">
            {/* 1. Asset Allocation (Left Column) */}
            <div className="lg:col-span-1 space-y-6">
                <div className="rounded-xl border border-slate-800 bg-[#0B0F19] p-6 shadow-lg">
                    <h3 className="mb-6 text-lg font-bold text-white">Asset Allocation</h3>

                    {/* Donut Chart */}
                    <div className="relative mx-auto h-64 w-64">
                        <div
                            className="absolute inset-0 rounded-full"
                            style={{ background: conicGradient }}
                        />
                        <div className="absolute inset-4 rounded-full bg-[#0B0F19] flex items-center justify-center">
                            <div className="text-center">
                                <div className="text-3xl font-bold text-white">100%</div>
                                <div className="text-sm text-slate-400">Total Assets</div>
                            </div>
                        </div>
                    </div>

                    {/* Legend */}
                    <div className="mt-8 space-y-3">
                        {allocation.map((item, idx) => (
                            <div key={idx} className="flex items-center justify-between text-sm">
                                <div className="flex items-center gap-2">
                                    <div className="h-3 w-3 rounded-full" style={{ backgroundColor: item.color }} />
                                    <span className="text-slate-300">{item.label}</span>
                                </div>
                                <span className="font-bold text-white">{item.value}%</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* 2. Top Holdings (Right Column - Wider) */}
            <div className="lg:col-span-2">
                <div className="rounded-xl border border-slate-800 bg-[#0B0F19] p-6 shadow-lg h-full">
                    <h3 className="mb-6 text-lg font-bold text-white">Top Holdings</h3>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b border-slate-800 text-left text-slate-400">
                                    <th className="pb-4 font-medium">Symbol</th>
                                    <th className="pb-4 font-medium">Company</th>
                                    <th className="pb-4 font-medium text-right">Weight</th>
                                    <th className="pb-4 font-medium text-right">Avg Cost</th>
                                    <th className="pb-4 font-medium text-right">Market Price</th>
                                    <th className="pb-4 font-medium text-right">Profit/Loss</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-800/50">
                                {holdings.map((stock, idx) => (
                                    <tr key={idx} className="group hover:bg-slate-800/20 transition-colors">
                                        <td className="py-4 font-bold text-amber-500">{stock.code}</td>
                                        <td className="py-4 text-slate-300">{stock.name}</td>
                                        <td className="py-4 text-right text-slate-300">{stock.weight}%</td>
                                        <td className="py-4 text-right text-slate-400">{stock.cost.toLocaleString()}</td>
                                        <td className="py-4 text-right text-white font-bold">{stock.price.toLocaleString()}</td>
                                        <td className="py-4 text-right">
                                            <div className="flex flex-col items-end gap-1">
                                                <span className={`font-bold ${stock.profit >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                                                    {stock.profit > 0 ? '+' : ''}{stock.profit}%
                                                </span>
                                                {/* Profit Bar */}
                                                <div className="h-1.5 w-24 rounded-full bg-slate-800 overflow-hidden">
                                                    <div
                                                        className={`h-full rounded-full ${stock.profit >= 0 ? 'bg-green-500' : 'bg-red-500'}`}
                                                        style={{ width: `${Math.min(Math.abs(stock.profit) * 2, 100)}%` }}
                                                    />
                                                </div>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    )
}
