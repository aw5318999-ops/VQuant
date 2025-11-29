"use client"

import { useEffect, useRef } from 'react'
import { Navbar } from '@/components/navbar'
import { useParams } from 'next/navigation'

export default function ToolsChartPage() {
    const containerRef = useRef<HTMLDivElement>(null)
    const params = useParams()
    const locale = params?.locale as string || 'vi'

    useEffect(() => {
        const script = document.createElement('script')
        script.src = 'https://s3.tradingview.com/tv.js'
        script.async = true
        script.onload = () => {
            if (window.TradingView && containerRef.current) {
                new window.TradingView.widget({
                    autosize: true,
                    symbol: 'HOSE:VCB',
                    interval: 'D',
                    timezone: 'Asia/Ho_Chi_Minh',
                    theme: 'dark',
                    style: '1',
                    locale: 'vi',
                    toolbar_bg: '#f1f3f6',
                    enable_publishing: false,
                    allow_symbol_change: true,
                    container_id: containerRef.current.id,
                    hide_side_toolbar: false,
                })
            }
        }
        document.head.appendChild(script)

        return () => {
            if (script.parentNode) {
                script.parentNode.removeChild(script)
            }
        }
    }, [])

    return (
        <div className="flex h-screen flex-col bg-[#0b0f19]">
            <Navbar locale={locale} />
            <div className="flex-1 pt-20 relative">
                <div id="tradingview_widget" ref={containerRef} className="h-full w-full" />
            </div>
        </div>
    )
}

declare global {
    interface Window {
        TradingView: any
    }
}
