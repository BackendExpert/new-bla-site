import React from 'react'
import {
    FiArrowUpRight,
    FiCode,
    FiShoppingCart,
    FiDatabase,
    FiZap,
    FiActivity,
    FiPackage,
    FiTrendingUp,
    FiServer,
    FiTerminal,
    FiCheckCircle,
    FiGlobe,
    FiCreditCard,
    FiBox
} from 'react-icons/fi'

const Hero = () => {
    const bars = [35, 55, 42, 75, 48, 90, 65, 82, 52, 100, 70, 88]

    return (
        <section className="relative isolate overflow-hidden bg-[#FFFEFC] px-6 py-16 sm:px-10 lg:px-16 lg:py-20">
            <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-[#F1EDFF] blur-3xl"></div>
            <div className="pointer-events-none absolute -bottom-40 -left-40 h-[450px] w-[450px] rounded-full bg-[#E0F7FA] blur-3xl"></div>

            <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1fr_1fr]">

                <div>
                    <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-[#E8E0FF] bg-white/80 px-4 py-2.5 shadow-sm">
                        <span className="h-2 w-2 rounded-full bg-[#7955D9]"></span>
                        <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7955D9]">
                            BlackAlphaLabs · Software Development
                        </span>
                    </div>

                    <h1 className="max-w-3xl text-5xl font-bold leading-[1.08] tracking-[-0.055em] text-[#292044] sm:text-6xl lg:text-[68px]">
                        Engineering
                        <span className="block">Software for</span>
                        <span className="block text-[#7955D9]">Real-World</span>
                        <span className="block">Challenges.</span>
                    </h1>

                    <p className="mt-7 max-w-xl text-base leading-8 text-[#756C86] sm:text-lg">
                        Developing independent software products, offline-first POS solutions, enterprise-level SaaS platforms, and intelligent digital systems through practical software engineering and original architecture.
                    </p>

                    <div className="mt-9 flex flex-wrap items-center gap-4">
                        <a
                            href="/projects"
                            className="group inline-flex items-center gap-4 rounded-xl bg-[#7955D9] px-7 py-4 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(121,85,217,0.22)] transition duration-300 hover:-translate-y-1 hover:bg-[#6844C7]"
                        >
                            Explore Software
                            <FiArrowUpRight className="text-lg transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                        </a>

                        <a
                            href="/about"
                            className="inline-flex items-center gap-3 rounded-xl border border-[#E5DDF8] bg-white/80 px-7 py-4 text-sm font-semibold text-[#292044] transition duration-300 hover:border-[#7955D9] hover:text-[#7955D9]"
                        >
                            About My Work
                            <FiArrowUpRight className="text-lg" />
                        </a>
                    </div>

                    <div className="mt-11 flex flex-wrap items-center gap-x-7 gap-y-4 border-t border-[#EEEAF5] pt-7">
                        <div className="flex items-center gap-2.5">
                            <FiShoppingCart className="text-lg text-[#7955D9]" />
                            <span className="text-xs font-semibold text-[#514765]">POS Systems</span>
                        </div>
                        <div className="flex items-center gap-2.5">
                            <FiDatabase className="text-lg text-[#36A9B5]" />
                            <span className="text-xs font-semibold text-[#514765]">Enterprise SaaS</span>
                        </div>
                        <div className="flex items-center gap-2.5">
                            <FiCode className="text-lg text-[#7955D9]" />
                            <span className="text-xs font-semibold text-[#514765]">Developer APIs</span>
                        </div>
                    </div>
                </div>

                <div className="relative mx-auto w-full max-w-lg">

                    <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-[#E8DEFF] via-[#F7F3FF] to-[#DDF7F8] blur-2xl"></div>

                    <div className="relative space-y-4">

                        <div className="overflow-hidden rounded-2xl border border-white bg-white/95 p-5 shadow-[0_20px_60px_rgba(65,45,110,0.12)]">

                            <div className="flex items-center justify-between border-b border-[#F0ECF7] pb-4">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F1EDFF] text-[#7955D9]">
                                        <FiShoppingCart size={18} />
                                    </div>
                                    <div>
                                        <h3 className="text-sm font-bold text-[#292044]">POS</h3>
                                        <p className="text-[10px] text-[#9489A5]">Point of Sale Dashboard</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-1.5 rounded-full bg-[#EAF9F2] px-3 py-1.5">
                                    <span className="h-1.5 w-1.5 rounded-full bg-[#36B77B]"></span>
                                    <span className="text-[10px] font-semibold text-[#269866]">Offline Ready</span>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3 py-5">
                                <div className="rounded-xl bg-[#F8F5FF] p-3.5">
                                    <div className="flex items-center justify-between">
                                        <FiTrendingUp className="text-[#7955D9]" size={17} />
                                        <span className="text-[9px] text-[#9489A5]">SALES</span>
                                    </div>
                                    <h4 className="mt-3 text-xl font-bold text-[#292044]">Rs. 48,250</h4>
                                    <p className="mt-1 text-[10px] text-[#9489A5]">Today's revenue</p>
                                </div>

                                <div className="rounded-xl bg-[#F0FAFA] p-3.5">
                                    <div className="flex items-center justify-between">
                                        <FiCreditCard className="text-[#36A9B5]" size={17} />
                                        <span className="text-[9px] text-[#9489A5]">ORDERS</span>
                                    </div>
                                    <h4 className="mt-3 text-xl font-bold text-[#292044]">126</h4>
                                    <p className="mt-1 text-[10px] text-[#9489A5]">Transactions</p>
                                </div>
                            </div>

                            <div className="rounded-xl border border-[#F0ECF7] p-4">
                                <div className="mb-5 flex items-center justify-between">
                                    <div>
                                        <h4 className="text-xs font-bold text-[#292044]">Sales Overview</h4>
                                        <p className="mt-1 text-[10px] text-[#9489A5]">Weekly performance</p>
                                    </div>
                                    <FiActivity className="text-[#7955D9]" size={18} />
                                </div>

                                <div className="flex h-20 items-end justify-between gap-2">
                                    {bars.map((height, index) => (
                                        <div
                                            key={index}
                                            className="flex-1 rounded-t-md bg-[#E9E1FC] transition-all hover:bg-[#7955D9]"
                                            style={{ height: `${height}%` }}
                                        ></div>
                                    ))}
                                </div>

                                <div className="mt-3 flex justify-between text-[9px] text-[#9489A5]">
                                    <span>MON</span>
                                    <span>TUE</span>
                                    <span>WED</span>
                                    <span>THU</span>
                                    <span>FRI</span>
                                    <span>SAT</span>
                                    <span>SUN</span>
                                </div>
                            </div>

                            <div className="mt-3 flex items-center justify-between rounded-xl bg-[#FAF8FF] px-4 py-3">
                                <div className="flex items-center gap-2">
                                    <FiPackage className="text-[#7955D9]" size={16} />
                                    <span className="text-[11px] font-semibold text-[#514765]">Inventory Management</span>
                                </div>
                                <span className="text-[10px] font-bold text-[#7955D9]">248 Products</span>
                            </div>

                        </div>

                        <div className="overflow-hidden rounded-2xl border border-white bg-[#292044] p-5 shadow-[0_20px_60px_rgba(65,45,110,0.15)]">

                            <div className="flex items-center justify-between border-b border-white/10 pb-4">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-[#B9A5F2]">
                                        <FiServer size={18} />
                                    </div>
                                    <div>
                                        <h3 className="text-sm font-bold text-white">Travel Information API</h3>
                                        <p className="text-[10px] text-white/40">BlackAlphaLabs Developer Platform</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-1.5 rounded-full bg-[#36B77B]/10 px-3 py-1.5">
                                    <FiCheckCircle className="text-[#64D6A1]" size={11} />
                                    <span className="text-[10px] font-semibold text-[#64D6A1]">API</span>
                                </div>
                            </div>

                            <div className="mt-5 flex items-center gap-2">
                                <span className="rounded-md bg-[#36B77B]/15 px-2.5 py-1.5 text-[10px] font-bold text-[#64D6A1]">GET</span>
                                <div className="min-w-0 flex-1 rounded-lg bg-white/10 px-3 py-2.5">
                                    <p className="truncate font-mono text-[10px] text-white/80">/api/v1/flights/search</p>
                                </div>
                                <FiArrowUpRight className="text-white/40" size={17} />
                            </div>

                            <div className="mt-3 flex items-center gap-2">
                                <span className="rounded-md bg-[#7955D9]/30 px-2.5 py-1.5 text-[10px] font-bold text-[#C8B6FF]">GET</span>
                                <div className="min-w-0 flex-1 rounded-lg bg-white/10 px-3 py-2.5">
                                    <p className="truncate font-mono text-[10px] text-white/80">/api/v1/flights/popular</p>
                                </div>
                            </div>

                            <div className="mt-5 rounded-xl border border-white/10 bg-[#1F1935] p-4">
                                <div className="mb-3 flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <FiTerminal className="text-[#B9A5F2]" size={15} />
                                        <span className="text-[10px] font-semibold text-white/70">JSON RESPONSE</span>
                                    </div>
                                    <span className="text-[9px] text-[#64D6A1]">200 OK</span>
                                </div>

                                <div className="space-y-1 font-mono text-[10px] leading-5">
                                    <p className="text-white/50">{'{'}</p>
                                    <p className="pl-4 text-[#B9A5F2]">"status": <span className="text-[#64D6A1]">"success"</span>,</p>
                                    <p className="pl-4 text-[#B9A5F2]">"provider": <span className="text-[#64D6A1]">"BlackAlphaLabs"</span>,</p>
                                    <p className="pl-4 text-[#B9A5F2]">"data": <span className="text-[#64D6A1]">[ ... ]</span></p>
                                    <p className="text-white/50">{'}'}</p>
                                </div>
                            </div>

                            <div className="mt-4 flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <FiGlobe className="text-[#B9A5F2]" size={14} />
                                    <span className="text-[10px] text-white/50">REST API Architecture</span>
                                </div>
                                <span className="text-[10px] font-semibold text-[#B9A5F2]">NestJS</span>
                            </div>

                        </div>

                    </div>

                    <div className="absolute -right-4 top-16 hidden items-center gap-3 rounded-2xl border border-white bg-white px-4 py-3 shadow-xl sm:flex">
                        <FiDatabase className="text-xl text-[#7955D9]" />
                        <div>
                            <p className="text-[10px] text-[#9489A5]">Architecture</p>
                            <p className="text-xs font-bold text-[#292044]">Built for scalability</p>
                        </div>
                    </div>

                    <div className="absolute -bottom-5 -left-4 hidden items-center gap-3 rounded-2xl border border-white bg-white px-4 py-3 shadow-xl sm:flex">
                        <FiZap className="text-xl text-[#36A9B5]" />
                        <div>
                            <p className="text-[10px] text-[#9489A5]">Development</p>
                            <p className="text-xs font-bold text-[#292044]">Purpose-driven engineering</p>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
}

export default Hero