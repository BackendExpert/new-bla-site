import React from 'react'
import {
    FiArrowUpRight,
    FiCode,
    FiCpu,
    FiDatabase,
    FiGitBranch,
    FiLayers,
    FiTerminal,
    FiZap
} from 'react-icons/fi'

import { FaMicroscope, FaNetworkWired  } from "react-icons/fa6";

const Capabilities = () => {
    const capabilities = [
        {
            number: '01',
            title: 'Software Engineering',
            description: 'Engineering reliable digital products, scalable applications, and software systems designed to solve real-world problems.',
            technologies: ['Web Applications', 'Backend Systems', 'Enterprise Software'],
            icon: FiCode,
            color: 'text-[#7955D9]',
            background: 'bg-[#F1EDFF]',
            hover: 'group-hover:bg-[#7955D9]'
        },
        {
            number: '02',
            title: 'Artificial Intelligence',
            description: 'Exploring intelligent technologies through language models, machine learning, and AI-powered software solutions.',
            technologies: ['Language Models', 'Machine Learning', 'AI Integration'],
            icon: FiCpu,
            color: 'text-[#36A9B5]',
            background: 'bg-[#EAF9FA]',
            hover: 'group-hover:bg-[#36A9B5]'
        },
        {
            number: '03',
            title: 'API & Systems Development',
            description: 'Designing connected software ecosystems with structured APIs, efficient data management, and robust backend architecture.',
            technologies: ['REST APIs', 'System Architecture', 'Database Engineering'],
            icon: FaNetworkWired,
            color: 'text-[#7955D9]',
            background: 'bg-[#F1EDFF]',
            hover: 'group-hover:bg-[#7955D9]'
        },
        {
            number: '04',
            title: 'Research & Innovation',
            description: 'Investigating emerging technologies, developing original approaches, and translating technical research into practical outcomes.',
            technologies: ['Software Research', 'Experimental Systems', 'Technical Publications'],
            icon: FaMicroscope,
            color: 'text-[#36A9B5]',
            background: 'bg-[#EAF9FA]',
            hover: 'group-hover:bg-[#36A9B5]'
        },
        {
            number: '05',
            title: 'Database Engineering',
            description: 'Developing data-driven solutions with thoughtful database design, efficient storage strategies, and reliable data access.',
            technologies: ['Document Databases', 'Relational Databases', 'Data Architecture'],
            icon: FiDatabase,
            color: 'text-[#7955D9]',
            background: 'bg-[#F1EDFF]',
            hover: 'group-hover:bg-[#7955D9]'
        },
        {
            number: '06',
            title: 'Open Source Development',
            description: 'Contributing reusable developer tools, software packages, and accessible technologies to the wider engineering community.',
            technologies: ['Developer Tools', 'Open Source Packages', 'Engineering Utilities'],
            icon: FiGitBranch,
            color: 'text-[#36A9B5]',
            background: 'bg-[#EAF9FA]',
            hover: 'group-hover:bg-[#36A9B5]'
        }
    ]

    return (
        <section className="relative overflow-hidden bg-[#FFFEFC] px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
            <div className="pointer-events-none absolute -left-40 top-40 h-96 w-96 rounded-full bg-[#F1EDFF] blur-3xl"></div>
            <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#E0F7FA] blur-3xl"></div>

            <div className="relative mx-auto max-w-7xl">
                <div className="mb-16 grid gap-8 lg:grid-cols-[1fr_0.7fr] lg:items-end">
                    <div>
                        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#E8E0FF] bg-white px-4 py-2">
                            <FiLayers className="text-[#7955D9]" />
                            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#7955D9]">What We Engineer</span>
                        </div>

                        <h2 className="max-w-2xl text-4xl font-bold leading-[1.12] tracking-[-0.045em] text-[#292044] sm:text-5xl lg:text-6xl">
                            Beyond ideas.
                            <span className="block text-[#7955D9]">Into engineering.</span>
                        </h2>
                    </div>

                    <div className="lg:pb-2">
                        <p className="max-w-xl text-base leading-8 text-[#756C86] sm:text-lg">
                            We bring research, engineering, and emerging technologies together to create meaningful solutions across the digital landscape.
                        </p>
                        <div className="mt-6 flex items-center gap-3 text-sm font-semibold text-[#7955D9]">
                            <FiZap className="text-lg" />
                            <span>Driven by curiosity. Defined by engineering.</span>
                        </div>
                    </div>
                </div>

                <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                    {capabilities.map((capability) => {
                        const Icon = capability.icon

                        return (
                            <div
                                key={capability.number}
                                className="group relative overflow-hidden rounded-[1.75rem] border border-[#EEEAF5] bg-white p-7 transition-all duration-500 hover:-translate-y-2 hover:border-[#D9CCFA] hover:shadow-[0_25px_60px_rgba(65,45,110,0.09)] sm:p-8"
                            >
                                <div className="flex items-center justify-between">
                                    <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${capability.background} ${capability.color} transition-all duration-300 ${capability.hover} group-hover:text-white`}>
                                        <Icon className="text-2xl" />
                                    </div>
                                    <span className="text-sm font-bold tracking-widest text-[#C5BDD2]">
                                        / {capability.number}
                                    </span>
                                </div>

                                <h3 className="mt-9 text-xl font-bold tracking-tight text-[#292044] transition-colors duration-300 group-hover:text-[#7955D9] sm:text-2xl">
                                    {capability.title}
                                </h3>

                                <p className="mt-4 min-h-[84px] text-sm leading-7 text-[#9489A5]">
                                    {capability.description}
                                </p>

                                <div className="mt-7 flex flex-wrap gap-2">
                                    {capability.technologies.map((technology) => {
                                        return (
                                            <span
                                                key={technology}
                                                className="rounded-lg border border-[#EEEAF5] bg-[#FFFEFC] px-3 py-2 text-[11px] font-medium text-[#756C86]"
                                            >
                                                {technology}
                                            </span>
                                        )
                                    })}
                                </div>

                                <div className="mt-8 flex items-center justify-between border-t border-[#F0ECF7] pt-5">
                                    <span className="text-xs font-semibold uppercase tracking-wider text-[#A49AAF]">
                                        Explore capability
                                    </span>
                                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E8E0FF] text-[#7955D9] transition-all duration-300 group-hover:border-[#7955D9] group-hover:bg-[#7955D9] group-hover:text-white">
                                        <FiArrowUpRight className="text-lg transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                                    </span>
                                </div>
                            </div>
                        )
                    })}
                </div>

                <div className="relative mt-8 overflow-hidden rounded-[2rem] bg-[#292044] p-8 sm:p-10 lg:p-12">
                    <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full bg-[#7955D9]/30 blur-3xl"></div>
                    <div className="pointer-events-none absolute -bottom-40 left-1/3 h-72 w-72 rounded-full bg-[#36A9B5]/20 blur-3xl"></div>

                    <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
                        <div className="max-w-2xl">
                            <div className="mb-4 flex items-center gap-2 text-[#B9A5F2]">
                                <FiTerminal className="text-lg" />
                                <span className="text-xs font-bold uppercase tracking-[0.18em]">Our engineering mindset</span>
                            </div>

                            <h3 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
                                We turn complex challenges into
                                <span className="text-[#B9A5F2]"> engineered solutions.</span>
                            </h3>

                            <p className="mt-4 max-w-xl text-sm leading-7 text-[#C5BDD2]">
                                Every project starts with understanding the problem, exploring possibilities, and engineering a solution that delivers value.
                            </p>
                        </div>

                        <a
                            href="/contact"
                            className="group inline-flex shrink-0 items-center justify-center gap-3 self-start rounded-xl bg-white px-7 py-4 text-sm font-bold text-[#7955D9] transition-all duration-300 hover:-translate-y-1 hover:bg-[#F1EDFF] lg:self-center"
                        >
                            Start a conversation
                            <FiArrowUpRight className="text-lg transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                        </a>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Capabilities