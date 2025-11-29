"use client"

import { useEffect, useState } from 'react'

export default function SharkLogPage() {
    const [logs, setLogs] = useState<any[]>([])

    // Simulate incoming data
    useEffect(() => {
        const generateLog = (offset: number) => {
            const isBuy = Math.random() > 0.5
            const volume = Math.floor(Math.random() * 500000) + 10000
            const price = 1250 + Math.random() * 20
            const value = (volume * price * 100000) // Simulated value
            const isShark = value > 5000000000 // > 5 Billion

            return {
                id: Date.now() + offset,
                time: new Date().toLocaleTimeString(),
                symbol: 'VN30F1M',
                price: price.toFixed(1),
                volume: volume.toLocaleString(),
                value: (value / 1000000000).toFixed(2) + 'B',
                type: isBuy ? 'Buy' : 'Sell',
                isShark,
                isNew: offset === 0
            }
        }

        const initialLogs = Array.from({ length: 20 }).map((_, i) => generateLog(i))
        setLogs(initialLogs)

        const interval = setInterval(() => {
            setLogs(prev => [generateLog(0), ...prev.slice(0, 19)])
        }, 2000)

        return () => clearInterval(interval)
    }, [])

    return (
        <div className="h-full w-full bg-[#0b0f19] p-4 font-mono text-xs overflow-hidden flex flex-col">
            <div className="w-full border border-[#2a2e39] bg-[#151924] flex flex-col h-full">
                {/* Header */}
                <div className="grid grid-cols-7 gap-4 border-b border-[#2a2e39] bg-[#1e2330] p-3 font-bold text-slate-300 shrink-0">
                    <div>Time</div>
                    <div>Symbol</div>
                    <div className="text-right">Price</div>
                    <div className="text-right">Volume</div>
                    <div className="text-right">Value</div>
                    <div className="text-center">Type</div>
                    <div className="text-center">Shark</div>
                </div>

                {/* Rows */}
                <div className="flex-1 overflow-y-auto">
                    {logs.map((log) => (
                        <div
                            key={log.id}
                            className={`grid grid-cols-7 gap-4 border-b border-[#2a2e39]/50 p-3 transition-colors duration-500 ${log.isShark ? 'bg-purple-900/20 hover:bg-purple-900/30' : 'hover:bg-[#1e2330]'
                                } ${log.isNew ? 'animate-pulse bg-slate-800' : ''}`}
                        >
                            <div className="text-slate-400">{log.time}</div>
                            <div className="font-bold text-white">{log.symbol}</div>
                            <div className={`text-right font-bold ${log.type === 'Buy' ? 'text-green-400' : 'text-red-400'}`}>
                                {log.price}
                            </div>
                            <div className="text-right text-slate-300">{log.volume}</div>
                            <div className={`text-right font-bold ${log.isShark ? 'text-purple-400' : 'text-slate-400'}`}>
                                {log.value}
                            </div>
                            <div className={`text-center font-bold ${log.type === 'Buy' ? 'text-green-500' : 'text-red-500'}`}>
                                {log.type.toUpperCase()}
                            </div>
                            <div className="text-center">
                                {log.isShark && (
                                    <span className="inline-block rounded bg-purple-600 px-2 py-0.5 text-[10px] font-bold text-white">
                                        SHARK
                                    </span>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
