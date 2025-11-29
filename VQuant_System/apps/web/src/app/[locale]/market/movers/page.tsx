"use client"

export default function MarketMoversPage() {
    const gainers = [
        { code: 'FTS', price: '62,500', change: '+6.8%', vol: '150%' },
        { code: 'BSI', price: '58,200', change: '+6.5%', vol: '210%' },
        { code: 'GVR', price: '34,100', change: '+5.2%', vol: '180%' },
        { code: 'DGC', price: '124,000', change: '+4.8%', vol: '120%' },
        { code: 'VTP', price: '92,500', change: '+4.1%', vol: '135%' },
        { code: 'FRT', price: '156,000', change: '+3.5%', vol: '95%' },
        { code: 'CTR', price: '118,000', change: '+3.2%', vol: '110%' },
        { code: 'MBB', price: '24,500', change: '+2.8%', vol: '160%' },
    ]

    const losers = [
        { code: 'NVL', price: '16,200', change: '-4.5%', vol: '140%' },
        { code: 'PDR', price: '28,400', change: '-3.8%', vol: '120%' },
        { code: 'DIG', price: '29,100', change: '-3.2%', vol: '110%' },
        { code: 'VHM', price: '42,500', change: '-2.8%', vol: '90%' },
        { code: 'VIC', price: '45,200', change: '-2.5%', vol: '85%' },
        { code: 'MSN', price: '76,000', change: '-2.1%', vol: '105%' },
        { code: 'MWG', price: '48,500', change: '-1.8%', vol: '95%' },
        { code: 'HPG', price: '29,800', change: '-1.5%', vol: '100%' },
    ]

    return (
        <div className="grid gap-6 lg:grid-cols-2">
            {/* 1. Top Gainers */}
            <div className="rounded-lg border border-slate-800 bg-[#080a10] p-6">
                <h3 className="mb-4 flex items-center gap-2 text-lg font-bold text-emerald-500">
                    <span className="flex h-6 w-6 items-center justify-center rounded bg-emerald-500/20 text-xs">▲</span>
                    Top Gainers
                </h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b border-slate-800 text-left text-slate-500">
                                <th className="pb-3 font-medium">Symbol</th>
                                <th className="pb-3 font-medium text-right">Price</th>
                                <th className="pb-3 font-medium text-right">% Change</th>
                                <th className="pb-3 font-medium text-right">Vol Spike</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/50">
                            {gainers.map((stock, i) => (
                                <tr key={i} className="group hover:bg-slate-800/30">
                                    <td className="py-3 font-bold text-slate-300">{stock.code}</td>
                                    <td className="py-3 text-right font-mono text-white">{stock.price}</td>
                                    <td className="py-3 text-right font-bold text-emerald-500">{stock.change}</td>
                                    <td className="py-3 text-right font-mono text-slate-400">
                                        <span className={`rounded px-1.5 py-0.5 ${parseInt(stock.vol) > 150 ? 'bg-blue-500/20 text-blue-400' : ''}`}>
                                            {stock.vol}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* 2. Top Losers */}
            <div className="rounded-lg border border-slate-800 bg-[#080a10] p-6">
                <h3 className="mb-4 flex items-center gap-2 text-lg font-bold text-rose-500">
                    <span className="flex h-6 w-6 items-center justify-center rounded bg-rose-500/20 text-xs">▼</span>
                    Top Losers
                </h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b border-slate-800 text-left text-slate-500">
                                <th className="pb-3 font-medium">Symbol</th>
                                <th className="pb-3 font-medium text-right">Price</th>
                                <th className="pb-3 font-medium text-right">% Change</th>
                                <th className="pb-3 font-medium text-right">Vol Spike</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/50">
                            {losers.map((stock, i) => (
                                <tr key={i} className="group hover:bg-slate-800/30">
                                    <td className="py-3 font-bold text-slate-300">{stock.code}</td>
                                    <td className="py-3 text-right font-mono text-white">{stock.price}</td>
                                    <td className="py-3 text-right font-bold text-rose-500">{stock.change}</td>
                                    <td className="py-3 text-right font-mono text-slate-400">
                                        <span className={`rounded px-1.5 py-0.5 ${parseInt(stock.vol) > 150 ? 'bg-blue-500/20 text-blue-400' : ''}`}>
                                            {stock.vol}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}
