"use client"

import { Building2, User, Users } from 'lucide-react'

export default function AnalysisOwnershipPage() {
    const shareholders = [
        { name: 'State Bank of Vietnam', percent: '74.8%', type: 'State' },
        { name: 'Mizuho Bank', percent: '15.0%', type: 'Foreign' },
        { name: 'GIC Private Limited', percent: '2.5%', type: 'Foreign' },
    ]

    const subsidiaries = [
        { name: 'VCBS (Securities)', percent: '100%' },
        { name: 'Vietcombank Leasing', percent: '100%' },
        { name: 'VCB Money Transfer', percent: '70%' },
        { name: 'Cardif Life Insurance', percent: '45%' },
    ]

    return (
        <div className="h-[calc(100vh-140px)] flex items-center justify-center overflow-auto p-10">
            <div className="relative flex items-center gap-20">

                {/* Left: Shareholders */}
                <div className="flex flex-col gap-6">
                    {shareholders.map((sh, i) => (
                        <div key={i} className="relative flex items-center">
                            <div className="w-64 rounded-xl border border-slate-700 bg-[#080a10] p-4 transition-transform hover:scale-105 hover:border-purple-500 z-10">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-800 text-slate-400">
                                        {sh.type === 'State' ? <Building2 className="h-5 w-5" /> : <Users className="h-5 w-5" />}
                                    </div>
                                    <div>
                                        <p className="font-bold text-white text-sm">{sh.name}</p>
                                        <p className="text-xs text-slate-400">{sh.type} • <span className="text-emerald-400 font-bold">{sh.percent}</span></p>
                                    </div>
                                </div>
                            </div>
                            {/* Connector Line */}
                            <div className="absolute left-full top-1/2 h-[1px] w-20 bg-slate-700" />
                            <div className="absolute left-full top-1/2 h-2 w-2 -translate-y-1/2 translate-x-20 rounded-full bg-slate-700" />
                        </div>
                    ))}
                </div>

                {/* Center: Company Node */}
                <div className="relative z-20">
                    <div className="flex h-40 w-40 flex-col items-center justify-center rounded-full border-4 border-emerald-500 bg-[#0b0f19] shadow-[0_0_50px_rgba(16,185,129,0.3)]">
                        <h2 className="text-3xl font-bold text-white">VCB</h2>
                        <p className="text-xs font-bold text-emerald-500">PARENT</p>
                    </div>
                </div>

                {/* Right: Subsidiaries */}
                <div className="flex flex-col gap-6">
                    {subsidiaries.map((sub, i) => (
                        <div key={i} className="relative flex items-center">
                            {/* Connector Line */}
                            <div className="absolute right-full top-1/2 h-[1px] w-20 bg-slate-700" />
                            <div className="absolute right-full top-1/2 h-2 w-2 -translate-y-1/2 -translate-x-20 rounded-full bg-slate-700" />

                            <div className="w-64 rounded-xl border border-slate-700 bg-[#080a10] p-4 transition-transform hover:scale-105 hover:border-blue-500 z-10 ml-20">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-800 text-slate-400">
                                        <Building2 className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <p className="font-bold text-white text-sm">{sub.name}</p>
                                        <p className="text-xs text-slate-400">Owned: <span className="text-blue-400 font-bold">{sub.percent}</span></p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    )
}
