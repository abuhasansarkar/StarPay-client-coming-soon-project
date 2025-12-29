"use client";

import {useState} from "react";

export default function Home() {
    const [email, setEmail] = useState("");
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const validateEmail = (email: string): boolean => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setMessage("");

        const trimmedEmail = email.trim();

        if (!trimmedEmail) {
            setError("Please enter your email address");
            return;
        }

        if (!validateEmail(trimmedEmail)) {
            setError("Please enter a valid email address");
            return;
        }

        setIsLoading(true);

        try {
            const response = await fetch("/api/subscribe", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({email: trimmedEmail}),
            });

            const data = await response.json();

            if (data.success) {
                setIsSubmitted(true);
                setMessage(data.message);
                setEmail("");
            } else {
                setError(
                    data.message || "Something went wrong. Please try again."
                );
            }
        } catch {
            setError(
                "Network error. Please check your connection and try again."
            );
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="relative min-h-screen overflow-hidden bg-black">
            {/* Animated gradient orbs */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob" />
                <div className="absolute top-0 -right-4 w-72 h-72 bg-[#482fea] rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000" />
                <div className="absolute -bottom-8 left-20 w-72 h-72 bg-indigo-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000" />
                <div className="absolute bottom-40 right-20 w-72 h-72 bg-[#482fea] rounded-full mix-blend-multiply filter blur-xl opacity-15 animate-blob animation-delay-6000" />
            </div>

            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#030014]/50 to-[#030014]" />

            {/* Grid pattern */}
            <div
                className="absolute inset-0 opacity-[0.03]"
                style={{
                    backgroundImage: `linear-gradient(rgba(72, 47, 234, 0.3) 1px, transparent 1px),
                                      linear-gradient(90deg, rgba(72, 47, 234, 0.3) 1px, transparent 1px)`,
                    backgroundSize: "50px 50px",
                }}
            />

            {/* Radial gradient spotlight */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-[#482fea]/10 via-transparent to-transparent" />

            <main className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 py-16">
                {/* Logo Container */}
                {/* Trust Badge - Countries */}
                <div className="mb-4 flex items-center gap-3 text-sm text-white">
                    <span className="flex items-center gap-1.5">
                        <span className="text-lg">🇩🇰</span>
                        <span className="text-lg">🇸🇪</span>
                        <span className="text-lg">🇳🇴</span>
                        <span className="text-lg">🇫🇮</span>
                    </span>
                    <span className="text-gray-500">|</span>
                    <span>Trusted across Scandinavia</span>
                </div>

                {/* Coming Soon badge */}
                <div className="inline-flex items-center gap-2 rounded-full bg-[#482fea]/10 backdrop-blur-sm border border-[#482fea]/20 px-5 py-2.5 text-sm font-semibold text-[#9d8cff]">
                    <span className="relative flex h-2.5 w-2.5">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#482fea] opacity-75"></span>
                        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-gradient-to-r from-[#482fea] to-[#6b54ff]"></span>
                    </span>
                    Launching Soon in Denmark, Sweden, Norway & Finland
                </div>

                {/* Brand name */}
                <h1 className="mt-4 mb-5 text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
                    <span className="bg-gradient-to-r from-white via-gray-100 to-gray-300 bg-clip-text text-transparent">
                        Star
                    </span>
                    <span className="bg-gradient-to-r from-[#482fea] via-[#6b54ff] to-purple-400 bg-clip-text text-transparent">
                        Pay
                    </span>
                </h1>

                {/* Tagline */}
                <h2 className="mb-4 max-w-3xl text-center text-2xl font-semibold text-white/90 sm:text-3xl lg:text-4xl leading-tight">
                    Accept All Payments in One Smart POS
                </h2>
                <p className="mb-6 max-w-2xl text-center text-base text-gray-400 leading-relaxed sm:text-lg">
                    All-in-one smart POS system built for the future of
                    business. From barbers to cafes, restaurants to retail —
                    StarPay helps you accept every type of payment effortlessly.
                </p>

                {/* Key Benefits */}
                <div className="mb-10 flex flex-wrap justify-center gap-4">
                    <div className="flex items-center gap-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 px-4 py-2">
                        <svg
                            className="h-4 w-4 text-emerald-400"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24">
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M5 13l4 4L19 7"
                            />
                        </svg>
                        <span className="text-sm font-medium text-emerald-400">
                            0% Crypto Fees
                        </span>
                    </div>
                    <div className="flex items-center gap-2 rounded-full bg-[#482fea]/10 border border-[#482fea]/20 px-4 py-2">
                        <svg
                            className="h-4 w-4 text-[#9d8cff]"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24">
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                            />
                        </svg>
                        <span className="text-sm font-medium text-[#9d8cff]">
                            Best Rates in Scandinavia
                        </span>
                    </div>
                    <div className="flex items-center gap-2 rounded-full bg-amber-500/10 border border-amber-500/20 px-4 py-2">
                        <svg
                            className="h-4 w-4 text-amber-400"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24">
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                            />
                        </svg>
                        <span className="text-sm font-medium text-amber-400">
                            All Payment Types
                        </span>
                    </div>
                </div>

                {/* Email subscription form */}
                <div className="w-full max-w-lg">
                    {!isSubmitted ? (
                        <div className="relative">
                            {/* Form glow effect */}
                            <div className="absolute -inset-1 bg-gradient-to-r from-[#482fea] via-purple-500 to-[#482fea] rounded-2xl blur-lg opacity-30" />

                            <form
                                onSubmit={handleSubmit}
                                className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-2">
                                <div className="flex flex-col sm:flex-row gap-2">
                                    <div className="relative flex-1">
                                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                            <svg
                                                className="h-5 w-5 text-gray-400"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24">
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={1.5}
                                                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                                                />
                                            </svg>
                                        </div>
                                        <input
                                            type="email"
                                            value={email}
                                            onChange={(e) => {
                                                setEmail(e.target.value);
                                                if (error) setError("");
                                            }}
                                            placeholder="Enter your email address"
                                            required
                                            className="w-full rounded-xl bg-white/5 border border-white/10 pl-12 pr-4 py-4 text-white placeholder-gray-500 transition-all duration-300 focus:border-[#482fea]/50 focus:bg-white/10 focus:outline-none focus:ring-2 focus:ring-[#482fea]/30"
                                        />
                                    </div>
                                    <button
                                        type="submit"
                                        disabled={isLoading}
                                        className="group relative inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#482fea] to-[#6b54ff] px-8 py-4 font-semibold text-white shadow-lg shadow-[#482fea]/30 transition-all duration-300 hover:shadow-xl hover:shadow-[#482fea]/40 hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-[#482fea] focus:ring-offset-2 focus:ring-offset-[#030014] disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100 cursor-pointer">
                                        {isLoading ? (
                                            <>
                                                <svg
                                                    className="h-5 w-5 animate-spin"
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    fill="none"
                                                    viewBox="0 0 24 24">
                                                    <circle
                                                        className="opacity-25"
                                                        cx="12"
                                                        cy="12"
                                                        r="10"
                                                        stroke="currentColor"
                                                        strokeWidth="4"></circle>
                                                    <path
                                                        className="opacity-75"
                                                        fill="currentColor"
                                                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                                </svg>
                                                <span>Subscribing...</span>
                                            </>
                                        ) : (
                                            <>
                                                <span>Notify Me</span>
                                                <svg
                                                    className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24">
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M13 7l5 5m0 0l-5 5m5-5H6"
                                                    />
                                                </svg>
                                            </>
                                        )}
                                    </button>
                                </div>
                            </form>
                        </div>
                    ) : (
                        <div className="relative">
                            <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 to-green-500 rounded-2xl blur-lg opacity-30" />
                            <div className="relative flex items-center gap-4 rounded-2xl bg-emerald-500/10 backdrop-blur-xl border border-emerald-500/20 px-6 py-5">
                                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/20">
                                    <svg
                                        className="h-6 w-6 text-emerald-400"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24">
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                                        />
                                    </svg>
                                </div>
                                <div>
                                    <p className="font-semibold text-emerald-400">
                                        You&apos;re on the list!
                                    </p>
                                    <p className="text-sm text-emerald-300/70">
                                        {message}
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Error message */}
                    {error && (
                        <div className="mt-4 flex items-center gap-2 text-red-400 text-sm animate-shake">
                            <svg
                                className="h-4 w-4"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24">
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                />
                            </svg>
                            <span>{error}</span>
                        </div>
                    )}

                    {/* Privacy note */}
                    <p className="mt-4 text-center text-xs text-gray-500">
                        🔒 We respect your privacy. No spam, unsubscribe
                        anytime.
                    </p>
                </div>

                {/* Feature cards */}
                <div className="mt-16 grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl w-full">
                    <div className="group relative">
                        <div className="absolute -inset-0.5 bg-gradient-to-r from-[#482fea] to-purple-600 rounded-2xl blur opacity-0 group-hover:opacity-30 transition duration-500" />
                        <div className="relative flex flex-col items-center gap-3 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 p-6 transition-all duration-300 hover:bg-white/10">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/20">
                                <svg
                                    className="h-6 w-6 text-emerald-400"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24">
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={1.5}
                                        d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                    />
                                </svg>
                            </div>
                            <div className="text-center">
                                <h3 className="font-semibold text-white">
                                    0% Crypto Fees
                                </h3>
                                <p className="mt-1 text-sm text-gray-400">
                                    Accept Bitcoin, Ethereum & more with zero
                                    fees
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="group relative">
                        <div className="absolute -inset-0.5 bg-gradient-to-r from-[#482fea] to-purple-600 rounded-2xl blur opacity-0 group-hover:opacity-30 transition duration-500" />
                        <div className="relative flex flex-col items-center gap-3 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 p-6 transition-all duration-300 hover:bg-white/10">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#482fea]/20">
                                <svg
                                    className="h-6 w-6 text-[#9d8cff]"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24">
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={1.5}
                                        d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                                    />
                                </svg>
                            </div>
                            <div className="text-center">
                                <h3 className="font-semibold text-white">
                                    Best Rates
                                </h3>
                                <p className="mt-1 text-sm text-gray-400">
                                    Lowest transaction fees in Scandinavia
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="group relative">
                        <div className="absolute -inset-0.5 bg-gradient-to-r from-[#482fea] to-purple-600 rounded-2xl blur opacity-0 group-hover:opacity-30 transition duration-500" />
                        <div className="relative flex flex-col items-center gap-3 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 p-6 transition-all duration-300 hover:bg-white/10">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/20">
                                <svg
                                    className="h-6 w-6 text-amber-400"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24">
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={1.5}
                                        d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                                    />
                                </svg>
                            </div>
                            <div className="text-center">
                                <h3 className="font-semibold text-white">
                                    All Cards & Wallets
                                </h3>
                                <p className="mt-1 text-sm text-gray-400">
                                    Visa, Mastercard, Apple Pay, Google Pay
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="group relative">
                        <div className="absolute -inset-0.5 bg-gradient-to-r from-[#482fea] to-purple-600 rounded-2xl blur opacity-0 group-hover:opacity-30 transition duration-500" />
                        <div className="relative flex flex-col items-center gap-3 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 p-6 transition-all duration-300 hover:bg-white/10">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/20">
                                <svg
                                    className="h-6 w-6 text-blue-400"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24">
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={1.5}
                                        d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                                    />
                                </svg>
                            </div>
                            <div className="text-center">
                                <h3 className="font-semibold text-white">
                                    Smart POS
                                </h3>
                                <p className="mt-1 text-sm text-gray-400">
                                    Modern hardware built for any business
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Business Types */}
                <div className="mt-12 text-center">
                    <p className="text-sm text-gray-500 mb-4">Perfect for</p>
                    <div className="flex flex-wrap justify-center gap-3">
                        {[
                            "☕ Cafes",
                            "💈 Barbers",
                            "🍽️ Restaurants",
                            "🛍️ Retail",
                            "💅 Salons",
                            "🏋️ Gyms",
                            "🏨 Hotels",
                        ].map((business) => (
                            <span
                                key={business}
                                className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300">
                                {business}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Social links */}
                <div className="mt-12 flex items-center gap-4">
                    <a
                        href="#"
                        className="group flex h-10 w-10 items-center justify-center rounded-full bg-white/5 border border-white/10 transition-all duration-300 hover:bg-[#482fea]/20 hover:border-[#482fea]/30">
                        <svg
                            className="h-5 w-5 text-gray-400 group-hover:text-[#9d8cff] transition-colors"
                            fill="currentColor"
                            viewBox="0 0 24 24">
                            <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                        </svg>
                    </a>
                    <a
                        href="#"
                        className="group flex h-10 w-10 items-center justify-center rounded-full bg-white/5 border border-white/10 transition-all duration-300 hover:bg-[#482fea]/20 hover:border-[#482fea]/30">
                        <svg
                            className="h-5 w-5 text-gray-400 group-hover:text-[#9d8cff] transition-colors"
                            fill="currentColor"
                            viewBox="0 0 24 24">
                            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                        </svg>
                    </a>
                    <a
                        href="#"
                        className="group flex h-10 w-10 items-center justify-center rounded-full bg-white/5 border border-white/10 transition-all duration-300 hover:bg-[#482fea]/20 hover:border-[#482fea]/30">
                        <svg
                            className="h-5 w-5 text-gray-400 group-hover:text-[#9d8cff] transition-colors"
                            fill="currentColor"
                            viewBox="0 0 24 24">
                            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                        </svg>
                    </a>
                </div>

                {/* Footer */}
                <footer className="absolute bottom-6 left-0 right-0 text-center">
                    <p className="text-sm text-gray-500">
                        © 2025 StarPay. Trusted in Denmark, Sweden, Norway &
                        Finland.
                    </p>
                </footer>
            </main>
        </div>
    );
}
