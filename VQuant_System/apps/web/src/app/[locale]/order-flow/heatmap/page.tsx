"use client"

export default function HeatmapPage() {
    // Dummy Heatmap Data
    const priceLevels = Array.from({ length: 40 }).map((_, i) => {
        const price = 1260 - i * 0.25
        // Heatmap intensity (0-1)
        const intensity = Math.random()
        // Color based on intensity (Blue -> Yellow -> Red)
        let color = 'bg-transparent'
        if (intensity > 0.9) color = 'bg-red-500/80'
        else if (intensity > 0.7) color = 'bg-orange-500/60'
        else if (intensity > 0.5) color = 'bg-yellow-500/40'
        else if (intensity > 0.3) color = 'bg-blue-500/20'

        return { price, color }
    })

    // Dummy Bubbles (Market Orders)
    const bubbles = Array.from({ length: 20 }).map((_, i) => ({
        top: `${Math.random() * 80 + 10}%`,
        left: `${Math.random() * 90}%`,
        size: Math.random() * 40 + 10,
        isBuy: Math.random() > 0.5,
        volume: Math.floor(Math.random() * 100)
    }))

    return (
        <div className="relative h-full w-full bg-[#0b0f19] overflow-hidden font-mono">
            {/* Heatmap Layers */}
            <div className="absolute inset-0 flex flex-col">
                {priceLevels.map((level, idx) => (
                    <div key={idx} className={`flex-1 w-full ${level.color} border-b border-[#0b0f19]/10 relative group`}>
                        <div className="absolute right-0 top-0 h-full px-2 flex items-center text-[10px] text-slate-500 bg-[#0b0f19]/50 group-hover:text-white">
                            {level.price.toFixed(2)}
                        </div>
                    </div>
                ))}
            </div>

            {/* Bubbles Overlay */}
            <div className="absolute inset-0 pointer-events-none">
                {bubbles.map((bubble, idx) => (
                    <div
                        key={idx}
                        className={`absolute rounded-full flex items-center justify-center text-[10px] font-bold text-white/90 shadow-lg backdrop-blur-sm transition-transform hover:scale-110 ${bubble.isBuy ? 'bg-green-500/60 border border-green-400' : 'bg-red-500/60 border border-red-400'
                            }`}
                        style={{
                            top: bubble.top,
                            left: bubble.left,
                            width: `${bubble.size}px`,
                            height: `${bubble.size}px`,
                        }}
                    >
                        {bubble.size > 20 && bubble.volume}
                    </div>
                ))}
            </div>

            {/* Best Bid/Ask Lines */}
            <div className="absolute left-0 right-0 top-[45%] h-[1px] bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]" />
            <div className="absolute left-0 right-0 top-[40%] h-[1px] bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]" />

        </div>
    )
}
