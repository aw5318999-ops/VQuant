"use client"

import Link from 'next/link'
import { useTranslations } from 'next-intl'
import { useTheme } from 'next-themes'
import { FaSun, FaMoon, FaChevronDown } from 'react-icons/fa'
import { useState, useEffect, useMemo } from 'react'

type NavbarProps = {
  locale: string
}

const LogoMark = () => (
  <span className="mr-3 flex h-10 w-10 items-center justify-center">
    <span className="relative flex h-7 w-7 items-center justify-center">
      <span className="absolute inset-0 rotate-45 rounded-lg border-2 border-slate-900 transition-colors dark:border-white" />
      <span className="relative flex h-3/4 w-2/3 flex-col justify-between">
        <span className="block h-0.5 w-full bg-slate-900 transition-colors dark:bg-white" />
        <span className="block h-0.5 w-4/5 bg-slate-900 transition-colors dark:bg-white" />
        <span className="block h-0.5 w-full bg-slate-900 transition-colors dark:bg-white" />
      </span>
    </span>
  </span>
)

export function Navbar({ locale }: NavbarProps) {
  const t = useTranslations('Navbar')
  const { setTheme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const menuItems = useMemo(
    () => [
      {
        title: 'Thị trường',
        items: [
          { label: 'Tổng quan Vĩ mô', href: '/market/overview' },
          { label: 'Dòng tiền Ngành', href: '/market/sectors' },
          { label: 'Sự kiện Kinh tế', href: '/market/events' },
          { label: 'Top Biến động', href: '/market/movers' },
        ],
      },
      {
        title: 'Dòng tiền (Order Flow)',
        items: [
          { label: 'Footprint Chart', href: '/order-flow/footprint' },
          { label: 'Market Profile (TPO)', href: '/order-flow/market-profile' },
          { label: 'Liquidity Heatmap', href: '/order-flow/heatmap' },
          { label: 'Shark Log (Lệnh Cá mập)', href: '/order-flow/shark-log' },
          { label: 'Phái sinh & Option', href: '/order-flow/derivatives' },
        ],
      },
      {
        title: 'Phân tích Doanh nghiệp',
        items: [
          { label: 'Hồ sơ 360', href: '/analysis/profile' },
          { label: 'V-Score & Định giá', href: '/analysis/v-score' },
          { label: 'VQuant AI Insight', href: '/analysis/ai-insight' },
          { label: 'Báo cáo Tài chính', href: '/analysis/financials' },
          { label: 'Mạng lưới Cổ đông', href: '/analysis/ownership' },
        ],
        highlight: true,
      },
      {
        title: 'Bộ lọc & Biểu đồ',
        items: [
          { label: 'Biểu đồ Kỹ thuật', href: '/tools/chart' },
          { label: 'Bộ lọc Cổ phiếu (Screener)', href: '/tools/screener' },
          { label: 'Cảnh báo Tín hiệu', href: '/tools/alerts' },
        ],
      },
      {
        title: 'Danh mục V-Capital',
        items: [
          { label: 'Hiệu suất Quỹ', href: '/fund/performance' },
          { label: 'Danh mục Đầu tư', href: '/fund/portfolio' },
          { label: 'Báo cáo Chiến lược', href: '/fund/reports' },
        ],
      },
    ],
    [],
  )

  const toggleTheme = () => {
    setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')
  }

  const localeOptions = ['en', 'vi', 'zh']
  const isValidLocale = localeOptions.includes(locale)
  const displayLocale = isValidLocale ? locale : 'vi'

  return (
    <nav className="fixed left-0 top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-xl dark:border-slate-800 dark:bg-[#020617]/80">
      <div className="container mx-auto flex h-20 items-center justify-between gap-8 px-6">
        <Link href={`/${displayLocale}`} className="flex items-center text-2xl font-extrabold text-slate-900 transition-colors dark:text-white">
          <LogoMark />
          <span className="font-sans">VQuant</span>
        </Link>

        {/* Main Menu */}
        <div className="hidden flex-1 items-center justify-center gap-6 md:flex">
          {menuItems.map((menu, index) => (
            <div key={index} className="group relative flex h-20 items-center">
              <button className="flex items-center gap-1.5 text-[15px] font-semibold text-slate-600 transition-colors hover:text-black dark:text-slate-300 dark:hover:text-white">
                {menu.title}
                <FaChevronDown
                  className={`h-3 w-3 transition-transform duration-200 group-hover:rotate-180 ${menu.highlight ? 'text-amber-500' : 'text-slate-400'
                    }`}
                />
              </button>

              {/* Dropdown Menu */}
              <div className="invisible absolute left-0 top-full min-w-[240px] translate-y-2 rounded-xl border border-slate-200 bg-white/90 p-2 opacity-0 shadow-xl backdrop-blur-md transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 dark:border-slate-800 dark:bg-[#0B0F19]/95">
                <div className="flex flex-col gap-1">
                  {menu.items.map((item, idx) => (
                    <Link
                      key={idx}
                      href={item.href}
                      className="block rounded-lg px-4 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-blue-600 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-blue-500"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={toggleTheme}
            className="h-9 w-9 rounded-md border border-slate-200 text-slate-600 transition-colors hover:border-slate-400 hover:text-black dark:border-slate-700 dark:text-slate-300 dark:hover:border-slate-500 dark:hover:text-white"
            aria-label="Toggle theme"
          >
            {mounted && resolvedTheme === 'dark' ? <FaSun className="mx-auto h-4 w-4" /> : <FaMoon className="mx-auto h-4 w-4" />}
          </button>

          <div className="group relative hidden md:block">
            <button className="text-sm font-medium text-slate-600 transition-colors hover:text-black dark:text-slate-300 dark:hover:text-white">
              {displayLocale}
            </button>
            <div className="invisible absolute right-0 mt-2 w-32 rounded-md border border-slate-200 bg-white p-2 opacity-0 shadow-xl transition-all duration-200 group-hover:visible group-hover:opacity-100 dark:border-slate-700 dark:bg-[#040a18]">
              {localeOptions.map((code) => (
                <Link
                  key={code}
                  href={`/${code}`}
                  className={`block rounded px-3 py-2 text-sm text-slate-600 transition-colors hover:text-black dark:text-slate-300 dark:hover:text-white ${displayLocale === code ? 'font-semibold text-black dark:text-white' : ''
                    }`}
                >
                  {code}
                </Link>
              ))}
            </div>
          </div>

          <Link href="/login" className="hidden h-9 items-center rounded-md bg-slate-900 px-4 text-sm font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-white dark:text-slate-900 md:inline-flex">
            {t('login')}
          </Link>
        </div>
      </div>
    </nav>
  )
}
