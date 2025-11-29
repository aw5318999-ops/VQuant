"use client"

import Link from 'next/link'
import { usePathname, useParams } from 'next/navigation'
import { Navbar } from '@/components/navbar'
import { Globe, PieChart, Calendar, TrendingUp } from 'lucide-react'

const sidebarItems = [
    { label: 'Tổng quan', href: '/market/overview', icon: Globe },
    { label: 'Dòng tiền Ngành', href: '/market/sectors', icon: PieChart },
    { label: 'Sự kiện Kinh tế', href: '/market/events', icon: Calendar },
    { label: 'Top Biến động', href: '/market/movers', icon: TrendingUp },
]

export default function MarketLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname()
    const params = useParams()
    const locale = params?.locale as string || 'vi'

    return (
        <div className="min-h-screen bg-[#0b0f19] text-slate-100 font-sans selection:bg-blue-500/30">
            {/* Main Navbar */}
            <Navbar locale={locale} />

            <div className="flex pt-20 min-h-screen">
                {/* Sidebar */}
                <aside className="fixed left-0 top-20 bottom-0 w-[240px] border-r border-slate-800 bg-[#080a10] overflow-y-auto">
                    <div className="p-4">
                        <h2 className="mb-4 px-4 text-xs font-bold uppercase tracking-wider text-slate-500">
                            Market Data
                        </h2>
                        <nav className="space-y-1">
                            {sidebarItems.map((item) => {
                                const isActive = pathname?.includes(item.href)
                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors ${isActive
                                                ? 'bg-blue-600/10 text-blue-400 border-r-2 border-blue-500'
                                                : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
                                            }`}
                                    >
                                        <item.icon className={`h-4 w-4 ${isActive ? 'text-blue-400' : 'text-slate-500'}`} />
                                        <span>{item.label}</span>
                                    </Link>
                                )
                            })}
                        </nav>
                    </div>
                </aside>

                {/* Main Content */}
                <main className="flex-1 ml-[240px] bg-[#0b0f19] p-6">
                    {children}
                </main>
            </div>
        </div>
    )
}
