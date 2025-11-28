"use client"

import { useEffect, useState } from 'react'

interface MarketData {
  symbol: string
  value: number
  change: number
  changePercent: number
}

const mockData: MarketData[] = [
  { symbol: 'VN-INDEX', value: 1250.45, change: 12.3, changePercent: 0.99 },
  { symbol: 'VN30', value: 1285.67, change: -5.2, changePercent: -0.4 },
  { symbol: 'HNX', value: 245.12, change: 3.1, changePercent: 1.28 },
  { symbol: 'GOLD', value: 2650.8, change: 15.5, changePercent: 0.59 },
  { symbol: 'BTC', value: 43250.0, change: -1200.0, changePercent: -2.7 },
  { symbol: 'DXY', value: 104.25, change: 0.35, changePercent: 0.34 },
]

export function MarketTicker() {
  const [data, setData] = useState<MarketData[]>(mockData)

  useEffect(() => {
    const interval = setInterval(() => {
      setData((prev) =>
        prev.map((item) => ({
          ...item,
          value: item.value + (Math.random() - 0.5) * 10,
          change: item.change + (Math.random() - 0.5) * 2,
          changePercent: item.changePercent + (Math.random() - 0.5) * 0.5,
        })),
      )
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="border-y border-slate-200 bg-slate-50 dark:border-white/5 dark:bg-black">
      <div className="overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...data, ...data].map((item, idx) => (
            <div key={idx} className="mx-8 flex items-center gap-4 py-3">
              <span className="font-mono text-xs text-slate-500 dark:text-slate-400">{item.symbol}</span>
              <span className="font-mono text-sm font-medium text-slate-900 dark:text-white">
                {item.value.toFixed(2)}
              </span>
              <span
                className={`font-mono text-xs ${
                  item.change >= 0 ? 'text-green-600 dark:text-green-500' : 'text-red-600 dark:text-red-500'
                }`}
              >
                {item.change >= 0 ? '+' : ''}
                {item.change.toFixed(2)} ({item.changePercent >= 0 ? '+' : ''}
                {item.changePercent.toFixed(2)}%)
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

