"use client"

export default function FootprintPage() {
    // Dummy data generation
    const candles = Array.from({ length: 12 }).map((_, i) => {
        const isUp = i % 2 === 0
        const rows = Array.from({ length: 24 }).map(() => ({
            bid: Math.floor(Math.random() * 500),
            ask: Math.floor(Math.random() * 500),
            isHighVol: Math.random() > 0.85
        }))
        return { isUp, rows }
    })

    return (
        <div className="flex h-full w-full flex-col bg-[#0b0f19] p-1">
            <div className="flex h-full gap-1 overflow-x-auto overflow-y-hidden">
                {candles.map((candle, idx) => (
                    <div key={idx} className="flex min-w-[140px] flex-col justify-end gap-[1px]">
                        {candle.rows.map((row, rIdx) => (
                            <div key={rIdx} className="flex h-4 w-full text-[10px] font-mono leading-none">
                                {/* Bid Side */}
                                <div className={`flex flex-1 items-center justify-end pr-1 border-r border-[#2a2e39] ${row.isHighVol ? 'bg-red-900/40 text-red-200 font-bold' : 'text-slate-500'
                                    }`}>
                                    {row.bid}
                                </div>
                                {/* Ask Side */}
                                <div className={`flex flex-1 items-center pl-1 ${row.isHighVol ? 'bg-green-900/40 text-green-200 font-bold' : 'text-slate-500'
                                    }`}>
                                    {row.ask}
                                </div>
                            </div>
                        ))}
                        {/* Candle Body Indicator */}
                        <div className={`h-1.5 w-full mt-1 rounded-sm ${candle.isUp ? 'bg-green-500' : 'bg-red-500'}`} />
                        <div className="text-center text-[10px] text-slate-600 mt-1 font-mono">
                            14:{30 + idx}
                        </div>
                    </div>
                ))}

                {/* Price Scale (Right) */}
                <div className="flex w-16 flex-col justify-end border-l border-[#2a2e39] bg-[#0b0f19]">
                    {Array.from({ length: 24 }).map((_, i) => (
                        <div key={i} className="flex h-4 items-center justify-center text-[10px] text-slate-400 border-b border-[#1e2330] font-mono">
                            {1250 + i * 0.5}
                        </div>
                    ))}
                    <div className="h-6" /> {/* Spacer for time */}
                </div>
            </div>
        </div>
    )
}
