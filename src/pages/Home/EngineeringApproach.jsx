import React from 'react'
import {
    FaArrowRight,
    FaCode,
    FaCompassDrafting,
    FaFlask,
    FaLightbulb,
    FaMagnifyingGlass,
    FaRocket
} from 'react-icons/fa6'

const approaches = [
    {
        number: '01',
        title: 'Understand the Problem',
        description: 'We begin by examining the actual problem, understanding its requirements, constraints and technical challenges.',
        icon: FaMagnifyingGlass
    },
    {
        number: '02',
        title: 'Engineer the Architecture',
        description: 'We establish the system architecture, evaluate technologies and design solutions around long-term maintainability.',
        icon: FaCompassDrafting
    },
    {
        number: '03',
        title: 'Build with Precision',
        description: 'We transform engineering decisions into functional software through structured development and clean implementation.',
        icon: FaCode
    },
    {
        number: '04',
        title: 'Research & Experiment',
        description: 'We investigate new approaches, test technical assumptions and explore possibilities beyond existing implementations.',
        icon: FaFlask
    },
    {
        number: '05',
        title: 'Refine & Evolve',
        description: 'We evaluate results, improve performance and continuously evolve our systems through engineering-driven iteration.',
        icon: FaRocket
    }
]

const EngineeringApproach = () => {
    return (
        <section className="relative overflow-hidden bg-[#F9F7FF] px-6 py-24 md:px-12 lg:px-20">
            <div className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-[#E8DEFF] opacity-60 blur-[110px]" />

            <div className="relative mx-auto max-w-7xl">
                <div className="mb-16 grid gap-8 lg:grid-cols-[1fr_0.65fr] lg:items-end">
                    <div>
                        <div className="mb-5 flex items-center gap-3">
                            <span className="h-px w-9 bg-[#7955D9]" />
                            <span className="text-xs font-bold uppercase tracking-[0.24em] text-[#7955D9]">
                                Our Engineering Approach
                            </span>
                        </div>

                        <h2 className="max-w-3xl text-4xl font-bold leading-[1.12] tracking-tight text-[#292044] md:text-5xl lg:text-6xl">
                            Engineering is more than
                            <span className="text-[#7955D9]"> writing code.</span>
                        </h2>
                    </div>

                    <p className="max-w-lg text-base leading-8 text-[#756C86] lg:justify-self-end">
                        Every meaningful technology begins with a problem worth solving. Our approach combines engineering discipline, research and continuous experimentation.
                    </p>
                </div>

                <div className="grid gap-4 lg:grid-cols-[0.8fr_1.2fr]">
                    <div className="relative flex min-h-[360px] flex-col justify-between overflow-hidden rounded-[30px] bg-[#292044] p-8 md:p-10">
                        <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full border border-white/10" />
                        <div className="absolute -right-4 -top-4 h-40 w-40 rounded-full border border-white/10" />

                        <div className="relative">
                            <div className="mb-10 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#9270EA]/20">
                                <FaLightbulb className="text-2xl text-[#C6B5FF]" />
                            </div>

                            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#C6B5FF]">
                                Our Philosophy
                            </span>

                            <h3 className="mt-5 max-w-md text-3xl font-bold leading-tight text-white md:text-4xl">
                                Think deeply. Build independently. Improve continuously.
                            </h3>
                        </div>

                        <div className="relative mt-12 flex items-center gap-3">
                            <span className="h-px w-10 bg-[#9270EA]" />
                            <span className="text-xs font-semibold tracking-wider text-[#C5BDD4]">
                                BLACKALPHALABS
                            </span>
                        </div>
                    </div>

                    <div className="space-y-3">
                        {approaches.map((item) => {
                            const Icon = item.icon

                            return (
                                <div
                                    key={item.number}
                                    className="group flex items-start gap-5 rounded-[24px] border border-[#EEEAF5] bg-white p-6 transition-all duration-300 hover:-translate-x-1 hover:border-[#D8CCF7] hover:shadow-[0_15px_40px_rgba(75,53,125,0.06)] md:items-center md:p-7"
                                >
                                    <span className="pt-2 text-xs font-bold tracking-widest text-[#A69CB7] md:pt-0">
                                        {item.number}
                                    </span>

                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#F1EDFF]">
                                        <Icon className="text-lg text-[#7955D9]" />
                                    </div>

                                    <div className="flex-1">
                                        <h3 className="mb-2 text-lg font-bold text-[#292044]">
                                            {item.title}
                                        </h3>
                                        <p className="text-sm leading-7 text-[#756C86]">
                                            {item.description}
                                        </p>
                                    </div>

                                    <FaArrowRight className="mt-2 hidden text-sm text-[#B7A7D9] transition-all group-hover:translate-x-1 group-hover:text-[#7955D9] md:block" />
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default EngineeringApproach