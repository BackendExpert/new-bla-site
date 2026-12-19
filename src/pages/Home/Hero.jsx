import React from 'react'
import { FiArrowUpRight, FiCode, FiCpu, FiLayers, FiActivity, FiGitBranch, FiZap, FiCompass } from 'react-icons/fi'

const Hero = () => {
    return (
        <section className="relative isolate overflow-hidden bg-[#FFFEFC] px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
            <div className="pointer-events-none absolute -right-40 -top-40 h-[550px] w-[550px] rounded-full bg-[#F1EDFF] blur-3xl"></div>
            <div className="pointer-events-none absolute -bottom-48 -left-40 h-[500px] w-[500px] rounded-full bg-[#E0F7FA] blur-3xl"></div>
            <div className="pointer-events-none absolute left-1/2 top-0 h-full w-px bg-gradient-to-b from-transparent via-[#EEE8FA] to-transparent"></div>

            <div className="relative mx-auto grid max-w-7xl items-center gap-20 lg:grid-cols-[1.1fr_0.9fr]">
                <div>
                    <div className="mb-9 inline-flex items-center gap-3 rounded-full border border-[#E8E0FF] bg-white/80 px-4 py-2.5 shadow-sm">
                        <span className="relative flex h-2.5 w-2.5">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#9270EA] opacity-50"></span>
                            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#7955D9]"></span>
                        </span>
                        <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7955D9]">BlackAlphaLabs · Independent Research</span>
                    </div>

                    <h1 className="max-w-3xl text-5xl font-bold leading-[1.08] tracking-[-0.055em] text-[#292044] sm:text-6xl lg:text-[76px]">
                        We don't just
                        <span className="block">build software.</span>
                        <span className="mt-2 block text-[#7955D9]">We advance</span>
                        <span className="block">what's possible.</span>
                    </h1>

                    <p className="mt-10 max-w-xl text-base leading-8 text-[#756C86] sm:text-lg">
                        At BlackAlphaLabs, ideas are starting points. We investigate challenging problems, engineer original technologies, and transform research into practical solutions with purpose.
                    </p>

                    <div className="mt-10 flex flex-wrap items-center gap-4">
                        <a
                            href="/projects"
                            className="group inline-flex items-center gap-4 rounded-xl bg-[#7955D9] px-7 py-4 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(121,85,217,0.22)] transition duration-300 hover:-translate-y-1 hover:bg-[#6844C7] hover:shadow-[0_16px_35px_rgba(121,85,217,0.3)]"
                        >
                            Explore our work
                            <FiArrowUpRight className="text-lg transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                        </a>

                        <a
                            href="/about"
                            className="inline-flex items-center gap-3 rounded-xl border border-[#E5DDF8] bg-white/80 px-7 py-4 text-sm font-semibold text-[#292044] transition duration-300 hover:-translate-y-1 hover:border-[#7955D9] hover:text-[#7955D9]"
                        >
                            Our approach
                            <FiCompass className="text-lg" />
                        </a>
                    </div>

                    <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-5 border-t border-[#EEEAF5] pt-7">
                        <div className="flex items-center gap-3">
                            <FiCode className="text-xl text-[#7955D9]" />
                            <span className="text-sm font-semibold text-[#514765]">Software Engineering</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <FiCpu className="text-xl text-[#7955D9]" />
                            <span className="text-sm font-semibold text-[#514765]">Artificial Intelligence</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <FiLayers className="text-xl text-[#7955D9]" />
                            <span className="text-sm font-semibold text-[#514765]">Applied Research</span>
                        </div>
                    </div>
                </div>

                <div className="relative mx-auto w-full max-w-xl">
                    <div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-[#E8DEFF] via-[#F7F3FF] to-[#DDF7F8] blur-2xl"></div>

                    <div className="relative rounded-[2rem] border border-white bg-white/85 p-6 shadow-[0_25px_80px_rgba(65,45,110,0.12)] backdrop-blur-xl sm:p-8">
                        <div className="flex items-center justify-between border-b border-[#F0ECF7] pb-5">
                            <div className="flex items-center gap-2">
                                <span className="h-3 w-3 rounded-full bg-[#7955D9]"></span>
                                <span className="h-3 w-3 rounded-full bg-[#B9A5F2]"></span>
                                <span className="h-3 w-3 rounded-full bg-[#BFECEF]"></span>
                            </div>
                            <span className="text-xs font-semibold tracking-[0.18em] text-[#9489A5]">THE BAL ECOSYSTEM</span>
                        </div>

                        <div className="py-9">
                            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F1EDFF] text-2xl text-[#7955D9]">
                                <FiActivity />
                            </div>
                            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9270EA]">From discovery to deployment</p>
                            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-[#292044] sm:text-4xl">
                                One lab.
                                <span className="block text-[#7955D9]">Multiple frontiers.</span>
                            </h2>
                            <p className="mt-4 text-sm leading-7 text-[#9489A5]">
                                Connecting research, engineering, and intelligent technologies to solve problems beyond conventional boundaries.
                            </p>
                        </div>

                        <div className="space-y-3">
                            <div className="group flex items-center gap-4 rounded-2xl border border-[#EEEAF5] bg-white p-4 transition duration-300 hover:border-[#D9CCFA] hover:bg-[#FAF8FF]">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F1EDFF] text-xl text-[#7955D9]">
                                    <FiCode />
                                </div>
                                <div className="min-w-0 flex-1">
                                    <h3 className="font-semibold text-[#292044]">Software Engineering</h3>
                                    <p className="mt-1 text-xs text-[#9489A5]">Building purposeful digital systems</p>
                                </div>
                                <FiArrowUpRight className="text-lg text-[#B9A5F2] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                            </div>

                            <div className="group flex items-center gap-4 rounded-2xl border border-[#EEEAF5] bg-white p-4 transition duration-300 hover:border-[#C9EEF0] hover:bg-[#F5FCFC]">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EAF9FA] text-xl text-[#36A9B5]">
                                    <FiCpu />
                                </div>
                                <div className="min-w-0 flex-1">
                                    <h3 className="font-semibold text-[#292044]">Artificial Intelligence</h3>
                                    <p className="mt-1 text-xs text-[#9489A5]">Exploring intelligent possibilities</p>
                                </div>
                                <FiArrowUpRight className="text-lg text-[#8BCFD4] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                            </div>

                            <div className="group flex items-center gap-4 rounded-2xl border border-[#EEEAF5] bg-white p-4 transition duration-300 hover:border-[#D9CCFA] hover:bg-[#FAF8FF]">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F1EDFF] text-xl text-[#7955D9]">
                                    <FiGitBranch />
                                </div>
                                <div className="min-w-0 flex-1">
                                    <h3 className="font-semibold text-[#292044]">Research & Innovation</h3>
                                    <p className="mt-1 text-xs text-[#9489A5]">Turning questions into discoveries</p>
                                </div>
                                <FiArrowUpRight className="text-lg text-[#B9A5F2] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                            </div>
                        </div>

                        <div className="mt-6 flex items-center justify-between rounded-2xl bg-[#292044] px-5 py-4">
                            <div className="flex items-center gap-3">
                                <FiZap className="text-xl text-[#B9A5F2]" />
                                <span className="text-sm font-medium text-white">Driven by curiosity. Built with purpose.</span>
                            </div>
                            <FiArrowUpRight className="text-lg text-[#B9A5F2]" />
                        </div>
                    </div>

                    <div className="absolute -right-5 top-20 hidden items-center gap-3 rounded-2xl border border-white bg-white px-5 py-4 shadow-xl sm:flex">
                        <FiZap className="text-xl text-[#7955D9]" />
                        <div>
                            <p className="text-xs font-medium text-[#9489A5]">Our mindset</p>
                            <p className="mt-1 text-sm font-bold text-[#292044]">Think beyond limits</p>
                        </div>
                    </div>

                    <div className="absolute -bottom-6 -left-5 hidden items-center gap-3 rounded-2xl border border-white bg-white px-5 py-4 shadow-xl sm:flex">
                        <FiActivity className="text-xl text-[#36A9B5]" />
                        <div>
                            <p className="text-xs font-medium text-[#9489A5]">Our direction</p>
                            <p className="mt-1 text-sm font-bold text-[#292044]">Research into reality</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Hero