"use client"

import { useState } from 'react'
import Link from 'next/link'
import { useRouter, useParams } from 'next/navigation'
import { Navbar } from '@/components/navbar'
import { User, Mail, Lock, Eye, EyeOff, ArrowRight, Check, AlertCircle } from 'lucide-react'
import { FcGoogle } from 'react-icons/fc'

export default function RegisterPage() {
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [success, setSuccess] = useState(false)

    // Form state
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
    })

    const router = useRouter()
    const params = useParams()
    const locale = params?.locale as string || 'vi'

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.id]: e.target.value })
        setError(null) // Clear error on input change
    }

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsLoading(true)
        setError(null)

        if (formData.password !== formData.confirmPassword) {
            setError('Mật khẩu xác nhận không khớp')
            setIsLoading(false)
            return
        }

        try {
            const response = await fetch('http://localhost:3001/auth/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    name: formData.name,
                    email: formData.email,
                    password: formData.password,
                }),
            })

            const data = await response.json()

            if (!response.ok) {
                throw new Error(data.message || 'Đăng ký thất bại')
            }

            setSuccess(true)
        } catch (err: any) {
            console.error('Registration error:', err)
            setError(err.message || 'Đã có lỗi xảy ra')
        } finally {
            setIsLoading(false)
        }
    }

    if (success) {
        return (
            <div className="min-h-screen w-full grid lg:grid-cols-2">
                <div className="fixed top-0 left-0 right-0 z-50">
                    <Navbar locale={locale} />
                </div>
                <div className="relative flex flex-col justify-center bg-white px-4 py-24 sm:px-6 lg:px-20 xl:px-24 dark:bg-[#0B0F19]">
                    <div className="mx-auto w-full max-w-sm lg:w-96 text-center">
                        <div className="mb-6 flex justify-center">
                            <div className="rounded-full bg-green-100 p-3 dark:bg-green-900/30">
                                <Check className="h-12 w-12 text-green-600 dark:text-green-400" />
                            </div>
                        </div>
                        <h2 className="mb-2 text-2xl font-bold text-slate-900 dark:text-white">
                            Đăng ký thành công!
                        </h2>
                        <p className="mb-8 text-slate-600 dark:text-slate-400">
                            Vui lòng kiểm tra email <strong className="text-slate-900 dark:text-white">{formData.email}</strong> để kích hoạt tài khoản.
                        </p>
                        <Link
                            href="/login"
                            className="inline-flex w-full items-center justify-center rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
                        >
                            Quay về Đăng nhập
                        </Link>
                    </div>
                </div>
                <div className="relative hidden lg:block bg-[#020617] overflow-hidden">
                    {/* Abstract Bars Background */}
                    <div className="absolute inset-0 flex items-end justify-between px-4 opacity-40">
                        {Array.from({ length: 20 }).map((_, i) => (
                            <div
                                key={i}
                                className="w-full mx-[2px] rounded-t-sm bg-gradient-to-t from-blue-900/40 to-indigo-500/10"
                                style={{
                                    height: `${Math.random() * 60 + 20}%`,
                                    opacity: Math.random() * 0.5 + 0.2,
                                }}
                            />
                        ))}
                    </div>
                    {/* Noise Overlay */}
                    <div
                        className="absolute inset-0 opacity-[0.03] pointer-events-none"
                        style={{
                            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                        }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-[#020617]/80 via-transparent to-[#020617]/90" />
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen w-full grid lg:grid-cols-2">
            {/* Navbar - Fixed & Transparent */}
            <div className="fixed top-0 left-0 right-0 z-50">
                <Navbar locale={locale} />
            </div>

            {/* LEFT COLUMN: Form Area */}
            <div className="relative flex flex-col justify-center bg-white px-4 py-24 sm:px-6 lg:px-20 xl:px-24 dark:bg-[#0B0F19]">

                <div className="mx-auto w-full max-w-sm lg:w-96">
                    {/* Header */}
                    <div className="mb-10">
                        {/* Logo Text */}
                        <div className="mb-6">
                            <span className="font-mono text-3xl font-bold tracking-tighter text-slate-900 dark:text-white">
                                VQuant
                            </span>
                        </div>

                        <h2 className="font-manrope text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                            Đăng ký tài khoản
                        </h2>
                        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                            Bắt đầu hành trình đầu tư chuyên nghiệp của bạn.
                        </p>
                    </div>

                    {/* Error Message */}
                    {error && (
                        <div className="mb-6 flex items-center gap-2 rounded-lg bg-red-50 p-3 text-sm text-red-600 dark:bg-red-900/20 dark:text-red-400">
                            <AlertCircle className="h-5 w-5 flex-shrink-0" />
                            <span>{error}</span>
                        </div>
                    )}

                    {/* Form */}
                    <form className="space-y-5" onSubmit={handleRegister}>

                        {/* Full Name Input */}
                        <div className="space-y-1.5">
                            <label htmlFor="name" className="block text-sm font-semibold text-slate-900 dark:text-slate-200">
                                Tên hiển thị
                            </label>
                            <div className="relative">
                                <div className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                                    <User className="h-5 w-5" />
                                </div>
                                <input
                                    id="name"
                                    type="text"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Nguyễn Văn A"
                                    required
                                    className="block w-full rounded-lg border border-slate-200 bg-white py-3 pl-10 pr-4 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:placeholder-slate-500 dark:focus:border-blue-500"
                                />
                            </div>
                        </div>

                        {/* Email Input */}
                        <div className="space-y-1.5">
                            <label htmlFor="email" className="block text-sm font-semibold text-slate-900 dark:text-slate-200">
                                Email
                            </label>
                            <div className="relative">
                                <div className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                                    <Mail className="h-5 w-5" />
                                </div>
                                <input
                                    id="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="name@example.com"
                                    required
                                    className="block w-full rounded-lg border border-slate-200 bg-white py-3 pl-10 pr-4 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:placeholder-slate-500 dark:focus:border-blue-500"
                                />
                            </div>
                        </div>

                        {/* Password Input */}
                        <div className="space-y-1.5">
                            <label htmlFor="password" className="block text-sm font-semibold text-slate-900 dark:text-slate-200">
                                Mật khẩu
                            </label>
                            <div className="relative">
                                <div className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                                    <Lock className="h-5 w-5" />
                                </div>
                                <input
                                    id="password"
                                    type={showPassword ? "text" : "password"}
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="••••••••"
                                    required
                                    className="block w-full rounded-lg border border-slate-200 bg-white py-3 pl-10 pr-12 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:placeholder-slate-500 dark:focus:border-blue-500"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors dark:hover:bg-slate-800 dark:hover:text-slate-300"
                                >
                                    {showPassword ? (
                                        <EyeOff className="h-4 w-4" />
                                    ) : (
                                        <Eye className="h-4 w-4" />
                                    )}
                                </button>
                            </div>
                        </div>

                        {/* Confirm Password Input */}
                        <div className="space-y-1.5">
                            <label htmlFor="confirm-password" className="block text-sm font-semibold text-slate-900 dark:text-slate-200">
                                Xác nhận mật khẩu
                            </label>
                            <div className="relative">
                                <div className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                                    <Lock className="h-5 w-5" />
                                </div>
                                <input
                                    id="confirmPassword"
                                    type={showConfirmPassword ? "text" : "password"}
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    placeholder="••••••••"
                                    required
                                    className="block w-full rounded-lg border border-slate-200 bg-white py-3 pl-10 pr-12 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:placeholder-slate-500 dark:focus:border-blue-500"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors dark:hover:bg-slate-800 dark:hover:text-slate-300"
                                >
                                    {showConfirmPassword ? (
                                        <EyeOff className="h-4 w-4" />
                                    ) : (
                                        <Eye className="h-4 w-4" />
                                    )}
                                </button>
                            </div>
                        </div>

                        {/* Terms Checkbox */}
                        <div className="flex items-start gap-3">
                            <div className="relative flex items-center">
                                <input
                                    id="terms"
                                    type="checkbox"
                                    required
                                    className="peer h-5 w-5 cursor-pointer appearance-none rounded-md border border-slate-200 bg-white transition-all checked:border-blue-500 checked:bg-blue-500 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:checked:border-blue-500 dark:checked:bg-blue-500 dark:hover:border-slate-600"
                                />
                                <Check className="pointer-events-none absolute left-1/2 top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 text-white opacity-0 transition-opacity peer-checked:opacity-100" />
                            </div>
                            <label htmlFor="terms" className="cursor-pointer text-sm text-slate-600 select-none dark:text-slate-400">
                                Tôi đồng ý với{' '}
                                <Link href="/terms" className="font-medium text-blue-600 hover:text-blue-500 hover:underline dark:text-blue-400">
                                    Điều khoản sử dụng
                                </Link>
                                {' '}&{' '}
                                <Link href="/privacy" className="font-medium text-blue-600 hover:text-blue-500 hover:underline dark:text-blue-400">
                                    Chính sách bảo mật
                                </Link>
                            </label>
                        </div>

                        {/* Register Button */}
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="group relative flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-500/25 transition-all hover:scale-[1.01] hover:shadow-blue-500/40 active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {isLoading ? (
                                <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                            ) : (
                                <>
                                    <span>Đăng ký</span>
                                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                                </>
                            )}
                        </button>
                    </form>

                    {/* Divider */}
                    <div className="relative my-8">
                        <div className="absolute inset-0 flex items-center" aria-hidden="true">
                            <div className="w-full border-t border-slate-200 dark:border-slate-800" />
                        </div>
                        <div className="relative flex justify-center">
                            <span className="bg-white px-2 text-xs uppercase text-slate-500 dark:bg-[#0B0F19]">
                                Hoặc
                            </span>
                        </div>
                    </div>

                    {/* Google Login */}
                    <div className="mb-8">
                        <button
                            type="button"
                            className="flex w-full items-center justify-center gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-900 shadow-sm transition-all hover:bg-slate-50 hover:text-black dark:border-slate-700 dark:bg-white dark:hover:bg-slate-100"
                        >
                            <FcGoogle className="h-5 w-5" />
                            <span>Tiếp tục với Google</span>
                        </button>
                    </div>

                    {/* Footer */}
                    <div className="text-center text-sm text-slate-600 dark:text-slate-400">
                        Đã có tài khoản?{' '}
                        <Link
                            href="/login"
                            className="font-bold text-blue-600 hover:text-blue-500 hover:underline dark:text-blue-400"
                        >
                            Đăng nhập
                        </Link>
                    </div>
                </div>
            </div>

            {/* RIGHT COLUMN: Abstract Liquidity Heatmap */}
            <div className="relative hidden lg:block bg-[#020617] overflow-hidden">
                {/* Abstract Bars Background */}
                <div className="absolute inset-0 flex items-end justify-between px-4 opacity-40">
                    {Array.from({ length: 20 }).map((_, i) => (
                        <div
                            key={i}
                            className="w-full mx-[2px] rounded-t-sm bg-gradient-to-t from-blue-900/40 to-indigo-500/10"
                            style={{
                                height: `${Math.random() * 60 + 20}%`,
                                opacity: Math.random() * 0.5 + 0.2,
                            }}
                        />
                    ))}
                </div>

                {/* Noise Overlay */}
                <div
                    className="absolute inset-0 opacity-[0.03] pointer-events-none"
                    style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                    }}
                />

                {/* Gradient Overlay for Depth */}
                <div className="absolute inset-0 bg-gradient-to-b from-[#020617]/80 via-transparent to-[#020617]/90" />

                {/* Content */}
                <div className="absolute bottom-12 right-12 text-right max-w-lg">
                    <div className="inline-block mb-4 rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-400 backdrop-blur-md">
                        Elite Community
                    </div>
                    <h3 className="font-manrope text-3xl font-bold text-white leading-tight">
                        "Join the elite community of<br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">data-driven investors</span>."
                    </h3>
                </div>
            </div>
        </div>
    )
}
