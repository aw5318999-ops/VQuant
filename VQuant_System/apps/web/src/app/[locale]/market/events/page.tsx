"use client"

import { Star } from 'lucide-react'

export default function MarketEventsPage() {
    const events = [
        { time: '19:30', country: 'US', flag: '🇺🇸', event: 'Nonfarm Payrolls (May)', impact: 3, actual: '272K', forecast: '185K', prev: '165K', isHigh: true },
        { time: '19:30', country: 'US', flag: '🇺🇸', event: 'Unemployment Rate', impact: 3, actual: '4.0%', forecast: '3.9%', prev: '3.9%', isHigh: true },
        { time: '14:00', country: 'DE', flag: '🇩🇪', event: 'GDP Growth Rate YoY', impact: 2, actual: '-0.2%', forecast: '-0.2%', prev: '-0.2%', isHigh: false },
        { time: '09:30', country: 'CN', flag: '🇨🇳', event: 'CPI YoY', impact: 2, actual: '0.3%', forecast: '0.4%', prev: '0.3%', isHigh: false },
        { time: '16:30', country: 'UK', flag: '🇬🇧', event: 'BoE Interest Rate Decision', impact: 3, actual: '5.25%', forecast: '5.25%', prev: '5.25%', isHigh: true },
        { time: '21:00', country: 'US', flag: '🇺🇸', event: 'ISM Manufacturing PMI', impact: 2, actual: '48.7', forecast: '49.6', prev: '49.2', isHigh: false },
        { time: '07:30', country: 'VN', flag: '🇻🇳', event: 'CPI YoY (May)', impact: 2, actual: '4.44%', forecast: '4.5%', prev: '4.4%', isHigh: false },
        { time: '07:30', country: 'VN', flag: '🇻🇳', event: 'Trade Balance', impact: 1, actual: '$2.1B', forecast: '$1.8B', prev: '$1.5B', isHigh: false },
    ]

    return (
        <div className="rounded-lg border border-slate-800 bg-[#080a10] p-6">
            <h3 className="mb-6 text-lg font-bold text-white">Economic Calendar</h3>
            <div className="overflow-x-auto">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b border-slate-800 text-left text-slate-500">
                            <th className="pb-4 font-medium w-20">Time</th>
                            <th className="pb-4 font-medium w-16 text-center">Country</th>
                            <th className="pb-4 font-medium">Event</th>
                            <th className="pb-4 font-medium w-24 text-center">Impact</th>
                            <th className="pb-4 font-medium text-right w-24">Actual</th>
                            <th className="pb-4 font-medium text-right w-24">Forecast</th>
                            <th className="pb-4 font-medium text-right w-24">Previous</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/50">
                        {events.map((evt, i) => (
                            <tr key={i} className={`group hover:bg-slate-800/30 ${evt.isHigh ? 'bg-slate-800/10' : ''}`}>
                                <td className="py-4 font-mono text-slate-400">{evt.time}</td>
                                <td className="py-4 text-center text-xl">{evt.flag}</td>
                                <td className={`py-4 font-medium ${evt.isHigh ? 'text-white font-bold' : 'text-slate-300'}`}>
                                    {evt.event}
                                </td>
                                <td className="py-4">
                                    <div className="flex justify-center gap-0.5">
                                        {[...Array(3)].map((_, starIdx) => (
                                            <Star
                                                key={starIdx}
                                                className={`h-3 w-3 ${starIdx < evt.impact ? (evt.impact === 3 ? 'fill-rose-500 text-rose-500' : 'fill-yellow-500 text-yellow-500') : 'fill-slate-700 text-slate-700'}`}
                                            />
                                        ))}
                                    </div>
                                </td>
                                <td className="py-4 text-right font-mono font-bold text-white">{evt.actual}</td>
                                <td className="py-4 text-right font-mono text-slate-400">{evt.forecast}</td>
                                <td className="py-4 text-right font-mono text-slate-500">{evt.prev}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
