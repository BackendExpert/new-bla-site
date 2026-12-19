import React from 'react'
import {
    FaArrowUpRightFromSquare,
    FaBookOpen,
    FaMicrochip,
    FaDatabase,
    FaCode,
    FaLayerGroup,
    FaTerminal,
    FaCodeBranch,
    FaMicroscope,
    FaBolt,
    FaGlobe,
    FaFlask,
    FaBrain,
    FaNetworkWired,
    FaServer,
    FaLaptopCode,
    FaMagnifyingGlass,
    FaLightbulb,
    FaGears,
    FaCube,
    FaFingerprint
} from 'react-icons/fa6'

const researchAreas = [
    {
        title: 'Artificial Intelligence',
        description: 'Intelligent models and AI-powered systems',
        icon: FaBrain,
        color: 'text-[#A78BFA]',
        background: 'bg-[#A78BFA]/10',
        tag: 'AI / ML'
    },
    {
        title: 'Database Engineering',
        description: 'Data architecture and storage technologies',
        icon: FaDatabase,
        color: 'text-[#5CC6D0]',
        background: 'bg-[#5CC6D0]/10',
        tag: 'DBMS'
    },
    {
        title: 'Software Engineering',
        description: 'Frameworks, runtimes and developer tools',
        icon: FaLaptopCode,
        color: 'text-[#F0B66B]',
        background: 'bg-[#F0B66B]/10',
        tag: 'SYSTEMS'
    },
    {
        title: 'Backend Infrastructure',
        description: 'APIs, distributed systems and architecture',
        icon: FaNetworkWired,
        color: 'text-[#83A9F5]',
        background: 'bg-[#83A9F5]/10',
        tag: 'BACKEND'
    }
]

const researchProcess = [
    {
        number: '01',
        title: 'Explore',
        description: 'Investigate problems and emerging technologies',
        icon: FaMagnifyingGlass
    },
    {
        number: '02',
        title: 'Experiment',
        description: 'Test concepts through technical experiments',
        icon: FaFlask
    },
    {
        number: '03',
        title: 'Engineer',
        description: 'Build original systems and implementations',
        icon: FaGears
    },
    {
        number: '04',
        title: 'Innovate',
        description: 'Evaluate findings and develop new solutions',
        icon: FaLightbulb
    }
]

const Hero = () => {
    return (
        <section className="relative overflow-hidden bg-[#FFFEFC] px-5 py-20 sm:px-8 lg:px-16 lg:py-28">
            <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#7955D9]/5 blur-3xl" />
            <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#2497A6]/5 blur-3xl" />

            <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2 lg:gap-16">
                <div className="max-w-2xl">
                    <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#7955D9]/15 bg-[#F1EDFF] px-4 py-2">
                        <FaFlask className="text-sm text-[#7955D9]" />
                        <span className="text-xs font-semibold tracking-wide text-[#7955D9]">
                            BlackAlphaLabs · Research Laboratory
                        </span>
                    </div>

                    <h1 className="text-5xl font-bold leading-[1.08] tracking-tight text-[#17151D] sm:text-6xl lg:text-7xl">
                        Researching
                        <br />
                        Beyond the
                        <br />
                        <span className="text-[#7955D9]">Boundaries</span>
                        <br />
                        of Technology.
                    </h1>

                    <p className="mt-8 max-w-xl text-base leading-8 text-[#686570] sm:text-lg">
                        An independent research and software innovation laboratory exploring artificial intelligence, software engineering, database technologies, backend infrastructure, and emerging computing systems.
                    </p>

                    <p className="mt-4 max-w-xl text-sm leading-7 text-[#85818C] sm:text-base">
                        Through independent investigations, experimental engineering, and original technology development, we explore ideas that contribute to the evolution of modern software systems.
                    </p>

                    <div className="mt-9 flex flex-wrap items-center gap-4">
                        <a
                            href="https://www.researchgate.net/profile/Jehan-Weerasuriya-2"
                            target='_blank'
                            className="group inline-flex items-center gap-3 rounded-xl bg-[#7955D9] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#6542C2]"
                        >
                            Explore Research
                            <FaArrowUpRightFromSquare className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                        </a>

                        <a
                            href="https://scholar.google.com/citations?hl=en&user=t4_aNDoAAAAJ"
                            target='_blank'
                            className="inline-flex items-center gap-3 rounded-xl border border-[#E7E3ED] px-6 py-4 text-sm font-semibold text-[#28252F] transition hover:border-[#7955D9] hover:text-[#7955D9]"
                        >
                            <FaBookOpen />
                            Publications
                        </a>
                    </div>

                    <div className="mt-14 grid max-w-lg grid-cols-3 gap-5 border-t border-[#EAE7EE] pt-7">
                        <div>
                            <FaMicrochip className="mb-3 text-xl text-[#7955D9]" />
                            <p className="text-sm font-semibold text-[#28252F]">AI Research</p>
                            <p className="mt-1 text-xs text-[#898590]">Intelligent Systems</p>
                        </div>

                        <div>
                            <FaDatabase className="mb-3 text-xl text-[#2497A6]" />
                            <p className="text-sm font-semibold text-[#28252F]">Database Systems</p>
                            <p className="mt-1 text-xs text-[#898590]">Data Technologies</p>
                        </div>

                        <div>
                            <FaCode className="mb-3 text-xl text-[#7955D9]" />
                            <p className="text-sm font-semibold text-[#28252F]">Engineering</p>
                            <p className="mt-1 text-xs text-[#898590]">Software Innovation</p>
                        </div>
                    </div>
                </div>

                <div className="relative mx-auto w-full max-w-xl lg:ml-auto">
                    <div className="relative overflow-hidden rounded-3xl border border-[#EAE7EE] bg-[#201B2B] p-6 shadow-[0_25px_80px_rgba(40,30,70,0.12)] sm:p-8">
                        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-[#A78BFA]/10" />
                        <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full border border-[#A78BFA]/10" />

                        <div className="relative flex items-center justify-between">
                            <div>
                                <div className="flex items-center gap-2">
                                    <span className="h-2 w-2 rounded-full bg-[#65C5CE]" />
                                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#65C5CE]">
                                        Research & Development
                                    </p>
                                </div>
                                <h2 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
                                    Exploring What's
                                    <br />
                                    <span className="text-[#B8A4F4]">Possible.</span>
                                </h2>
                            </div>

                            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06] text-[#B8A4F4]">
                                <FaMicroscope className="text-2xl" />
                            </div>
                        </div>

                        <p className="relative mt-5 max-w-sm text-sm leading-7 text-white/50">
                            Independent exploration across the technologies shaping the future of software.
                        </p>

                        <div className="relative mt-8 flex items-center gap-3">
                            <div className="h-px flex-1 bg-white/10" />
                            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/30">
                                Research Domains
                            </span>
                            <div className="h-px flex-1 bg-white/10" />
                        </div>

                        <div className="relative mt-5 grid grid-cols-2 gap-3">
                            {researchAreas.map((area) => {
                                const Icon = area.icon

                                return (
                                    <div
                                        key={area.title}
                                        className="group rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition duration-300 hover:border-[#B8A4F4]/40 hover:bg-white/[0.08]"
                                    >
                                        <div className="flex items-start justify-between">
                                            <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${area.background} ${area.color}`}>
                                                <Icon className="text-lg" />
                                            </div>
                                            <span className="text-[9px] font-bold tracking-wider text-white/30">
                                                {area.tag}
                                            </span>
                                        </div>

                                        <h3 className="mt-5 text-sm font-semibold text-white">
                                            {area.title}
                                        </h3>

                                        <p className="mt-2 text-xs leading-5 text-white/40">
                                            {area.description}
                                        </p>
                                    </div>
                                )
                            })}
                        </div>

                        <div className="relative mt-8 rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#B8A4F4]">
                                        Our Approach
                                    </p>
                                    <h3 className="mt-2 text-lg font-bold text-white">
                                        From Research to Innovation
                                    </h3>
                                </div>

                                <FaCodeBranch className="text-xl text-[#65C5CE]" />
                            </div>

                            <div className="mt-6 space-y-5">
                                {researchProcess.map((step, index) => {
                                    const Icon = step.icon

                                    return (
                                        <div
                                            key={step.number}
                                            className="flex items-start gap-4"
                                        >
                                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#7955D9]/15 text-[#B8A4F4]">
                                                <Icon className="text-sm" />
                                            </div>

                                            <div className="min-w-0 flex-1">
                                                <div className="flex items-center gap-2">
                                                    <span className="text-[10px] font-bold text-[#65C5CE]">
                                                        {step.number}
                                                    </span>
                                                    <h4 className="text-sm font-semibold text-white">
                                                        {step.title}
                                                    </h4>
                                                </div>
                                                <p className="mt-1 text-xs leading-5 text-white/40">
                                                    {step.description}
                                                </p>
                                            </div>

                                            {index < researchProcess.length - 1 && (
                                                <FaArrowUpRightFromSquare className="mt-3 text-[10px] text-white/20" />
                                            )}
                                        </div>
                                    )
                                })}
                            </div>
                        </div>

                        <div className="relative mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                            <div className="flex items-center gap-2">
                                <FaFingerprint className="text-sm text-[#65C5CE]" />
                                <span className="text-[10px] font-semibold text-white/50">
                                    Independent Technology Research
                                </span>
                            </div>

                            <span className="text-[10px] font-semibold tracking-wider text-white/30">
                                BLACKALPHALABS
                            </span>
                        </div>
                    </div>

                    <div className="absolute -right-4 top-24 hidden rounded-2xl border border-[#EAE7EE] bg-white p-4 shadow-xl sm:block lg:-right-8">
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F1EDFF] text-[#7955D9]">
                                <FaCube />
                            </div>
                            <div>
                                <p className="text-xs font-bold text-[#28252F]">
                                    Experimental Systems
                                </p>
                                <p className="mt-1 text-[10px] text-[#898590]">
                                    Research-driven Development
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="absolute -bottom-5 -left-5 hidden rounded-2xl border border-[#EAE7EE] bg-white p-4 shadow-xl sm:block lg:-left-8">
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F1F9F9] text-[#2497A6]">
                                <FaServer />
                            </div>
                            <div>
                                <p className="text-xs font-bold text-[#28252F]">
                                    Technology Innovation
                                </p>
                                <p className="mt-1 text-[10px] text-[#898590]">
                                    Building Original Solutions
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Hero