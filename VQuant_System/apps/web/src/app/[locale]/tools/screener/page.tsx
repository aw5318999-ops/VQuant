"use client"

import { Navbar } from '@/components/navbar'
import { useParams } from 'next/navigation'
import { Filter, ChevronLeft, ChevronRight } from 'lucide-react'

export default function ToolsScreenerPage() {
    const params = useParams()
    const locale = params?.locale as string || 'vi'

    const stocks = [
        { code: 'VCB', price: 91200, change: 1.8, pe: 15.2, pb: 3.1, roe: 21.5, vscore: 8.5, rs: 92 },
        { code: 'FPT', price: 112000, change: 2.5, pe: 22.1, pb: 4.5, roe: 25.8, vscore: 9.2, rs: 96 },
        { code: 'HPG', price: 29800, change: -0.5, pe: 12.5, pb: 1.8, roe: 18.2, vscore: 7.8, rs: 85 },
        { code: 'VHM', price: 42500, change: -1.2, pe: 8.5, pb: 1.1, roe: 15.5, vscore: 6.5, rs: 45 },
        { code: 'MWG', price: 48500, change: 1.1, pe: 18.2, pb: 2.5, roe: 12.5, vscore: 7.2, rs: 78 },
        { code: 'TCB', price: 38200, change: 0.8, pe: 9.5, pb: 1.2, roe: 19.8, vscore: 8.1, rs: 88 },
        { code: 'MBB', price: 24500, change: 1.5, pe: 8.2, pb: 1.3, roe: 22.5, vscore: 8.3, rs: 89 },
        { code: 'SSI', price: 36500, change: 3.2, pe: 25.5, pb: 2.8, roe: 16.5, vscore: 7.5, rs: 91 },
        { code: 'VNM', price: 68500, change: -0.2, pe: 16.5, pb: 3.5, roe: 28.5, vscore: 8.8, rs: 65 },
        { code: 'GAS', price: 78200, change: 0.5, pe: 14.5, pb: 2.2, roe: 18.5, vscore: 7.9, rs: 72 },
    ]

    const filters = ['Tăng trưởng mạnh', 'Bắt đáy', 'Vượt đỉnh', 'Canslim', 'VN30', 'Penny']

    return (
        <div className="min-h-screen bg-[#0b0f19] font-sans text-slate-100">
            <Navbar locale={locale} />

            <div className="container mx-auto pt-24 px-6 pb-10">
                <div className="mb-6 flex items-center justify-between">
                    <h1 className="text-2xl font-bold text-white">Stock Screener</h1>
                    <div className="flex gap-2">
                        {filters.map((f, i) => (
                            <button key={i} className="rounded-lg border border-slate-700 bg-[#080a10] px-4 py-2 text-sm font-medium text-slate-300 hover:bg-purple-600 hover:text-white hover:border-purple-500 transition-colors">
                                {f}
                            </button>
                        ))}
                        <button className="rounded-lg bg-purple-600 px-4 py-2 text-sm font-medium text-white hover:bg-purple-700 transition-colors flex items-center gap-2">
                            <Filter className="h-4 w-4" /> Filter
                        </button>
                    </div>
                </div>

                <div className="rounded-xl border border-slate-800 bg-[#080a10] overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b border-slate-800 bg-[#0b0f19] text-left text-slate-500">
                                    <th className="px-6 py-4 font-medium">Symbol</th>
                                    <th className="px-6 py-4 font-medium text-right">Price</th>
                                    <th className="px-6 py-4 font-medium text-right">% Change</th>
                                    <th className="px-6 py-4 font-medium text-right">P/E</th>
                                    <th className="px-6 py-4 font-medium text-right">P/B</th>
                                    <th className="px-6 py-4 font-medium text-right">ROE</th>
                                    <th className="px-6 py-4 font-medium text-right">V-Score</th>
                                    <th className="px-6 py-4 font-medium text-right">RS Rating</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-800/50">
                                {stocks.map((stock, i) => (
                                    <tr key={i} className="group hover:bg-slate-800/30 transition-colors">
                                        <td className="px-6 py-4 font-bold text-white">{stock.code}</td>
                                        <td className="px-6 py-4 text-right font-mono text-slate-200">{stock.price.toLocaleString()}</td>
                                        <td className={`px-6 py-4 text-right font-bold ${stock.change > 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                                            {stock.change > 0 ? '+' : ''}{stock.change}%
                                        </td>
                                        <td className={`px-6 py-4 text-right font-mono ${stock.pe < 15 ? 'text-emerald-400' : 'text-slate-400'}`}>{stock.pe}</td>
                                        <td className={`px-6 py-4 text-right font-mono ${stock.pb < 2 ? 'text-emerald-400' : 'text-slate-400'}`}>{stock.pb}</td>
                                        <td className={`px-6 py-4 text-right font-mono ${stock.roe > 20 ? 'text-emerald-400' : 'text-slate-400'}`}>{stock.roe}%</td>
                                        <td className="px-6 py-4 text-right">
                                            <span className={`rounded px-2 py-1 font-bold text-xs ${stock.vscore >= 8 ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-800 text-slate-400'}`}>
                                                {stock.vscore}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex justify-end">
                                                <div className="h-1.5 w-16 bg-slate-800 rounded-full overflow-hidden">
                                                    <div className={`h-full rounded-full ${stock.rs >= 80 ? 'bg-purple-500' : 'bg-slate-600'}`} style={{ width: `${stock.rs}%` }} />
                                                </div>
                                            </div>
                                            <span className="text-xs text-slate-500 mt-1 block">{stock.rs}</span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    <div className="border-t border-slate-800 bg-[#0b0f19] px-6 py-4 flex items-center justify-between">
                        <span className="text-sm text-slate-500">Showing 1-10 of 150 stocks</span>
                        <div className="flex gap-2">
                            <button className="p-2 rounded hover:bg-slate-800 text-slate-400 hover:text-white disabled:opacity-50">
                                <ChevronLeft className="h-4 w-4" />
                            </button>
                            <button className="px-3 py-1 rounded bg-purple-600 text-white text-sm font-medium">1</button>
                            <button className="px-3 py-1 rounded hover:bg-slate-800 text-slate-400 hover:text-white text-sm font-medium">2</button>
                            <button className="px-3 py-1 rounded hover:bg-slate-800 text-slate-400 hover:text-white text-sm font-medium">3</button>
                            <span className="px-2 py-1 text-slate-500">...</span>
                            <button className="p-2 rounded hover:bg-slate-800 text-slate-400 hover:text-white">
                                <ChevronRight className="h-4 w-4" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
