"use client"

import { ArrowUp, ArrowDown } from 'lucide-react'

export default function MarketOverviewPage() {
    const indices = [
        { name: 'DJIA', value: '38,726.33', change: '+0.12%', isUp: true },
        { name: 'Nasdaq', value: '16,273.38', change: '-0.32%', isUp: false },
        { name: 'Nikkei 225', value: '39,688.94', change: '+0.23%', isUp: true },
        { name: 'Shanghai', value: '3,046.02', change: '+0.61%', isUp: true },
    ]

    const macroData = [
        { country: 'Vietnam', rate: '4.5%', cpi: '3.98%', gdp: '5.66%' },
        { country: 'USA', rate: '5.5%', cpi: '3.2%', gdp: '3.1%' },
        { country: 'Euro Area', rate: '4.5%', cpi: '2.6%', gdp: '0.1%' },
        { country: 'China', rate: '3.45%', cpi: '0.7%', gdp: '5.2%' },
    ]

    const commodities = [
        { name: 'Gold', value: '2,185.50', change: '+0.85%', isUp: true },
        { name: 'Brent Oil', value: '85.42', change: '-0.45%', isUp: false },
        { name: 'Bitcoin', value: '68,450.00', change: '+2.15%', isUp: true },
        { name: 'USD/VND', value: '24,850', change: '+0.12%', isUp: true },
    ]

    return (
        <div className="space-y-6">
            {/* 1. Global Indices */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
                {indices.map((idx, i) => (
                    <div key={i} className="rounded-lg border border-slate-800 bg-[#080a10] p-4">
                        <div className="flex items-center justify-between">
                            <span className="font-bold text-slate-300">{idx.name}</span>
                            <span className={`flex items-center text-xs font-bold ${idx.isUp ? 'text-emerald-500' : 'text-rose-500'}`}>
                                {idx.isUp ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />}
                                {idx.change}
                            </span>
                        </div>
                        <div className="mt-2 text-xl font-bold text-white font-mono">{idx.value}</div>
                        {/* Mini Sparkline SVG */}
                        <div className="mt-2 h-8 w-full">
                            <svg className="h-full w-full" preserveAspectRatio="none">
                                <path
                                    d={`M0,${idx.isUp ? '30' : '0'} Q10,${idx.isUp ? '25' : '5'} 20,${idx.isUp ? '28' : '2'} 30,${idx.isUp ? '15' : '15'} 40,${idx.isUp ? '20' : '10'} 50,${idx.isUp ? '5' : '25'} 60,${idx.isUp ? '10' : '20'} 70,${idx.isUp ? '0' : '30'}`}
                                    fill="none"
                                    stroke={idx.isUp ? '#10b981' : '#f43f5e'}
                                    strokeWidth="2"
                                />
                            </svg>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
                {/* 2. Macro Matrix */}
                <div className="lg:col-span-2 rounded-lg border border-slate-800 bg-[#080a10] p-6">
                    <h3 className="mb-4 text-lg font-bold text-white">Macro Matrix</h3>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b border-slate-800 text-left text-slate-500">
                                    <th className="pb-3 font-medium">Country/Region</th>
                                    <th className="pb-3 font-medium text-right">Interest Rate</th>
                                    <th className="pb-3 font-medium text-right">Inflation (CPI)</th>
                                    <th className="pb-3 font-medium text-right">GDP Growth</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-800/50">
                                {macroData.map((row, i) => (
                                    <tr key={i} className="group hover:bg-slate-800/30">
                                        <td className="py-3 font-bold text-slate-300">{row.country}</td>
                                        <td className="py-3 text-right font-mono text-white">{row.rate}</td>
                                        <td className="py-3 text-right font-mono text-white">{row.cpi}</td>
                                        <td className="py-3 text-right font-mono text-white">{row.gdp}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* 3. Commodities & Crypto */}
                <div className="rounded-lg border border-slate-800 bg-[#080a10] p-6">
                    <h3 className="mb-4 text-lg font-bold text-white">Key Assets</h3>
                    <div className="space-y-4">
                        {commodities.map((item, i) => (
                            <div key={i} className="flex items-center justify-between border-b border-slate-800/50 pb-2 last:border-0 last:pb-0">
                                <span className="font-medium text-slate-400">{item.name}</span>
                                <div className="text-right">
                                    <div className="font-mono font-bold text-white">{item.value}</div>
                                    <div className={`text-xs font-bold ${item.isUp ? 'text-emerald-500' : 'text-rose-500'}`}>
                                        {item.change}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
