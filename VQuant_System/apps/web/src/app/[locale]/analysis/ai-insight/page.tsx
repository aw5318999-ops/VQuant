"use client"

import { Send, Bot, User, ThumbsUp, ThumbsDown, Gauge } from 'lucide-react'

export default function AnalysisAIInsightPage() {
    const messages = [
        { role: 'user', content: 'Đánh giá triển vọng của VCB trong năm 2024?' },
        {
            role: 'ai',
            content: 'Dựa trên dữ liệu mới nhất, VCB (Vietcombank) có triển vọng TÍCH CỰC trong năm 2024 với các điểm nhấn sau:\n\n1. Tăng trưởng tín dụng: Dự kiến đạt 12-14%, tập trung vào bán lẻ và FDI.\n2. Chất lượng tài sản: Tỷ lệ nợ xấu (NPL) thấp nhất hệ thống (<1%), bao phủ nợ xấu kỷ lục (>300%).\n3. Lợi nhuận: Dự phóng LNTT đạt hơn 45.000 tỷ đồng, tiếp tục dẫn đầu ngành.\n\nTuy nhiên, cần lưu ý rủi ro từ thị trường trái phiếu doanh nghiệp và bất động sản, dù VCB có tỷ trọng phơi nhiễm thấp.'
        },
    ]

    return (
        <div className="grid gap-6 lg:grid-cols-3 h-[calc(100vh-140px)]">
            {/* 1. Chat Interface (Left - 2 Cols) */}
            <div className="lg:col-span-2 flex flex-col rounded-xl border border-slate-800 bg-[#080a10] overflow-hidden">
                <div className="flex items-center justify-between border-b border-slate-800 p-4 bg-[#0b0f19]">
                    <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-purple-600/20 text-purple-400">
                            <Bot className="h-5 w-5" />
                        </div>
                        <div>
                            <h3 className="font-bold text-white">VQuant AI Analyst</h3>
                            <p className="text-xs text-slate-400">Powered by GPT-4 & Real-time Data</p>
                        </div>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-6">
                    {messages.map((msg, i) => (
                        <div key={i} className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                            <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${msg.role === 'ai' ? 'bg-purple-600/20 text-purple-400' : 'bg-slate-700 text-slate-300'}`}>
                                {msg.role === 'ai' ? <Bot className="h-5 w-5" /> : <User className="h-5 w-5" />}
                            </div>
                            <div className={`max-w-[80%] rounded-2xl p-4 ${msg.role === 'ai' ? 'bg-slate-800/50 text-slate-200' : 'bg-purple-600 text-white'}`}>
                                <p className="whitespace-pre-line text-sm leading-relaxed">{msg.content}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="border-t border-slate-800 p-4 bg-[#0b0f19]">
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Hỏi VQuant AI về cổ phiếu này..."
                            className="w-full rounded-xl border border-slate-700 bg-[#080a10] py-3 pl-4 pr-12 text-sm text-white placeholder-slate-500 focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
                        />
                        <button className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg bg-purple-600 p-2 text-white hover:bg-purple-700 transition-colors">
                            <Send className="h-4 w-4" />
                        </button>
                    </div>
                </div>
            </div>

            {/* 2. Analysis Widgets (Right - 1 Col) */}
            <div className="space-y-6">
                {/* Recommendation */}
                <div className="rounded-xl border border-slate-800 bg-[#080a10] p-6 text-center">
                    <h3 className="mb-2 text-sm font-medium text-slate-400">AI Recommendation</h3>
                    <div className="text-3xl font-bold text-emerald-500">STRONG BUY</div>
                    <p className="mt-2 text-xs text-slate-500">Confidence Score: 92%</p>
                    <div className="mt-4 flex justify-center gap-4">
                        <button className="flex items-center gap-2 rounded-lg bg-slate-800 px-4 py-2 text-sm font-medium text-slate-300 hover:bg-slate-700 hover:text-white transition-colors">
                            <ThumbsUp className="h-4 w-4" /> Agree
                        </button>
                        <button className="flex items-center gap-2 rounded-lg bg-slate-800 px-4 py-2 text-sm font-medium text-slate-300 hover:bg-slate-700 hover:text-white transition-colors">
                            <ThumbsDown className="h-4 w-4" /> Disagree
                        </button>
                    </div>
                </div>

                {/* Sentiment Analysis */}
                <div className="rounded-xl border border-slate-800 bg-[#080a10] p-6">
                    <h3 className="mb-4 flex items-center gap-2 text-lg font-bold text-white">
                        <Gauge className="h-5 w-5 text-purple-500" />
                        Market Sentiment
                    </h3>

                    <div className="relative h-32 w-full overflow-hidden">
                        {/* Gauge Simulation */}
                        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-48 h-24 bg-slate-800 rounded-t-full overflow-hidden">
                            <div className="absolute bottom-0 left-0 w-full h-full bg-gradient-to-r from-rose-500 via-yellow-500 to-emerald-500 opacity-50" />
                            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-32 h-16 bg-[#080a10] rounded-t-full" />
                        </div>
                        {/* Needle */}
                        <div
                            className="absolute bottom-0 left-1/2 h-20 w-1 bg-white origin-bottom rounded-full shadow-lg transition-transform duration-1000 ease-out"
                            style={{ transform: 'translateX(-50%) rotate(45deg)' }} // Rotated to point towards Positive
                        />
                        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-4 bg-white rounded-full" />
                    </div>

                    <div className="mt-2 flex justify-between text-xs font-bold">
                        <span className="text-rose-500">Bearish</span>
                        <span className="text-yellow-500">Neutral</span>
                        <span className="text-emerald-500">Bullish</span>
                    </div>
                    <p className="mt-4 text-center text-sm text-slate-300">
                        News sentiment is <span className="font-bold text-emerald-500">Very Positive</span> based on last 24h articles.
                    </p>
                </div>

                {/* AI Summary */}
                <div className="rounded-xl border border-slate-800 bg-[#080a10] p-6">
                    <h3 className="mb-4 text-lg font-bold text-white">Quick Summary</h3>
                    <ul className="space-y-3">
                        <li className="flex gap-2 text-sm text-slate-300">
                            <span className="text-emerald-500 font-bold">✓</span>
                            Leading market share in foreign trade.
                        </li>
                        <li className="flex gap-2 text-sm text-slate-300">
                            <span className="text-emerald-500 font-bold">✓</span>
                            Lowest cost of funds (CASA) in industry.
                        </li>
                        <li className="flex gap-2 text-sm text-slate-300">
                            <span className="text-rose-500 font-bold">!</span>
                            Valuation is relatively high (P/B &gt; 3.0).
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    )
}
