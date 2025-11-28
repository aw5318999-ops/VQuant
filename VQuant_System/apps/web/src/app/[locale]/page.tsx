import { getTranslations } from 'next-intl/server'
import { Navbar } from '@/components/navbar'
import { FuturisticBackground } from '@/components/futuristic-background'
import { Dashboard3D } from '@/components/dashboard-3d'
import { DashboardBackground } from '@/components/dashboard-background'
import { FaBolt, FaChartBar, FaCompass } from 'react-icons/fa'

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const t = await getTranslations('Hero')

  const titleEnd = t('titleEnd')
  const highlightedSegments = titleEnd.includes('&')
    ? titleEnd.split('&').map((segment) => segment.trim())
    : [titleEnd]

  const highlightedNodes = highlightedSegments.flatMap((segment, index) => {
    const nodes = [
      (
        <span
          key={`segment-${segment}-${index}`}
          className="bg-gradient-to-r from-blue-600 via-indigo-600 to-indigo-500 bg-clip-text text-transparent dark:from-white dark:via-blue-200 dark:to-blue-500"
        >
          {segment}
        </span>
      ),
    ]

    if (index < highlightedSegments.length - 1) {
      nodes.push(
        <span key={`and-${index}`} className="mx-4 text-slate-400 dark:text-slate-500">
          &amp;
        </span>
      )
    }

    return nodes
  })

  return (
    <div className="w-full min-h-screen overflow-x-hidden relative flex flex-col bg-white text-slate-900 dark:bg-[#020617] dark:text-white">
      <FuturisticBackground />
      <Navbar locale={locale} />

      {/* Market Ticker with Glass Effect */}
      <div className="relative z-10 h-10 w-full border-b border-slate-300 bg-slate-50/80 backdrop-blur-xl dark:border-slate-800/50 dark:bg-[#0B0F19]/40">
        <div className="relative h-full overflow-hidden">
          <div className="flex animate-marquee items-center whitespace-nowrap">
            <div className="flex items-center gap-6 px-4">
              <span className="font-mono text-xs font-semibold text-slate-600 dark:text-slate-400">
                MARKET STATUS: <span className="text-green-600 dark:text-green-400">OPEN</span>
              </span>
              <span className="font-mono text-xs font-semibold text-slate-600 dark:text-slate-400">
                VN-INDEX: <span className="text-green-600 dark:text-green-400">1,250.45 (+0.8%)</span>
              </span>
              <span className="font-mono text-xs font-semibold text-slate-600 dark:text-slate-400">
                VN30: <span className="text-green-600 dark:text-green-400">1,280.12 (+1.2%)</span>
              </span>
              <span className="font-mono text-xs font-semibold text-slate-600 dark:text-slate-400">
                GOLD: <span className="text-slate-900 dark:text-white">82.5M</span>
              </span>
              <span className="font-mono text-xs font-semibold text-slate-600 dark:text-slate-400">
                BTC: <span className="text-red-600 dark:text-red-400">$98,000</span>
              </span>
            </div>
            <div className="flex items-center gap-6 px-4">
              <span className="font-mono text-xs font-semibold text-slate-600 dark:text-slate-400">
                MARKET STATUS: <span className="text-green-600 dark:text-green-400">OPEN</span>
              </span>
              <span className="font-mono text-xs font-semibold text-slate-600 dark:text-slate-400">
                VN-INDEX: <span className="text-green-600 dark:text-green-400">1,250.45 (+0.8%)</span>
              </span>
              <span className="font-mono text-xs font-semibold text-slate-600 dark:text-slate-400">
                VN30: <span className="text-green-600 dark:text-green-400">1,280.12 (+1.2%)</span>
              </span>
              <span className="font-mono text-xs font-semibold text-slate-600 dark:text-slate-400">
                GOLD: <span className="text-slate-900 dark:text-white">82.5M</span>
              </span>
              <span className="font-mono text-xs font-semibold text-slate-600 dark:text-slate-400">
                BTC: <span className="text-red-600 dark:text-red-400">$98,000</span>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Section with Layered Layout */}
      <main className="relative z-10 flex flex-1 items-center justify-center pt-20">
        <div className="container mx-auto px-4 py-12">
          {/* Container cha - Xếp lớp */}
          <div className="relative mx-auto flex w-full max-w-6xl items-center justify-center overflow-visible" style={{ minHeight: '600px' }}>
            {/* LỚP 2 (Z-10): Dashboard 3D Background - Nằm dưới làm nền */}
            <div
              className="absolute left-[-10%] top-1/2 z-10 opacity-20 dark:opacity-30"
              style={{
                transform: 'translateY(-50%) perspective(1000px) rotateX(10deg) rotateY(20deg) rotateZ(-5deg) scale(0.9)',
                transformStyle: 'preserve-3d',
              }}
            >
              <DashboardBackground />
            </div>

            {/* LỚP 1 (Z-20): Nội dung Chữ - Nằm trên cùng */}
            <div className="relative z-20 w-full text-center">
              <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-slate-300 bg-slate-100/80 px-5 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-slate-600 backdrop-blur-sm dark:border-white/20 dark:bg-white/5 dark:text-slate-400">
                <span className="font-mono text-[0.7rem] text-blue-600 dark:text-cyan-400">v2.0</span>
                <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent dark:from-blue-400 dark:to-indigo-500">
                  Institutional Intelligence
                </span>
              </div>

              <h1 className="text-balance text-4xl font-semibold leading-tight text-slate-900 md:text-6xl lg:text-7xl dark:text-white">
                <span className="text-slate-900 dark:text-white">{t('titleStart')}</span>{' '}
                {highlightedNodes}
              </h1>

              <p className="mx-auto mt-6 max-w-3xl text-lg text-slate-600 dark:text-slate-200">
                {t('description')}
              </p>

              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <button className="rounded-lg bg-gradient-to-r from-blue-500 to-indigo-600 px-8 py-4 text-sm font-bold text-white shadow-lg shadow-blue-500/25 transition-all hover:scale-105 hover:shadow-blue-500/40">
                  {t('btnPrimary')}
                </button>
                <button className="rounded-lg border border-slate-300 bg-slate-50 px-8 py-4 text-sm font-semibold text-slate-700 backdrop-blur-sm transition-all hover:border-slate-400 hover:bg-slate-100 dark:border-white/20 dark:bg-white/10 dark:text-white dark:hover:border-white/40 dark:hover:bg-white/20">
                  {t('btnSecondary')}
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Feature Grid Section with Glass Cards */}
      <section className="relative z-10 container mx-auto px-4 py-20">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {/* Box 1: Order Flow Analysis */}
          <div className="group rounded-2xl border border-slate-200 bg-slate-50/80 p-8 backdrop-blur-xl transition-all hover:border-cyan-400 hover:bg-slate-100 dark:border-white/10 dark:bg-slate-900/40 dark:hover:bg-slate-900/60">
            <div className="mb-4 flex items-center gap-3">
              <div className="rounded-lg bg-cyan-100 p-2 backdrop-blur-sm dark:bg-cyan-500/20">
                <FaBolt className="h-5 w-5 text-cyan-600 dark:text-cyan-400" />
              </div>
              <h3 className="font-sans text-lg font-bold text-slate-900 dark:text-white">
                Order Flow Analysis
              </h3>
            </div>
            <p className="font-sans text-sm text-slate-600 dark:text-slate-400">
              Phát hiện lệnh mua/bán chủ động khối lượng lớn theo thời gian thực.
            </p>
          </div>

          {/* Box 2: V-Score System */}
          <div className="group rounded-2xl border border-slate-200 bg-slate-50/80 p-8 backdrop-blur-xl transition-all hover:border-purple-400 hover:bg-slate-100 dark:border-white/10 dark:bg-slate-900/40 dark:hover:bg-slate-900/60">
            <div className="mb-4 flex items-center gap-3">
              <div className="rounded-lg bg-purple-100 p-2 backdrop-blur-sm dark:bg-purple-500/20">
                <FaChartBar className="h-5 w-5 text-purple-600 dark:text-purple-400" />
              </div>
              <h3 className="font-sans text-lg font-bold text-slate-900 dark:text-white">
                V-Score System
              </h3>
            </div>
            <p className="font-sans text-sm text-slate-600 dark:text-slate-400">
              Hệ thống Ranking cổ phiếu tự động dựa trên 5 tiêu chí định giá.
            </p>
          </div>

          {/* Box 3: Market Regime */}
          <div className="group rounded-2xl border border-slate-200 bg-slate-50/80 p-8 backdrop-blur-xl transition-all hover:border-blue-400 hover:bg-slate-100 dark:border-white/10 dark:bg-slate-900/40 dark:hover:bg-slate-900/60">
            <div className="mb-4 flex items-center gap-3">
              <div className="rounded-lg bg-blue-100 p-2 backdrop-blur-sm dark:bg-blue-500/20">
                <FaCompass className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="font-sans text-lg font-bold text-slate-900 dark:text-white">
                Market Regime
              </h3>
            </div>
            <p className="font-sans text-sm text-slate-600 dark:text-slate-400">
              Xác định trạng thái Bull/Bear/Sideways để quản trị rủi ro.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 1: ORDER FLOW - Real-time Footprint */}
      <section className="relative z-10 container mx-auto px-4 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Left */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-cyan-400">
              <FaBolt className="h-3 w-3" />
              <span>Real-time Data</span>
            </div>
            <h2 className="text-3xl font-manrope font-bold text-slate-900 dark:text-white lg:text-5xl">
              Order Flow Analysis
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
              Theo dõi <span className="text-cyan-400 font-semibold">dòng lệnh thời gian thực</span> với Footprint Chart.
              Phát hiện <span className="text-emerald-400 font-semibold">thanh khoản ẩn</span> và
              <span className="text-purple-400 font-semibold"> lệnh Cá mập</span> đang tích lũy hoặc phân phối.
            </p>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <div className="mt-1 h-2 w-2 rounded-full bg-cyan-400"></div>
                <span className="text-slate-600 dark:text-slate-400">Phân tích khối lượng mua/bán từng mức giá</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1 h-2 w-2 rounded-full bg-emerald-400"></div>
                <span className="text-slate-600 dark:text-slate-400">Nhận diện vùng hấp thụ và phân phối</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1 h-2 w-2 rounded-full bg-purple-400"></div>
                <span className="text-slate-600 dark:text-slate-400">Cảnh báo lệnh lớn bất thường</span>
              </li>
            </ul>
          </div>

          {/* Visual Right - Footprint Chart */}
          <div className="relative h-[500px] rounded-2xl border border-slate-200 bg-slate-50/80 p-6 backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/40">
            {/* Live Badge */}
            <div className="absolute top-4 right-4 z-20 flex items-center gap-2 rounded-full bg-red-500 px-3 py-1 text-xs font-bold text-white animate-live-pulse">
              <div className="h-2 w-2 rounded-full bg-white"></div>
              LIVE DATA
            </div>

            {/* Footprint Chart Container */}
            <div className="relative h-full flex gap-2 items-end justify-center">
              {/* Candle 1 */}
              <div className="relative h-[70%] w-16 bg-gradient-to-b from-emerald-500/20 to-emerald-500/40 border border-emerald-500/50 rounded flex flex-col justify-around p-1">
                <div className="text-[10px] font-mono text-emerald-400 text-center animate-volume-pulse" style={{ animationDelay: '0s' }}>850</div>
                <div className="text-[10px] font-mono text-red-400 text-center animate-volume-pulse" style={{ animationDelay: '0.3s' }}>420</div>
                <div className="text-[10px] font-mono text-emerald-400 text-center animate-volume-pulse" style={{ animationDelay: '0.6s' }}>920</div>
                <div className="text-[10px] font-mono text-emerald-400 text-center animate-volume-pulse" style={{ animationDelay: '0.9s' }}>1.2K</div>
              </div>

              {/* Candle 2 */}
              <div className="relative h-[85%] w-16 bg-gradient-to-b from-emerald-500/20 to-emerald-500/40 border border-emerald-500/50 rounded flex flex-col justify-around p-1">
                <div className="text-[10px] font-mono text-emerald-400 text-center animate-volume-pulse" style={{ animationDelay: '0.2s' }}>1.5K</div>
                <div className="text-[10px] font-mono text-red-400 text-center animate-volume-pulse" style={{ animationDelay: '0.5s' }}>680</div>
                <div className="text-[10px] font-mono text-emerald-400 text-center animate-volume-pulse" style={{ animationDelay: '0.8s' }}>1.8K</div>
                <div className="text-[10px] font-mono text-emerald-400 text-center animate-volume-pulse" style={{ animationDelay: '1.1s' }}>2.1K</div>
              </div>

              {/* Candle 3 */}
              <div className="relative h-[60%] w-16 bg-gradient-to-b from-red-500/20 to-red-500/40 border border-red-500/50 rounded flex flex-col justify-around p-1">
                <div className="text-[10px] font-mono text-red-400 text-center animate-volume-pulse" style={{ animationDelay: '0.1s' }}>1.1K</div>
                <div className="text-[10px] font-mono text-emerald-400 text-center animate-volume-pulse" style={{ animationDelay: '0.4s' }}>520</div>
                <div className="text-[10px] font-mono text-red-400 text-center animate-volume-pulse" style={{ animationDelay: '0.7s' }}>890</div>
                <div className="text-[10px] font-mono text-red-400 text-center animate-volume-pulse" style={{ animationDelay: '1s' }}>1.3K</div>
              </div>

              {/* Candle 4 */}
              <div className="relative h-[75%] w-16 bg-gradient-to-b from-emerald-500/20 to-emerald-500/40 border border-emerald-500/50 rounded flex flex-col justify-around p-1">
                <div className="text-[10px] font-mono text-emerald-400 text-center animate-volume-pulse" style={{ animationDelay: '0.3s' }}>980</div>
                <div className="text-[10px] font-mono text-emerald-400 text-center animate-volume-pulse" style={{ animationDelay: '0.6s' }}>1.4K</div>
                <div className="text-[10px] font-mono text-red-400 text-center animate-volume-pulse" style={{ animationDelay: '0.9s' }}>720</div>
                <div className="text-[10px] font-mono text-emerald-400 text-center animate-volume-pulse" style={{ animationDelay: '1.2s' }}>1.6K</div>
              </div>

              {/* Candle 5 */}
              <div className="relative h-[90%] w-16 bg-gradient-to-b from-emerald-500/20 to-emerald-500/40 border border-emerald-500/50 rounded flex flex-col justify-around p-1">
                <div className="text-[10px] font-mono text-emerald-400 text-center animate-volume-pulse" style={{ animationDelay: '0.2s' }}>2.3K</div>
                <div className="text-[10px] font-mono text-red-400 text-center animate-volume-pulse" style={{ animationDelay: '0.5s' }}>890</div>
                <div className="text-[10px] font-mono text-emerald-400 text-center animate-volume-pulse" style={{ animationDelay: '0.8s' }}>2.8K</div>
                <div className="text-[10px] font-mono text-emerald-400 text-center animate-volume-pulse" style={{ animationDelay: '1.1s' }}>3.1K</div>
              </div>

              {/* Price Line */}
              <div className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-price-line shadow-lg shadow-cyan-400/50">
                <div className="absolute -right-2 -top-1.5 h-3 w-3 rounded-full bg-cyan-400 shadow-lg shadow-cyan-400/50"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: V-SCORE SYSTEM - Mindmap & AI */}
      <section className="relative z-10 container mx-auto px-4 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Visual Left - Mindmap */}
          <div className="relative h-[500px] rounded-2xl border border-slate-200 bg-slate-50/80 p-6 backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/40">
            {/* Central Node */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
              <div className="relative h-24 w-24 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-purple-500/50 animate-node-pulse">
                <div className="text-white font-bold text-sm">VPB</div>
              </div>
            </div>

            {/* Satellite Nodes */}
            {/* Node 1: Định giá - Top */}
            <div className="absolute top-8 left-1/2 -translate-x-1/2">
              <div className="h-16 w-16 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/30 animate-node-pulse" style={{ animationDelay: '0.5s' }}>
                <div className="text-white font-semibold text-[10px] text-center">Định giá</div>
              </div>
              <svg className="absolute top-16 left-8 w-1 h-32" style={{ zIndex: -1 }}>
                <line x1="0" y1="0" x2="0" y2="128" stroke="rgb(139, 92, 246)" strokeWidth="2" strokeDasharray="5,5" opacity="0.5" />
              </svg>
            </div>

            {/* Node 2: Sức khỏe - Top Right */}
            <div className="absolute top-20 right-12">
              <div className="h-16 w-16 rounded-full bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center shadow-lg shadow-emerald-500/30 animate-node-pulse" style={{ animationDelay: '1s' }}>
                <div className="text-white font-semibold text-[10px] text-center">Sức khỏe</div>
              </div>
              <svg className="absolute top-16 right-8 w-32 h-24" style={{ zIndex: -1 }}>
                <line x1="32" y1="0" x2="0" y2="96" stroke="rgb(139, 92, 246)" strokeWidth="2" strokeDasharray="5,5" opacity="0.5" />
              </svg>
            </div>

            {/* Node 3: Dòng tiền - Bottom Right */}
            <div className="absolute bottom-20 right-12">
              <div className="h-16 w-16 rounded-full bg-gradient-to-br from-yellow-500 to-orange-600 flex items-center justify-center shadow-lg shadow-yellow-500/30 animate-node-pulse" style={{ animationDelay: '1.5s' }}>
                <div className="text-white font-semibold text-[10px] text-center">Dòng tiền</div>
              </div>
              <svg className="absolute bottom-16 right-8 w-32 h-24" style={{ zIndex: -1 }}>
                <line x1="32" y1="96" x2="0" y2="0" stroke="rgb(139, 92, 246)" strokeWidth="2" strokeDasharray="5,5" opacity="0.5" />
              </svg>
            </div>

            {/* Node 4: Tăng trưởng - Bottom Left */}
            <div className="absolute bottom-20 left-12">
              <div className="h-16 w-16 rounded-full bg-gradient-to-br from-pink-500 to-rose-600 flex items-center justify-center shadow-lg shadow-pink-500/30 animate-node-pulse" style={{ animationDelay: '2s' }}>
                <div className="text-white font-semibold text-[10px] text-center">Tăng trưởng</div>
              </div>
              <svg className="absolute bottom-16 left-8 w-32 h-24" style={{ zIndex: -1 }}>
                <line x1="0" y1="96" x2="32" y2="0" stroke="rgb(139, 92, 246)" strokeWidth="2" strokeDasharray="5,5" opacity="0.5" />
              </svg>
            </div>

            {/* Node 5: Chất lượng - Top Left */}
            <div className="absolute top-20 left-12">
              <div className="h-16 w-16 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30 animate-node-pulse" style={{ animationDelay: '2.5s' }}>
                <div className="text-white font-semibold text-[10px] text-center">Chất lượng</div>
              </div>
              <svg className="absolute top-16 left-8 w-32 h-24" style={{ zIndex: -1 }}>
                <line x1="0" y1="0" x2="32" y2="96" stroke="rgb(139, 92, 246)" strokeWidth="2" strokeDasharray="5,5" opacity="0.5" />
              </svg>
            </div>

            {/* AI Insight Glass Card */}
            <div className="absolute bottom-8 left-8 right-8 z-20 rounded-xl border border-purple-500/30 bg-slate-900/80 backdrop-blur-xl p-4 shadow-2xl shadow-purple-500/20 animate-ai-float">
              <div className="flex items-start gap-3">
                <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-xs font-bold">AI</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-semibold text-purple-400 mb-1">AI Insight</div>
                  <div className="text-sm text-slate-300 font-mono">
                    <span className="animate-typewriter inline-block">
                      AI đánh giá: Tích cực. Dòng tiền lớn đang gom hàng...
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Text Right */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-purple-400">
              <FaChartBar className="h-3 w-3" />
              <span>AI-Powered</span>
            </div>
            <h2 className="text-3xl font-manrope font-bold text-slate-900 dark:text-white lg:text-5xl">
              V-Score System
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
              Hệ thống <span className="text-purple-400 font-semibold">Ranking tự động</span> phân tích cổ phiếu theo
              <span className="text-pink-400 font-semibold"> 5 tiêu chí định giá</span>.
              AI tổng hợp và đưa ra <span className="text-indigo-400 font-semibold">insight</span> chỉ trong vài giây.
            </p>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <div className="mt-1 h-2 w-2 rounded-full bg-cyan-400"></div>
                <span className="text-slate-600 dark:text-slate-400">Định giá: PE, PB, PS, EV/EBITDA</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1 h-2 w-2 rounded-full bg-emerald-400"></div>
                <span className="text-slate-600 dark:text-slate-400">Sức khỏe tài chính: ROE, ROA, Nợ/Vốn</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1 h-2 w-2 rounded-full bg-yellow-400"></div>
                <span className="text-slate-600 dark:text-slate-400">Dòng tiền: FCF, Operating Cash Flow</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1 h-2 w-2 rounded-full bg-pink-400"></div>
                <span className="text-slate-600 dark:text-slate-400">Tăng trưởng: Revenue, EPS Growth</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1 h-2 w-2 rounded-full bg-indigo-400"></div>
                <span className="text-slate-600 dark:text-slate-400">Chất lượng: Margin, Asset Turnover</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* SECTION 3: MARKET REGIME - Global Money Flow */}
      <section className="relative z-10 container mx-auto px-4 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Left */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-blue-400">
              <FaCompass className="h-3 w-3" />
              <span>Market Intelligence</span>
            </div>
            <h2 className="text-3xl font-manrope font-bold text-slate-900 dark:text-white lg:text-5xl">
              Market Regime
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
              Xác định <span className="text-blue-400 font-semibold">trạng thái thị trường</span> (Bull/Bear/Neutral) và
              theo dõi <span className="text-emerald-400 font-semibold">dòng tiền toàn cầu</span> luân chuyển giữa
              <span className="text-yellow-400 font-semibold"> các kênh đầu tư</span>.
            </p>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <div className="mt-1 h-2 w-2 rounded-full bg-blue-400"></div>
                <span className="text-slate-600 dark:text-slate-400">Phân tích xu hướng VNINDEX, VN30</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1 h-2 w-2 rounded-full bg-emerald-400"></div>
                <span className="text-slate-600 dark:text-slate-400">Theo dõi tỷ giá USD/VND, Vàng</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1 h-2 w-2 rounded-full bg-yellow-400"></div>
                <span className="text-slate-600 dark:text-slate-400">Giám sát thị trường Crypto</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1 h-2 w-2 rounded-full bg-purple-400"></div>
                <span className="text-slate-600 dark:text-slate-400">Cảnh báo rủi ro và cơ hội</span>
              </li>
            </ul>
          </div>

          {/* Visual Right - Market Cards with Flow */}
          <div className="relative h-[500px] rounded-2xl border border-slate-200 bg-slate-50/80 p-6 backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/40">
            <div className="relative h-full">
              {/* Card 1: VNINDEX - Top Left */}
              <div className="absolute top-0 left-0 w-36 rounded-lg border border-emerald-500/30 bg-slate-900/60 p-3 backdrop-blur-sm">
                <div className="text-xs font-semibold text-slate-400 mb-2">VNINDEX</div>
                <div className="text-lg font-bold text-emerald-400">1,250.45</div>
                <div className="mt-2 h-2 rounded-full bg-slate-800 overflow-hidden">
                  <div className="h-full w-[75%] bg-gradient-to-r from-emerald-500 to-green-400 rounded-full"></div>
                </div>
                <div className="mt-1 text-[10px] text-emerald-400 font-semibold">BULL</div>
              </div>

              {/* Card 2: USD/VND - Top Right */}
              <div className="absolute top-0 right-0 w-36 rounded-lg border border-yellow-500/30 bg-slate-900/60 p-3 backdrop-blur-sm">
                <div className="text-xs font-semibold text-slate-400 mb-2">USD/VND</div>
                <div className="text-lg font-bold text-yellow-400">25,450</div>
                <div className="mt-2 h-2 rounded-full bg-slate-800 overflow-hidden">
                  <div className="h-full w-[50%] bg-gradient-to-r from-yellow-500 to-amber-400 rounded-full"></div>
                </div>
                <div className="mt-1 text-[10px] text-yellow-400 font-semibold">NEUTRAL</div>
              </div>

              {/* Card 3: GOLD - Bottom Left */}
              <div className="absolute bottom-0 left-0 w-36 rounded-lg border border-amber-500/30 bg-slate-900/60 p-3 backdrop-blur-sm">
                <div className="text-xs font-semibold text-slate-400 mb-2">GOLD</div>
                <div className="text-lg font-bold text-amber-400">82.5M</div>
                <div className="mt-2 h-2 rounded-full bg-slate-800 overflow-hidden">
                  <div className="h-full w-[85%] bg-gradient-to-r from-amber-500 to-yellow-400 rounded-full"></div>
                </div>
                <div className="mt-1 text-[10px] text-amber-400 font-semibold">BULL</div>
              </div>

              {/* Card 4: CRYPTO - Bottom Right */}
              <div className="absolute bottom-0 right-0 w-36 rounded-lg border border-red-500/30 bg-slate-900/60 p-3 backdrop-blur-sm">
                <div className="text-xs font-semibold text-slate-400 mb-2">CRYPTO</div>
                <div className="text-lg font-bold text-red-400">$98,000</div>
                <div className="mt-2 h-2 rounded-full bg-slate-800 overflow-hidden">
                  <div className="h-full w-[30%] bg-gradient-to-r from-red-500 to-rose-400 rounded-full"></div>
                </div>
                <div className="mt-1 text-[10px] text-red-400 font-semibold">BEAR</div>
              </div>

              {/* Money Flow Lines */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: -1 }}>
                {/* VNINDEX to USD/VND */}
                <line
                  x1="144" y1="60" x2="200" y2="60"
                  stroke="rgb(34, 197, 94)"
                  strokeWidth="2"
                  strokeDasharray="5,5"
                  className="animate-flow"
                  opacity="0.6"
                />
                {/* USD/VND to CRYPTO */}
                <line
                  x1="290" y1="100" x2="290" y2="380"
                  stroke="rgb(234, 179, 8)"
                  strokeWidth="2"
                  strokeDasharray="5,5"
                  className="animate-flow"
                  style={{ animationDelay: '0.5s' }}
                  opacity="0.6"
                />
                {/* CRYPTO to GOLD */}
                <line
                  x1="200" y1="440" x2="144" y2="440"
                  stroke="rgb(239, 68, 68)"
                  strokeWidth="2"
                  strokeDasharray="5,5"
                  className="animate-flow"
                  style={{ animationDelay: '1s' }}
                  opacity="0.6"
                />
                {/* GOLD to VNINDEX */}
                <line
                  x1="72" y1="380" x2="72" y2="100"
                  stroke="rgb(251, 191, 36)"
                  strokeWidth="2"
                  strokeDasharray="5,5"
                  className="animate-flow"
                  style={{ animationDelay: '1.5s' }}
                  opacity="0.6"
                />
              </svg>

              {/* Center Label */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">Money Flow</div>
                <div className="text-2xl font-bold text-transparent bg-gradient-to-r from-emerald-400 via-blue-400 to-purple-400 bg-clip-text">
                  ↻
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: DEVELOPER API - For Developers & Enterprise */}
      <section className="relative z-10 bg-slate-50 dark:bg-slate-900/30 py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Content */}
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-indigo-400">
                <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
                <span>Developer API</span>
              </div>

              <h2 className="text-3xl font-manrope font-bold text-slate-900 dark:text-white lg:text-5xl">
                VQuant for Developers & Enterprise
              </h2>

              <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                Tích hợp <span className="text-indigo-400 font-semibold">Real-time Market Data</span> và
                <span className="text-purple-400 font-semibold"> AI Analysis Engine</span> vào hệ thống của bạn.
                RESTful API với <span className="text-cyan-400 font-semibold">độ trễ thấp</span>,
                tài liệu đầy đủ và hỗ trợ đa ngôn ngữ.
              </p>

              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <div className="mt-1 h-2 w-2 rounded-full bg-indigo-400"></div>
                  <span className="text-slate-600 dark:text-slate-400">
                    <strong className="text-slate-900 dark:text-white">Real-time WebSocket:</strong> Dữ liệu tick-by-tick, Order Flow, Market Depth
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="mt-1 h-2 w-2 rounded-full bg-purple-400"></div>
                  <span className="text-slate-600 dark:text-slate-400">
                    <strong className="text-slate-900 dark:text-white">AI Endpoints:</strong> V-Score, Sentiment Analysis, Market Regime Detection
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="mt-1 h-2 w-2 rounded-full bg-cyan-400"></div>
                  <span className="text-slate-600 dark:text-slate-400">
                    <strong className="text-slate-900 dark:text-white">Enterprise Support:</strong> SLA 99.9%, Dedicated Infrastructure, Custom Integration
                  </span>
                </li>
              </ul>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button className="rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 px-8 py-4 text-sm font-bold text-white shadow-lg shadow-indigo-500/25 transition-all hover:scale-105 hover:shadow-indigo-500/40">
                  Xem tài liệu API
                </button>
                <button className="rounded-lg border border-slate-300 bg-white px-8 py-4 text-sm font-semibold text-slate-700 transition-all hover:border-slate-400 hover:bg-slate-50 dark:border-white/20 dark:bg-slate-800/50 dark:text-white dark:hover:border-white/40 dark:hover:bg-slate-800">
                  Liên hệ Enterprise
                </button>
              </div>
            </div>

            {/* Right Column - Terminal Code Block */}
            <div className="relative">
              {/* Terminal Window */}
              <div className="rounded-lg border border-slate-700 bg-[#0B0F19] shadow-2xl overflow-hidden">
                {/* Terminal Header - MacOS Style */}
                <div className="flex items-center gap-2 px-4 py-3 bg-slate-800/50 border-b border-slate-700">
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full bg-red-500"></div>
                    <div className="h-3 w-3 rounded-full bg-yellow-500"></div>
                    <div className="h-3 w-3 rounded-full bg-green-500"></div>
                  </div>
                  <div className="flex-1 text-center">
                    <span className="text-xs font-mono text-slate-400">api-request.sh</span>
                  </div>
                </div>

                {/* Terminal Content */}
                <div className="p-6 font-mono text-sm">
                  {/* Comment Line */}
                  <div className="mb-4 animate-code-line" style={{ animationDelay: '0s' }}>
                    <span className="text-slate-500">// GET /api/v1/market/sentiment</span>
                  </div>

                  {/* Opening Brace */}
                  <div className="animate-code-line" style={{ animationDelay: '0.3s' }}>
                    <span className="text-slate-300">{'{'}</span>
                  </div>

                  {/* JSON Content */}
                  <div className="pl-4 space-y-2">
                    <div className="animate-code-line" style={{ animationDelay: '0.6s' }}>
                      <span className="text-cyan-400">"symbol"</span>
                      <span className="text-slate-300">: </span>
                      <span className="text-orange-400">"VN30"</span>
                      <span className="text-slate-300">,</span>
                    </div>

                    <div className="animate-code-line" style={{ animationDelay: '0.9s' }}>
                      <span className="text-cyan-400">"score"</span>
                      <span className="text-slate-300">: </span>
                      <span className="text-purple-400">8.5</span>
                      <span className="text-slate-300">,</span>
                    </div>

                    <div className="animate-code-line" style={{ animationDelay: '1.2s' }}>
                      <span className="text-cyan-400">"regime"</span>
                      <span className="text-slate-300">: </span>
                      <span className="text-orange-400">"BULLISH_STRONG"</span>
                      <span className="text-slate-300">,</span>
                    </div>

                    <div className="animate-code-line" style={{ animationDelay: '1.5s' }}>
                      <span className="text-cyan-400">"smart_money_flow"</span>
                      <span className="text-slate-300">: </span>
                      <span className="text-orange-400">"INFLOW_HIGH"</span>
                      <span className="text-slate-300">,</span>
                    </div>

                    <div className="animate-code-line" style={{ animationDelay: '1.8s' }}>
                      <span className="text-cyan-400">"ai_analysis"</span>
                      <span className="text-slate-300">: </span>
                      <span className="text-orange-400">"Positive momentum detected..."</span>
                    </div>
                  </div>

                  {/* Closing Brace */}
                  <div className="animate-code-line" style={{ animationDelay: '2.1s' }}>
                    <span className="text-slate-300">{'}'}</span>
                  </div>

                  {/* Cursor Blink */}
                  <div className="inline-block w-2 h-4 bg-emerald-400 ml-1 animate-pulse"></div>
                </div>
              </div>

              {/* Decorative Glow Effect */}
              <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-pink-500/20 rounded-lg blur-xl -z-10"></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
