
import React from 'react'
import {
    FaArrowRight,
    FaArrowUpRightFromSquare,
    FaCode,
    FaGithub,
    FaBrain,
    FaMicrochip
} from 'react-icons/fa6'

const Hero = () => {
    return (
        <section className="relative overflow-hidden bg-[#FFFEFC] px-6 py-24 md:px-12 lg:px-20">
            <div className="pointer-events-none absolute -right-40 -top-40 h-[550px] w-[550px] rounded-full bg-[#F1EDFF] opacity-70 blur-3xl"></div>
            <div className="pointer-events-none absolute -bottom-40 -left-40 h-[450px] w-[450px] rounded-full bg-[#E0F7FA] opacity-60 blur-3xl"></div>

            <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
                <div>
                    <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#7955D9]/20 bg-[#F1EDFF] px-4 py-2 text-sm font-semibold text-[#7955D9]">
                        <FaBrain />
                        BLACKALPHALABS AI RESEARCH
                    </div>

                    <h1 className="max-w-2xl text-5xl font-bold leading-tight tracking-tight text-gray-900 md:text-6xl lg:text-7xl">
                        Introducing
                        <br />
                        <span className="text-[#7955D9]">BAL Coder.</span>
                    </h1>

                    <p className="mt-7 max-w-xl text-lg leading-8 text-gray-600">
                        An AI-powered coding model developed by BlackAlphaLabs.
                        Explore BAL Coder 7B, built around the Qwen2.5-Coder
                        foundation, and discover our work in open AI research
                        and developer-focused intelligence.
                    </p>

                    <div className="mt-8 flex flex-wrap items-center gap-3">
                        <span className="rounded-full bg-[#7955D9] px-4 py-2 text-sm font-semibold text-white">
                            BAL Coder 7B
                        </span>
                        <span className="rounded-full border border-gray-200 px-4 py-2 text-sm font-medium text-gray-600">
                            v1.1.0
                        </span>
                        <span className="rounded-full border border-gray-200 px-4 py-2 text-sm font-medium text-gray-600">
                            Open Model
                        </span>
                    </div>

                    <div className="mt-10 flex flex-wrap gap-4">
                        <a
                            href="https://huggingface.co/BlackAlphaLabs/bal-coder-7b-v1.1.0"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-3 rounded-xl bg-[#7955D9] px-7 py-4 font-semibold text-white transition hover:bg-[#6843C5]"
                        >
                            Explore BAL Coder
                            <FaArrowUpRightFromSquare />
                        </a>

                        <a
                            href="https://huggingface.co/BlackAlphaLabs"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-3 rounded-xl border border-gray-200 px-7 py-4 font-semibold text-gray-800 transition hover:border-[#7955D9] hover:text-[#7955D9]"
                        >
                            Hugging Face
                            <FaArrowRight />
                        </a>
                    </div>

                    <div className="mt-12 flex flex-wrap gap-8 border-t border-gray-200 pt-8">
                        <div className="flex items-center gap-3">
                            <FaCode className="text-xl text-[#7955D9]" />
                            <span className="text-sm font-medium text-gray-600">
                                AI for Developers
                            </span>
                        </div>

                        <div className="flex items-center gap-3">
                            <FaMicrochip className="text-xl text-[#2497A6]" />
                            <span className="text-sm font-medium text-gray-600">
                                7 Billion Parameters
                            </span>
                        </div>
                    </div>
                </div>

                <div className="relative">
                    <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-[#F1EDFF] to-[#E0F7FA] opacity-80 blur-2xl"></div>

                    <div className="relative overflow-hidden rounded-[2rem] border border-gray-100 bg-white p-6 shadow-2xl shadow-[#7955D9]/10">
                        <div className="flex items-center justify-between border-b border-gray-100 pb-5">
                            <div className="flex items-center gap-3">
                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F1EDFF] text-xl text-[#7955D9]">
                                    <FaBrain />
                                </div>
                                <div>
                                    <h2 className="font-bold text-gray-900">
                                        BAL Coder
                                    </h2>
                                    <p className="text-xs text-gray-500">
                                        BlackAlphaLabs AI Model
                                    </p>
                                </div>
                            </div>

                            <span className="rounded-full bg-[#EAF9F0] px-3 py-1 text-xs font-semibold text-green-700">
                                Latest Release
                            </span>
                        </div>

                        <div className="py-8">
                            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7955D9]">
                                MODEL RELEASE
                            </p>

                            <h3 className="mt-3 text-3xl font-bold text-gray-900">
                                BAL Coder 7B
                            </h3>

                            <p className="mt-2 text-sm text-gray-500">
                                Version 1.1.0
                            </p>

                            <div className="mt-7 rounded-2xl bg-[#171522] p-5 font-mono text-sm leading-7 text-gray-300">
                                <div className="mb-4 flex items-center gap-2">
                                    <span className="h-2.5 w-2.5 rounded-full bg-red-400"></span>
                                    <span className="h-2.5 w-2.5 rounded-full bg-yellow-400"></span>
                                    <span className="h-2.5 w-2.5 rounded-full bg-green-400"></span>
                                    <span className="ml-2 text-xs text-gray-500">
                                        bal_coder.py
                                    </span>
                                </div>

                                <p>
                                    <span className="text-purple-400">class</span>
                                    {' '}
                                    <span className="text-cyan-300">BALCoder</span>:
                                </p>
                                <p className="pl-5">
                                    <span className="text-purple-400">def</span>
                                    {' '}
                                    <span className="text-yellow-200">generate</span>
                                    (self, prompt):
                                </p>
                                <p className="pl-10 text-green-300">
                                    # Build something remarkable.
                                </p>
                                <p className="pl-10">
                                    <span className="text-purple-400">return</span>
                                    {' '}
                                    self.model(prompt)
                                </p>
                                <div className="mt-5 border-t border-white/10 pt-4 text-xs text-gray-500">
                                    Powered by BlackAlphaLabs
                                </div>
                            </div>
                        </div>

                        <div className="space-y-3 border-t border-gray-100 pt-5">
                            <a
                                href="https://huggingface.co/BlackAlphaLabs/bal-coder-7b-v1.1.0"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-between rounded-xl bg-[#F1EDFF] p-4 transition hover:bg-[#E8E0FF]"
                            >
                                <div>
                                    <p className="font-semibold text-gray-900">
                                        v1.1.0
                                    </p>
                                    <p className="text-xs text-gray-500">
                                        Latest model release
                                    </p>
                                </div>
                                <FaArrowUpRightFromSquare className="text-[#7955D9]" />
                            </a>

                            <a
                                href="https://huggingface.co/BlackAlphaLabs/bal-coder-7b-v1.0.0"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-between rounded-xl border border-gray-100 p-4 transition hover:border-[#7955D9]"
                            >
                                <div>
                                    <p className="font-semibold text-gray-900">
                                        v1.0.0
                                    </p>
                                    <p className="text-xs text-gray-500">
                                        Previous model release
                                    </p>
                                </div>
                                <FaArrowUpRightFromSquare className="text-gray-400" />
                            </a>
                        </div>
                    </div>

                    <div className="absolute -bottom-7 -right-4 rounded-2xl border border-gray-100 bg-white px-5 py-4 shadow-xl">
                        <div className="flex items-center gap-3">
                            <FaMicrochip className="text-2xl text-[#7955D9]" />
                            <div>
                                <p className="text-sm font-bold text-gray-900">
                                    AI Research
                                </p>
                                <p className="text-xs text-gray-500">
                                    Built by BlackAlphaLabs
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="relative mx-auto mt-24 max-w-7xl border-t border-gray-200 pt-8">
                <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                    <div>
                        <p className="text-sm font-semibold text-gray-900">
                            Explore our AI research
                        </p>
                        <p className="mt-1 text-sm text-gray-500">
                            Discover models and research published by our team.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-5">
                        <a
                            href="https://huggingface.co/BlackAlphaLabs"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm font-semibold text-[#7955D9] hover:underline"
                        >
                            BlackAlphaLabs Models <FaArrowRight className="ml-1 inline" />
                        </a>

                        <a
                            href="https://huggingface.co/jehanweerasuriya"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm font-semibold text-[#7955D9] hover:underline"
                        >
                            Researcher Profile <FaArrowRight className="ml-1 inline" />
                        </a>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Hero
