"use client"

export default function DerivativesPage() {
    // Dummy Option Chain Data
    const strikes = Array.from({ length: 20 }).map((_, i) => {
        const strike = 1240 + i * 5
        const isATM = strike === 1260

        return {
            strike,
            isATM,
            call: {
                bid: (Math.random() * 10 + 5).toFixed(1),
                ask: (Math.random() * 10 + 6).toFixed(1),
                vol: Math.floor(Math.random() * 500),
                delta: (0.5 + Math.random() * 0.4).toFixed(2),
                gamma: (Math.random() * 0.1).toFixed(3)
            },
            put: {
                bid: (Math.random() * 10 + 5).toFixed(1),
                ask: (Math.random() * 10 + 6).toFixed(1),
                vol: Math.floor(Math.random() * 500),
                delta: (-0.5 + Math.random() * 0.4).toFixed(2),
                gamma: (Math.random() * 0.1).toFixed(3)
            }
        }
    })

    return (
        <div className="h-full w-full bg-[#0b0f19] p-4 font-mono text-xs overflow-hidden flex flex-col">
            {/* Header Info */}
            <div className="flex justify-between items-center mb-4 px-2">
                <div className="flex gap-4">
                    <span className="text-slate-400">Underlying: <strong className="text-white">VN30F1M</strong></span>
                    <span className="text-slate-400">Price: <strong className="text-green-400">1260.5</strong></span>
                </div>
                <div className="flex gap-4">
                    <span className="text-slate-400">Expiry: <strong className="text-white">15 Jun 2024</strong></span>
                    <span className="text-slate-400">DTE: <strong className="text-yellow-400">14 Days</strong></span>
                </div>
            </div>

            <div className="w-full border border-[#2a2e39] bg-[#151924] flex flex-col h-full">
                {/* Table Header */}
                <div className="grid grid-cols-11 gap-1 border-b border-[#2a2e39] bg-[#1e2330] p-2 font-bold text-slate-300 text-center shrink-0">
                    {/* CALLS */}
                    <div className="col-span-5 grid grid-cols-5 gap-1">
                        <div>Delta</div>
                        <div>Gamma</div>
                        <div>Vol</div>
                        <div>Bid</div>
                        <div>Ask</div>
                    </div>

                    {/* STRIKE */}
                    <div className="col-span-1 text-yellow-500">STRIKE</div>

                    {/* PUTS */}
                    <div className="col-span-5 grid grid-cols-5 gap-1">
                        <div>Bid</div>
                        <div>Ask</div>
                        <div>Vol</div>
                        <div>Delta</div>
                        <div>Gamma</div>
                    </div>
                </div>

                {/* Rows */}
                <div className="flex-1 overflow-y-auto">
                    {strikes.map((row, idx) => (
                        <div
                            key={idx}
                            className={`grid grid-cols-11 gap-1 border-b border-[#2a2e39]/30 p-1.5 text-center hover:bg-[#1e2330] transition-colors ${row.isATM ? 'bg-[#1e2330] border-yellow-500/30' : ''
                                }`}
                        >
                            {/* CALLS Data */}
                            <div className="col-span-5 grid grid-cols-5 gap-1 text-slate-400">
                                <div className="text-slate-500">{row.call.delta}</div>
                                <div className="text-slate-600">{row.call.gamma}</div>
                                <div className="text-white">{row.call.vol}</div>
                                <div className="text-green-400">{row.call.bid}</div>
                                <div className="text-red-400">{row.call.ask}</div>
                            </div>

                            {/* STRIKE */}
                            <div className={`col-span-1 font-bold ${row.isATM ? 'text-yellow-400 bg-yellow-900/20 rounded' : 'text-slate-300'}`}>
                                {row.strike}
                            </div>

                            {/* PUTS Data */}
                            <div className="col-span-5 grid grid-cols-5 gap-1 text-slate-400">
                                <div className="text-green-400">{row.put.bid}</div>
                                <div className="text-red-400">{row.put.ask}</div>
                                <div className="text-white">{row.put.vol}</div>
                                <div className="text-slate-500">{row.put.delta}</div>
                                <div className="text-slate-600">{row.put.gamma}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
