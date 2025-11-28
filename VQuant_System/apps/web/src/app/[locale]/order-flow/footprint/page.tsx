"use client"

import { useState, useEffect } from 'react'
import { FaTimes, FaCheck, FaCog } from 'react-icons/fa'

export default function FootprintPage() {
    const [isLoaded, setIsLoaded] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const [settings, setSettings] = useState({
        symbol: 'VN30F1M',
        barPeriod: '5 Minutes',
        tickSize: '0.1',
        daysToLoad: '2',
        graphType: 'Footprint Bid/Ask',
    })

    const handleLoad = () => {
        setIsLoading(true)
        // Simulate loading delay
        setTimeout(() => {
            setIsLoading(false)
            setIsLoaded(true)
        }, 1500)
    }

    const handleCancel = () => {
        // Reset or close logic if needed, for now just log
        console.log('Cancelled')
    }

    return (
        <div className="relative h-screen w-full bg-black font-mono text-xs text-slate-300 overflow-hidden selection:bg-slate-700 selection:text-white">
            {/* Grid Background */}
            <div
                className="absolute inset-0 pointer-events-none opacity-20"
                style={{
                    backgroundImage: `
            linear-gradient(to right, #333 1px, transparent 1px),
            linear-gradient(to bottom, #333 1px, transparent 1px)
          `,
                    backgroundSize: '40px 40px',
                }}
            />

            {/* Main Content Area */}
            {!isLoaded && !isLoading && (
                <div className="absolute inset-0 flex items-center justify-center z-50 bg-black/50 backdrop-blur-sm">
                    {/* Settings Window - Sierra Style */}
                    <div className="w-[400px] bg-[#1e1e1e] border border-[#444] shadow-[4px_4px_0px_0px_rgba(0,0,0,0.5)]">
                        {/* Window Header */}
                        <div className="flex items-center justify-between bg-[#2d2d2d] px-2 py-1 border-b border-[#444] select-none cursor-move">
                            <div className="flex items-center gap-2">
                                <FaCog className="text-slate-400" />
                                <span className="font-bold text-slate-200">Chart Settings</span>
                            </div>
                            <button className="text-slate-400 hover:text-white">
                                <FaTimes />
                            </button>
                        </div>

                        {/* Window Body */}
                        <div className="p-4 space-y-4">
                            {/* Symbol */}
                            <div className="grid grid-cols-3 items-center gap-2">
                                <label className="text-right text-slate-400">Symbol:</label>
                                <input
                                    type="text"
                                    value={settings.symbol}
                                    onChange={(e) => setSettings({ ...settings, symbol: e.target.value })}
                                    className="col-span-2 bg-black border border-[#444] px-2 py-1 text-white focus:outline-none focus:border-slate-500"
                                />
                            </div>

                            {/* Bar Period */}
                            <div className="grid grid-cols-3 items-center gap-2">
                                <label className="text-right text-slate-400">Bar Period:</label>
                                <select
                                    value={settings.barPeriod}
                                    onChange={(e) => setSettings({ ...settings, barPeriod: e.target.value })}
                                    className="col-span-2 bg-black border border-[#444] px-2 py-1 text-white focus:outline-none focus:border-slate-500"
                                >
                                    <option>1 Minute</option>
                                    <option>5 Minutes</option>
                                    <option>15 Minutes</option>
                                    <option>30 Minutes</option>
                                    <option>1 Hour</option>
                                    <option>4 Range</option>
                                    <option>8 Renko</option>
                                </select>
                            </div>

                            {/* Tick Size */}
                            <div className="grid grid-cols-3 items-center gap-2">
                                <label className="text-right text-slate-400">Tick Size:</label>
                                <input
                                    type="text"
                                    value={settings.tickSize}
                                    onChange={(e) => setSettings({ ...settings, tickSize: e.target.value })}
                                    className="col-span-2 bg-black border border-[#444] px-2 py-1 text-white focus:outline-none focus:border-slate-500"
                                />
                            </div>

                            {/* Days to Load */}
                            <div className="grid grid-cols-3 items-center gap-2">
                                <label className="text-right text-slate-400">Days to Load:</label>
                                <input
                                    type="number"
                                    value={settings.daysToLoad}
                                    onChange={(e) => setSettings({ ...settings, daysToLoad: e.target.value })}
                                    className="col-span-2 bg-black border border-[#444] px-2 py-1 text-white focus:outline-none focus:border-slate-500"
                                />
                            </div>

                            {/* Graph Type */}
                            <div className="grid grid-cols-3 items-center gap-2">
                                <label className="text-right text-slate-400">Graph Type:</label>
                                <select
                                    value={settings.graphType}
                                    onChange={(e) => setSettings({ ...settings, graphType: e.target.value })}
                                    className="col-span-2 bg-black border border-[#444] px-2 py-1 text-white focus:outline-none focus:border-slate-500"
                                >
                                    <option>Footprint Bid/Ask</option>
                                    <option>Footprint Delta</option>
                                    <option>Footprint Volume</option>
                                    <option>OHLC</option>
                                    <option>Candlestick</option>
                                </select>
                            </div>
                        </div>

                        {/* Window Footer */}
                        <div className="flex justify-end gap-2 p-4 border-t border-[#444] bg-[#252525]">
                            <button
                                onClick={handleLoad}
                                className="px-6 py-1 bg-[#333] border border-[#555] text-white hover:bg-[#444] active:bg-[#222] active:border-[#333] transition-none shadow-[2px_2px_0px_0px_rgba(0,0,0,0.3)] active:shadow-none active:translate-y-[1px] active:translate-x-[1px]"
                            >
                                OK
                            </button>
                            <button
                                onClick={handleCancel}
                                className="px-6 py-1 bg-[#333] border border-[#555] text-white hover:bg-[#444] active:bg-[#222] active:border-[#333] transition-none shadow-[2px_2px_0px_0px_rgba(0,0,0,0.3)] active:shadow-none active:translate-y-[1px] active:translate-x-[1px]"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Loading State */}
            {isLoading && (
                <div className="absolute inset-0 flex flex-col items-center justify-center z-50 bg-black">
                    <div className="text-green-500 font-bold text-lg animate-pulse">
                        LOADING TICKS...
                    </div>
                    <div className="mt-2 text-slate-500">
                        Processing {settings.symbol} data ({settings.daysToLoad} Days)
                    </div>
                    <div className="mt-4 w-64 h-2 bg-[#111] border border-[#333]">
                        <div className="h-full bg-green-600 animate-[progress_1.5s_ease-in-out_infinite]" style={{ width: '100%' }}></div>
                    </div>
                </div>
            )}

            {/* Chart Placeholder (Loaded State) */}
            {isLoaded && (
                <div className="relative h-full w-full flex flex-col">
                    {/* Toolbar */}
                    <div className="h-8 bg-[#1e1e1e] border-b border-[#444] flex items-center px-2 gap-4">
                        <div className="flex items-center gap-2">
                            <span className="text-green-500 font-bold">{settings.symbol}</span>
                            <span className="text-slate-500">|</span>
                            <span className="text-yellow-500">{settings.barPeriod}</span>
                            <span className="text-slate-500">|</span>
                            <span className="text-blue-400">{settings.graphType}</span>
                        </div>
                        <div className="flex-1" />
                        <div className="flex items-center gap-2 text-slate-400">
                            <span>O: 1250.4</span>
                            <span>H: 1252.1</span>
                            <span>L: 1249.8</span>
                            <span>C: 1251.2</span>
                        </div>
                    </div>

                    {/* Chart Area */}
                    <div className="flex-1 relative bg-black">
                        {/* Placeholder Grid/Chart Content */}
                        <div className="absolute inset-0 flex items-center justify-center text-slate-600 select-none">
                            <div className="text-center">
                                <div className="text-6xl mb-4 opacity-20">📊</div>
                                <p>CHART READY</p>
                                <p className="text-[10px] mt-2 opacity-50">Waiting for realtime data feed...</p>
                            </div>
                        </div>

                        {/* Fake Price Axis */}
                        <div className="absolute right-0 top-0 bottom-0 w-16 border-l border-[#333] bg-[#0a0a0a] flex flex-col justify-between py-2 text-right px-1 text-slate-500">
                            <span>1255.0</span>
                            <span>1254.0</span>
                            <span>1253.0</span>
                            <span>1252.0</span>
                            <span>1251.0</span>
                            <span>1250.0</span>
                            <span>1249.0</span>
                            <span>1248.0</span>
                        </div>

                        {/* Fake Time Axis */}
                        <div className="absolute left-0 right-16 bottom-0 h-6 border-t border-[#333] bg-[#0a0a0a] flex justify-between px-8 py-1 text-center text-slate-500">
                            <span>09:00</span>
                            <span>09:30</span>
                            <span>10:00</span>
                            <span>10:30</span>
                            <span>11:00</span>
                            <span>13:00</span>
                            <span>13:30</span>
                            <span>14:00</span>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
