"use client"

import Link from 'next/link'
import { usePathname, useParams } from 'next/navigation'
import { Navbar } from '@/components/navbar'
import { LayoutDashboard, PieChart, FileText } from 'lucide-react'

const tabs = [
    { label: 'Hiệu suất (Performance)', href: '/fund/performance', icon: LayoutDashboard },
    { label: 'Danh mục (Portfolio)', href: '/fund/portfolio', icon: PieChart },
    { label: 'Báo cáo (Reports)', href: '/fund/reports', icon: FileText },
]

export default function FundLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname()
    const params = useParams()
    const locale = params?.locale as string || 'vi'

    return (
        <div className="min-h-screen bg-[#020617] text-slate-100 font-sans selection:bg-amber-500/30">
            {/* Main Navbar */}
            <Navbar locale={locale} />

            {/* Sub-header */}
            <div className="fixed top-20 left-0 right-0 z-40 border-b border-slate-800 bg-[#020617]/95 backdrop-blur-md">
                <div className="container mx-auto px-6">
                    <div className="flex items-center gap-8 overflow-x-auto no-scrollbar">
                        {tabs.map((tab) => {
                            const isActive = pathname?.includes(tab.href)
                            return (
                                <Link
                                    key={tab.href}
                                    href={tab.href}
                                    className={`group flex items-center gap-2 border-b-2 px-1 py-4 text-sm font-medium transition-colors ${isActive
                                            ? 'border-amber-500 text-amber-500'
                                            : 'border-transparent text-slate-400 hover:text-slate-200'
                                        }`}
                                >
                                    <tab.icon className={`h-4 w-4 ${isActive ? 'text-amber-500' : 'text-slate-500 group-hover:text-slate-300'}`} />
                                    <span className="whitespace-nowrap">{tab.label}</span>
                                </Link>
                            )
                        })}
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <main className="pt-36 pb-20 container mx-auto px-6 min-h-screen">
                {children}
            </main>
        </div>
    )
}
