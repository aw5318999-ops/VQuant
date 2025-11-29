"use client"

import { ArrowUp, Building2, Users, Calendar, Newspaper } from 'lucide-react'

export default function AnalysisProfilePage() {
    const stock = {
        symbol: 'VCB',
        name: 'Joint Stock Commercial Bank for Foreign Trade of Vietnam',
        price: '91,200',
        change: '+1.8%',
        sector: 'Banking',
        ceo: 'Nguyen Thanh Tung',
        founded: '1963',
        shares: '5.58B',
        marketCap: '508.9T',
    }

    const news = [
        { title: 'VCB sets ambitious profit target for 2024', time: '2 hours ago', source: 'Cafef' },
        { title: 'Foreign investors net buy VCB shares', time: '5 hours ago', source: 'VnExpress' },
        { title: 'Banking sector outlook remains positive', time: '1 day ago', source: 'Bloomberg' },
        { title: 'VCB announces dividend payout plan', time: '2 days ago', source: 'Reuters' },
    ]

    return (
        <div className="space-y-6">
            {/* Header Info */}
            <div className="flex items-end justify-between border-b border-slate-800 pb-6">
                <div>
                    <div className="flex items-center gap-3">
                        <h1 className="text-3xl font-bold text-white">{stock.symbol}</h1>
                        <span className="rounded bg-slate-800 px-2 py-1 text-xs font-medium text-slate-400">{stock.sector}</span>
                    </div>
                    <p className="mt-1 text-lg text-slate-400">{stock.name}</p>
                </div>
                <div className="text-right">
                    <div className="text-3xl font-bold text-white font-mono">{stock.price}</div>
                    <div className="flex items-center justify-end gap-1 text-emerald-500 font-bold">
                        <ArrowUp className="h-4 w-4" />
                        {stock.change}
                    </div>
                </div>
            </div>

            {/* 3-Column Grid */}
            <div className="grid gap-6 lg:grid-cols-3">
                {/* Col 1: Basic Info */}
                <div className="rounded-xl border border-slate-800 bg-[#080a10] p-6">
                    <h3 className="mb-4 text-lg font-bold text-white">Company Profile</h3>
                    <div className="space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-800 text-slate-400">
                                <Users className="h-5 w-5" />
                            </div>
                            <div>
                                <p className="text-xs text-slate-500">CEO</p>
                                <p className="font-medium text-slate-200">{stock.ceo}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-800 text-slate-400">
                                <Calendar className="h-5 w-5" />
                            </div>
                            <div>
                                <p className="text-xs text-slate-500">Founded</p>
                                <p className="font-medium text-slate-200">{stock.founded}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-800 text-slate-400">
                                <Building2 className="h-5 w-5" />
                            </div>
                            <div>
                                <p className="text-xs text-slate-500">Shares Outstanding</p>
                                <p className="font-medium text-slate-200">{stock.shares}</p>
                            </div>
                        </div>
                    </div>
                    <div className="mt-6 pt-6 border-t border-slate-800">
                        <p className="text-sm text-slate-400 leading-relaxed">
                            Vietcombank is the leading commercial bank in Vietnam, providing a wide range of financial services including corporate banking, retail banking, and investment banking.
                        </p>
                    </div>
                </div>

                {/* Col 2: Key Ratios & Mini Chart */}
                <div className="rounded-xl border border-slate-800 bg-[#080a10] p-6">
                    <h3 className="mb-4 text-lg font-bold text-white">Key Statistics</h3>
                    <div className="grid grid-cols-2 gap-4 mb-6">
                        <div className="p-3 rounded-lg bg-slate-800/50">
                            <p className="text-xs text-slate-500">P/E Ratio</p>
                            <p className="text-xl font-bold text-white font-mono">15.2x</p>
                        </div>
                        <div className="p-3 rounded-lg bg-slate-800/50">
                            <p className="text-xs text-slate-500">P/B Ratio</p>
                            <p className="text-xl font-bold text-white font-mono">3.1x</p>
                        </div>
                        <div className="p-3 rounded-lg bg-slate-800/50">
                            <p className="text-xs text-slate-500">EPS</p>
                            <p className="text-xl font-bold text-white font-mono">5,840</p>
                        </div>
                        <div className="p-3 rounded-lg bg-slate-800/50">
                            <p className="text-xs text-slate-500">ROE</p>
                            <p className="text-xl font-bold text-white font-mono">21.5%</p>
                        </div>
                    </div>

                    {/* Sparkline Area */}
                    <div className="h-32 w-full bg-slate-800/20 rounded-lg border border-slate-800 relative overflow-hidden">
                        <div className="absolute inset-0 flex items-center justify-center text-xs text-slate-600">
                            [Price Chart Simulation]
                        </div>
                        <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
                            <path
                                d="M0,80 C20,75 40,90 60,60 C80,50 100,70 120,40 C140,30 160,50 180,20 C200,30 220,10 240,15"
                                fill="none"
                                stroke="#10b981"
                                strokeWidth="2"
                            />
                            <path
                                d="M0,80 C20,75 40,90 60,60 C80,50 100,70 120,40 C140,30 160,50 180,20 C200,30 220,10 240,15 V128 H0 Z"
                                fill="url(#gradientProfile)"
                                opacity="0.2"
                            />
                            <defs>
                                <linearGradient id="gradientProfile" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="#10b981" />
                                    <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
                                </linearGradient>
                            </defs>
                        </svg>
                    </div>
                </div>

                {/* Col 3: News */}
                <div className="rounded-xl border border-slate-800 bg-[#080a10] p-6">
                    <h3 className="mb-4 text-lg font-bold text-white">Latest News</h3>
                    <div className="space-y-4">
                        {news.map((item, i) => (
                            <div key={i} className="group cursor-pointer border-b border-slate-800 pb-3 last:border-0 last:pb-0">
                                <div className="flex items-start gap-3">
                                    <div className="mt-1">
                                        <Newspaper className="h-4 w-4 text-slate-500 group-hover:text-purple-400 transition-colors" />
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-medium text-slate-200 group-hover:text-purple-400 transition-colors line-clamp-2">
                                            {item.title}
                                        </h4>
                                        <div className="mt-1 flex items-center gap-2 text-xs text-slate-500">
                                            <span>{item.source}</span>
                                            <span>•</span>
                                            <span>{item.time}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <button className="mt-4 w-full rounded-lg border border-slate-700 py-2 text-sm font-medium text-slate-300 hover:bg-slate-800 hover:text-white transition-colors">
                        View All News
                    </button>
                </div>
            </div>
        </div>
    )
}
