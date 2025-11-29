"use client"

import Link from 'next/link'
import { usePathname, useParams } from 'next/navigation'
import { Navbar } from '@/components/navbar'
import { User, Activity, BrainCircuit, FileBarChart, Users, Search } from 'lucide-react'

const sidebarItems = [
    { label: 'Hồ sơ 360', href: '/analysis/profile', icon: User },
    { label: 'V-Score & Định giá', href: '/analysis/v-score', icon: Activity },
    { label: 'VQuant AI Insight', href: '/analysis/ai-insight', icon: BrainCircuit },
    { label: 'Báo cáo Tài chính', href: '/analysis/financials', icon: FileBarChart },
    { label: 'Mạng lưới Cổ đông', href: '/analysis/ownership', icon: Users },
]

export default function AnalysisLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname()
    const params = useParams()
    const locale = params?.locale as string || 'vi'

    return (
        <div className="min-h-screen bg-[#0b0f19] text-slate-100 font-sans selection:bg-purple-500/30">
            {/* Main Navbar */}
            <Navbar locale={locale} />

            <div className="flex pt-20 min-h-screen">
                {/* Sidebar */}
                <aside className="fixed left-0 top-20 bottom-0 w-[240px] border-r border-slate-800 bg-[#080a10] overflow-y-auto">
                    <div className="p-4">
                        <h2 className="mb-4 px-4 text-xs font-bold uppercase tracking-wider text-slate-500">
                            Analysis Tools
                        </h2>
                        <nav className="space-y-1">
                            {sidebarItems.map((item) => {
                                const isActive = pathname?.includes(item.href)
                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors ${isActive
                                                ? 'bg-purple-600/10 text-purple-400 border-r-2 border-purple-500'
                                                : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
                                            }`}
                                    >
                                        <item.icon className={`h-4 w-4 ${isActive ? 'text-purple-400' : 'text-slate-500'}`} />
                                        <span>{item.label}</span>
                                    </Link>
                                )
                            })}
                        </nav>
                    </div>
                </aside>

                {/* Main Content */}
                <main className="flex-1 ml-[240px] bg-[#0b0f19]">
                    {/* Sub-header with Search */}
                    <div className="sticky top-20 z-30 border-b border-slate-800 bg-[#0b0f19]/95 backdrop-blur-md px-6 py-4">
                        <div className="flex items-center justify-between">
                            <div className="relative w-full max-w-md">
                                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                                <input
                                    type="text"
                                    placeholder="Nhập mã cổ phiếu (VD: VCB, FPT...)"
                                    className="w-full rounded-lg border border-slate-700 bg-[#080a10] py-2 pl-10 pr-4 text-sm text-white placeholder-slate-500 focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
                                />
                            </div>
                            <div className="flex items-center gap-4 text-sm text-slate-400">
                                <span>Dữ liệu được cập nhật: <span className="text-white font-mono">Real-time</span></span>
                            </div>
                        </div>
                    </div>

                    <div className="p-6">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    )
}
