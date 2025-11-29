"use client"

import { Navbar } from '@/components/navbar'
import { useParams } from 'next/navigation'
import { Bell, TrendingUp, TrendingDown, Zap, AlertTriangle, CheckCircle } from 'lucide-react'

export default function ToolsAlertsPage() {
    const params = useParams()
    const locale = params?.locale as string || 'vi'

    const alerts = [
        { id: 1, title: 'VCB - Breakout', message: 'Price crossed above MA20 (90,500). Volume spike detected.', time: '2 mins ago', type: 'bullish', icon: TrendingUp },
        { id: 2, title: 'HPG - Volume Alert', message: 'Unusual volume detected: 150% of 20-day average.', time: '15 mins ago', type: 'warning', icon: Zap },
        { id: 3, title: 'VN-Index - Support', message: 'Index touched key support level at 1250.', time: '1 hour ago', type: 'neutral', icon: CheckCircle },
        { id: 4, title: 'NVL - Bearish Crossover', message: 'MACD crossed below signal line.', time: '2 hours ago', type: 'bearish', icon: TrendingDown },
        { id: 5, title: 'FPT - New High', message: 'Stock hit 52-week high at 115,000.', time: '3 hours ago', type: 'bullish', icon: TrendingUp },
        { id: 6, title: 'System Maintenance', message: 'Scheduled maintenance tonight at 00:00.', time: '5 hours ago', type: 'system', icon: AlertTriangle },
    ]

    return (
        <div className="min-h-screen bg-[#0b0f19] font-sans text-slate-100">
            <Navbar locale={locale} />

            <div className="container mx-auto pt-24 px-6 pb-10 max-w-3xl">
                <div className="mb-8 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-600/20 text-purple-400">
                            <Bell className="h-5 w-5" />
                        </div>
                        <h1 className="text-2xl font-bold text-white">Notification Center</h1>
                    </div>
                    <button className="text-sm text-purple-400 hover:text-purple-300 font-medium">Mark all as read</button>
                </div>

                <div className="space-y-4">
                    {alerts.map((alert) => (
                        <div key={alert.id} className="group relative overflow-hidden rounded-xl border border-slate-800 bg-[#080a10] p-5 transition-all hover:border-slate-700 hover:bg-slate-800/50">
                            {/* Left Border Indicator */}
                            <div className={`absolute left-0 top-0 bottom-0 w-1 ${alert.type === 'bullish' ? 'bg-emerald-500' :
                                    alert.type === 'bearish' ? 'bg-rose-500' :
                                        alert.type === 'warning' ? 'bg-amber-500' :
                                            'bg-slate-500'
                                }`} />

                            <div className="flex items-start gap-4 pl-2">
                                <div className={`mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${alert.type === 'bullish' ? 'bg-emerald-500/10 text-emerald-500' :
                                        alert.type === 'bearish' ? 'bg-rose-500/10 text-rose-500' :
                                            alert.type === 'warning' ? 'bg-amber-500/10 text-amber-500' :
                                                'bg-slate-700/30 text-slate-400'
                                    }`}>
                                    <alert.icon className="h-5 w-5" />
                                </div>

                                <div className="flex-1">
                                    <div className="flex items-center justify-between">
                                        <h3 className="font-bold text-white text-base">{alert.title}</h3>
                                        <span className="text-xs text-slate-500 font-medium">{alert.time}</span>
                                    </div>
                                    <p className="mt-1 text-sm text-slate-400 leading-relaxed">{alert.message}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
