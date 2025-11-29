"use client"

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { BarChart2, AlignLeft, Flame, Fish, Sigma, Settings, Search, Bell } from 'lucide-react'

const sidebarItems = [
    { icon: BarChart2, label: 'Footprint', href: '/order-flow/footprint' },
    { icon: AlignLeft, label: 'Market Profile', href: '/order-flow/market-profile' },
    { icon: Flame, label: 'Heatmap', href: '/order-flow/heatmap' },
    { icon: Fish, label: 'Shark Log', href: '/order-flow/shark-log' },
    { icon: Sigma, label: 'Derivatives', href: '/order-flow/derivatives' },
]

export default function OrderFlowLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname()

    return (
        <div className="flex h-screen w-full bg-[#0b0f19] text-slate-300 overflow-hidden font-mono">
            {/* Sidebar */}
            <aside className="flex w-[60px] flex-col items-center border-r border-[#2a2e39] bg-[#0b0f19] py-4">
                <div className="mb-8 flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 font-bold text-white">
                    V
                </div>
                <nav className="flex flex-1 flex-col gap-4">
                    {sidebarItems.map((item) => {
                        const isActive = pathname?.includes(item.href)
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`flex h-10 w-10 items-center justify-center rounded-lg transition-colors hover:bg-[#1e2330] hover:text-white ${isActive ? 'bg-[#1e2330] text-blue-400' : 'text-slate-500'
                                    }`}
                                title={item.label}
                            >
                                <item.icon className="h-5 w-5" />
                            </Link>
                        )
                    })}
                </nav>
                <button className="mt-auto flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 hover:bg-[#1e2330] hover:text-white">
                    <Settings className="h-5 w-5" />
                </button>
            </aside>

            {/* Main Content Area */}
            <div className="flex flex-1 flex-col">
                {/* Top Bar */}
                <header className="flex h-10 items-center justify-between border-b border-[#2a2e39] bg-[#0b0f19] px-4">
                    <div className="flex items-center gap-4">
                        {/* Symbol Input */}
                        <div className="flex items-center gap-2 rounded bg-[#1e2330] px-2 py-1">
                            <Search className="h-3 w-3 text-slate-500" />
                            <input
                                type="text"
                                defaultValue="VN30F1M"
                                className="w-20 bg-transparent text-xs font-bold text-white outline-none placeholder:text-slate-600"
                            />
                        </div>

                        {/* Timeframe Selector */}
                        <div className="flex items-center gap-1 bg-[#1e2330] rounded p-0.5">
                            {['M1', 'M5', 'M15', 'H1', 'H4'].map(tf => (
                                <button key={tf} className={`px-2 py-0.5 text-[10px] font-medium rounded ${tf === 'M15' ? 'bg-[#2a2e39] text-white' : 'text-slate-500 hover:text-slate-300'}`}>
                                    {tf}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2 text-xs">
                            <span className="text-green-500">● Connected</span>
                            <span className="text-slate-600">|</span>
                            <span className="text-slate-400">Latency: 12ms</span>
                        </div>
                        <button className="text-slate-500 hover:text-white">
                            <Bell className="h-4 w-4" />
                        </button>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 overflow-hidden relative">
                    {children}
                </main>
            </div>
        </div>
    )
}
