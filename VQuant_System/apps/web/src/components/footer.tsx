import Link from 'next/link'
import { FaFacebook, FaLinkedin, FaYoutube, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa'

export function Footer() {
    return (
        <footer className="relative z-10 border-t border-slate-800 bg-[#020617] dark:bg-[#020617]">
            <div className="container mx-auto px-4 py-12">
                {/* Main Footer Grid - 4 Columns */}
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
                    {/* Column 1: Brand */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-2">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600">
                                <span className="font-mono text-sm font-bold text-white">V</span>
                            </div>
                            <h3 className="font-mono text-xl font-bold text-white">VQuant</h3>
                        </div>
                        <p className="font-manrope text-sm leading-relaxed text-slate-400">
                            Nền tảng dữ liệu tài chính và phân tích AI hàng đầu cho nhà đầu tư chuyên nghiệp tại Việt Nam.
                        </p>
                        <p className="font-manrope text-xs text-slate-500">
                            © 2025 VQuant. All rights reserved.
                        </p>
                    </div>

                    {/* Column 2: About VQuant */}
                    <div className="space-y-4">
                        <h4 className="font-manrope text-sm font-bold uppercase tracking-wider text-white">
                            Về VQuant
                        </h4>
                        <ul className="space-y-3">
                            <li>
                                <Link
                                    href="/about"
                                    className="font-manrope text-sm text-slate-400 transition-colors hover:text-white"
                                >
                                    Về chúng tôi
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/team"
                                    className="font-manrope text-sm text-slate-400 transition-colors hover:text-white"
                                >
                                    Đội ngũ
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/careers"
                                    className="font-manrope text-sm text-slate-400 transition-colors hover:text-white"
                                >
                                    Tuyển dụng
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/partners"
                                    className="font-manrope text-sm text-slate-400 transition-colors hover:text-white"
                                >
                                    Đối tác
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Column 3: Support & Resources */}
                    <div className="space-y-4">
                        <h4 className="font-manrope text-sm font-bold uppercase tracking-wider text-white">
                            Hỗ trợ & Tài nguyên
                        </h4>
                        <ul className="space-y-3">
                            <li>
                                <Link
                                    href="/docs/api"
                                    className="font-manrope text-sm text-slate-400 transition-colors hover:text-white"
                                >
                                    Tài liệu API
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/privacy"
                                    className="font-manrope text-sm text-slate-400 transition-colors hover:text-white"
                                >
                                    Chính sách bảo mật
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/terms"
                                    className="font-manrope text-sm text-slate-400 transition-colors hover:text-white"
                                >
                                    Điều khoản sử dụng
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/support"
                                    className="font-manrope text-sm text-slate-400 transition-colors hover:text-white"
                                >
                                    Trung tâm hỗ trợ
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Column 4: Contact */}
                    <div className="space-y-4">
                        <h4 className="font-manrope text-sm font-bold uppercase tracking-wider text-white">
                            Liên hệ
                        </h4>
                        <ul className="space-y-3">
                            <li className="flex items-start gap-3">
                                <FaMapMarkerAlt className="mt-1 h-4 w-4 flex-shrink-0 text-slate-500" />
                                <span className="font-manrope text-sm text-slate-400">
                                    Tòa nhà Tech, Quận Cầu Giấy, Hà Nội
                                </span>
                            </li>
                            <li className="flex items-center gap-3">
                                <FaEnvelope className="h-4 w-4 flex-shrink-0 text-slate-500" />
                                <a
                                    href="mailto:contact@vquant.vn"
                                    className="font-manrope text-sm text-slate-400 transition-colors hover:text-white"
                                >
                                    contact@vquant.vn
                                </a>
                            </li>
                            <li className="flex items-center gap-3">
                                <FaPhone className="h-4 w-4 flex-shrink-0 text-slate-500" />
                                <a
                                    href="tel:1900xxxx"
                                    className="font-manrope text-sm text-slate-400 transition-colors hover:text-white"
                                >
                                    1900 xxxx
                                </a>
                            </li>
                        </ul>

                        {/* Social Icons */}
                        <div className="pt-2">
                            <div className="flex items-center gap-3">
                                <a
                                    href="https://facebook.com/vquant"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-800/50 text-slate-400 transition-all hover:border-blue-500 hover:bg-blue-500/10 hover:text-blue-400"
                                    aria-label="Facebook"
                                >
                                    <FaFacebook className="h-4 w-4" />
                                </a>
                                <a
                                    href="https://linkedin.com/company/vquant"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-800/50 text-slate-400 transition-all hover:border-blue-500 hover:bg-blue-500/10 hover:text-blue-400"
                                    aria-label="LinkedIn"
                                >
                                    <FaLinkedin className="h-4 w-4" />
                                </a>
                                <a
                                    href="https://youtube.com/@vquant"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-800/50 text-slate-400 transition-all hover:border-red-500 hover:bg-red-500/10 hover:text-red-400"
                                    aria-label="YouTube"
                                >
                                    <FaYoutube className="h-4 w-4" />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-12 border-t border-slate-800 pt-8">
                    <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
                        <p className="font-manrope text-xs text-slate-500">
                            Made with ❤️ in Vietnam | Powered by AI & Real-time Data
                        </p>
                        <div className="flex items-center gap-6">
                            <Link
                                href="/sitemap"
                                className="font-manrope text-xs text-slate-500 transition-colors hover:text-slate-400"
                            >
                                Sitemap
                            </Link>
                            <Link
                                href="/accessibility"
                                className="font-manrope text-xs text-slate-500 transition-colors hover:text-slate-400"
                            >
                                Accessibility
                            </Link>
                            <Link
                                href="/cookies"
                                className="font-manrope text-xs text-slate-500 transition-colors hover:text-slate-400"
                            >
                                Cookies
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}
