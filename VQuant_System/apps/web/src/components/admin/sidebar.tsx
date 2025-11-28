"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, Users, BarChart3, Newspaper, Settings, ShieldCheck } from "lucide-react"
import { cn } from "@/lib/utils"

const sidebarItems = [
    {
        title: "Dashboard",
        href: "/admin",
        icon: LayoutDashboard,
    },
    {
        title: "Quản lý Users",
        href: "/admin/users",
        icon: Users,
    },
    {
        title: "Quản lý Mã (Symbol)",
        href: "/admin/symbols",
        icon: BarChart3,
    },
    {
        title: "Cấu hình V-Score",
        href: "/admin/v-score",
        icon: Settings,
    },
    {
        title: "Cấu hình Tin tức",
        href: "/admin/news",
        icon: Newspaper,
    },
]

export function AdminSidebar() {
    const pathname = usePathname()

    return (
        <div className="flex h-screen w-64 flex-col border-r bg-slate-950 text-white">
            <div className="flex h-16 items-center border-b border-slate-800 px-6">
                <ShieldCheck className="mr-2 h-6 w-6 text-blue-500" />
                <span className="text-lg font-bold">VQuant Admin</span>
            </div>
            <nav className="flex-1 space-y-1 p-4">
                {sidebarItems.map((item) => {
                    // Check if current path starts with item href (for active state)
                    // Exact match for dashboard, prefix match for others if needed
                    const isActive = item.href === "/admin"
                        ? pathname === item.href || pathname?.endsWith("/admin")
                        : pathname?.startsWith(item.href)

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center rounded-lg px-4 py-3 text-sm font-medium transition-colors",
                                isActive
                                    ? "bg-blue-600 text-white"
                                    : "text-slate-400 hover:bg-slate-900 hover:text-white"
                            )}
                        >
                            <item.icon className="mr-3 h-5 w-5" />
                            {item.title}
                        </Link>
                    )
                })}
            </nav>
            <div className="border-t border-slate-800 p-4">
                <div className="text-xs text-slate-500">
                    v1.0.0
                </div>
            </div>
        </div>
    )
}
