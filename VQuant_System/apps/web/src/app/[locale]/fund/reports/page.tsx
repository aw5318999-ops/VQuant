"use client"

import { FileText, Download, Calendar, ArrowRight } from 'lucide-react'

export default function ReportsPage() {
    const reports = [
        {
            id: 1,
            title: 'Chiến lược Đầu tư Quý 3/2024',
            date: '01 Oct 2024',
            type: 'Strategy',
            summary: 'Phân tích triển vọng kinh tế vĩ mô và các cơ hội đầu tư trong bối cảnh lãi suất giảm.',
            color: 'from-blue-600 to-indigo-600'
        },
        {
            id: 2,
            title: 'Báo cáo Hiệu suất Tháng 9',
            date: '05 Oct 2024',
            type: 'Performance',
            summary: 'Cập nhật kết quả hoạt động của quỹ V-Capital và các khoản đầu tư trọng yếu.',
            color: 'from-emerald-600 to-teal-600'
        },
        {
            id: 3,
            title: 'Triển vọng Ngành Ngân hàng 2025',
            date: '20 Sep 2024',
            type: 'Sector Analysis',
            summary: 'Đánh giá chất lượng tài sản và tiềm năng tăng trưởng tín dụng của nhóm ngân hàng.',
            color: 'from-amber-600 to-orange-600'
        },
        {
            id: 4,
            title: 'Cập nhật Vĩ mô: Tỷ giá & Lạm phát',
            date: '15 Sep 2024',
            type: 'Macro',
            summary: 'Tác động của chính sách tiền tệ FED đến thị trường tài chính Việt Nam.',
            color: 'from-purple-600 to-pink-600'
        },
        {
            id: 5,
            title: 'Báo cáo Bán niên 2024',
            date: '15 Jul 2024',
            type: 'Performance',
            summary: 'Tổng kết hoạt động 6 tháng đầu năm và định hướng chiến lược nửa cuối năm.',
            color: 'from-slate-600 to-slate-800'
        },
        {
            id: 6,
            title: 'Cơ hội từ Nâng hạng Thị trường',
            date: '10 Jun 2024',
            type: 'Strategy',
            summary: 'Kịch bản dòng vốn ngoại và các cổ phiếu hưởng lợi trực tiếp.',
            color: 'from-cyan-600 to-blue-600'
        },
    ]

    return (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {reports.map((report) => (
                <div key={report.id} className="group relative overflow-hidden rounded-xl border border-slate-800 bg-[#0B0F19] transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-900/10">
                    {/* Abstract Cover */}
                    <div className={`h-32 w-full bg-gradient-to-r ${report.color} opacity-80 transition-opacity group-hover:opacity-100`}>
                        <div className="flex h-full items-center justify-center">
                            <FileText className="h-12 w-12 text-white/20" />
                        </div>
                    </div>

                    <div className="p-6">
                        <div className="mb-4 flex items-center justify-between">
                            <span className="rounded-full bg-slate-800 px-3 py-1 text-xs font-medium text-slate-300">
                                {report.type}
                            </span>
                            <div className="flex items-center gap-1 text-xs text-slate-500">
                                <Calendar className="h-3 w-3" />
                                <span>{report.date}</span>
                            </div>
                        </div>

                        <h3 className="mb-2 text-lg font-bold text-white group-hover:text-amber-500 transition-colors">
                            {report.title}
                        </h3>

                        <p className="mb-6 text-sm text-slate-400 line-clamp-2">
                            {report.summary}
                        </p>

                        <div className="flex items-center gap-3">
                            <button className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-slate-800 py-2 text-sm font-medium text-white transition-colors hover:bg-slate-700">
                                <Download className="h-4 w-4" />
                                <span>Download PDF</span>
                            </button>
                            <button className="flex items-center justify-center rounded-lg border border-slate-700 p-2 text-slate-400 transition-colors hover:border-slate-500 hover:text-white">
                                <ArrowRight className="h-4 w-4" />
                            </button>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    )
}
