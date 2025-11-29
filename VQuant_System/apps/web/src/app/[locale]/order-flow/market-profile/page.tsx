"use client"

export default function MarketProfilePage() {
    // Dummy TPO data
    const priceLevels = Array.from({ length: 30 }).map((_, i) => {
        const price = 1265 - i * 0.5
        // Bell curve distribution simulation
        const center = 15
        const dist = Math.abs(i - center)
        const count = Math.max(1, Math.floor(26 - dist * 1.5 - Math.random() * 5))
        const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".slice(0, count)

        const isPOC = i === center
        const isVA = dist < 8 // Value Area

        return { price, letters, isPOC, isVA }
    })

    return (
        <div className="flex h-full w-full bg-[#0b0f19] p-4 font-mono text-xs">
            <div className="flex h-full w-full border border-[#2a2e39] bg-[#0b0f19]">
                {/* Price Axis */}
                <div className="flex flex-col border-r border-[#2a2e39] bg-[#151924] py-2">
                    {priceLevels.map((level, idx) => (
                        <div key={idx} className={`flex h-5 items-center justify-end px-2 ${level.isPOC ? 'bg-red-900/30 text-red-400 font-bold' : 'text-slate-500'}`}>
                            {level.price.toFixed(1)}
                        </div>
                    ))}
                </div>

                {/* TPO Profile */}
                <div className="flex-1 overflow-x-auto py-2 pl-2">
                    {priceLevels.map((level, idx) => (
                        <div key={idx} className="flex h-5 items-center relative group">
                            {/* POC Line */}
                            {level.isPOC && (
                                <div className="absolute left-0 right-0 top-1/2 h-[1px] bg-red-500/50 w-full z-0" />
                            )}

                            {/* Letters */}
                            <div className="flex z-10">
                                {level.letters.split('').map((char, cIdx) => (
                                    <span
                                        key={cIdx}
                                        className={`flex h-5 w-4 items-center justify-center ${level.isPOC ? 'bg-red-500 text-white' :
                                                level.isVA ? 'bg-blue-600/80 text-blue-100' : 'bg-slate-700/50 text-slate-400'
                                            } border-r border-[#0b0f19]/20 text-[10px]`}
                                    >
                                        {char}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Info Panel */}
                <div className="w-64 border-l border-[#2a2e39] bg-[#151924] p-4 text-slate-400">
                    <h3 className="mb-4 text-sm font-bold text-white">Session Stats</h3>
                    <div className="space-y-2 text-xs">
                        <div className="flex justify-between"><span>Open:</span> <span className="text-white">1255.0</span></div>
                        <div className="flex justify-between"><span>High:</span> <span className="text-green-400">1265.0</span></div>
                        <div className="flex justify-between"><span>Low:</span> <span className="text-red-400">1250.0</span></div>
                        <div className="flex justify-between"><span>Close:</span> <span className="text-white">1260.5</span></div>
                        <div className="my-2 border-t border-[#2a2e39]" />
                        <div className="flex justify-between"><span>POC:</span> <span className="text-red-400 font-bold">1257.5</span></div>
                        <div className="flex justify-between"><span>VAH:</span> <span className="text-blue-400">1261.5</span></div>
                        <div className="flex justify-between"><span>VAL:</span> <span className="text-blue-400">1253.5</span></div>
                    </div>
                </div>
            </div>
        </div>
    )
}
