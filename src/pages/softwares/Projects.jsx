import React from 'react'
import {
    FaArrowUpRightFromSquare,
    FaCartShopping,
    FaBriefcase,
    FaBolt,
    FaGlobe,
    FaCode,
    FaDatabase,
    FaLock 
} from 'react-icons/fa6'

const Projects = () => {
    const projects = [
        {
            number: '01',
            title: 'Travel Information API',
            category: 'DEVELOPER PLATFORM',
            description: 'A Sri Lankan travel and information API providing structured travel data and flight-related integrations for developers.',
            icon: FaGlobe,
            tags: ['NestJS', 'REST API', 'Integrations'],
            comingSoon: false,
            link: 'https://rapidapi.com/jehankandy/api/sri-lanka-travel-information-api'
        },
        {
            number: '02',
            title: 'JKCSS',
            category: 'FRONTEND TECHNOLOGY',
            description: 'An original CSS framework designed to provide a reusable styling foundation for modern web development, with a distinct Sri Lankan identity.',
            icon: FaCode,
            tags: ['CSS', 'Frontend', 'Web Development'],
            comingSoon: false,
            link: '/jkcss'
        },
        {
            number: '03',
            title: 'CoconutDB',
            category: 'DATABASE TECHNOLOGY',
            description: 'A document-oriented NoSQL database developed in Sri Lanka, featuring centralized local database architecture, flexible JSON-based storage, and developer-friendly integration.',
            icon: FaDatabase,
            tags: ['NoSQL', 'Database', 'NestJS'],
            comingSoon: false,
            link: '/coconutdb'
        },
        {
            number: '04',
            title: 'POS',
            category: 'OFFLINE-FIRST SOFTWARE',
            description: 'A self-contained point-of-sale system engineered for rural businesses, featuring local database storage and fully offline operation.',
            icon: FaCartShopping,
            tags: ['NestJS', 'SQLite', 'Tauri'],
            comingSoon: true
        },
        {
            number: '05',
            title: 'Enterprise SaaS',
            category: 'BUSINESS SOFTWARE',
            description: 'Scalable, multi-module software platforms designed around business operations, centralized management, and enterprise-level architecture.',
            icon: FaBriefcase,
            tags: ['React', 'NestJS', 'MongoDB'],
            comingSoon: true
        },
        {
            number: '06',
            title: 'Energy Intelligence',
            category: 'ENERGY MANAGEMENT',
            description: 'A real-time energy monitoring and analytics platform for tracking electricity consumption, operational costs, and location-based usage.',
            icon: FaBolt,
            tags: ['React', 'NestJS', 'Socket.IO'],
            comingSoon: true
        }
    ]

    return (
        <section className="relative overflow-hidden bg-[#FFFEFC] px-6 py-20 sm:px-10 lg:px-16">
            <div className="pointer-events-none absolute -right-40 top-0 h-[450px] w-[450px] rounded-full bg-[#F1EDFF] blur-3xl"></div>
            <div className="pointer-events-none absolute -bottom-40 -left-40 h-[450px] w-[450px] rounded-full bg-[#E0F7FA] blur-3xl"></div>

            <div className="relative mx-auto max-w-7xl">

                <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
                    <div>
                        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#E8E0FF] bg-white px-4 py-2">
                            <span className="h-2 w-2 rounded-full bg-[#7955D9]"></span>
                            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7955D9]">
                                BlackAlphaLabs · Product Portfolio
                            </span>
                        </div>

                        <h2 className="text-4xl font-bold tracking-tight text-[#292044] sm:text-5xl">
                            Software &
                            <span className="text-[#7955D9]"> Systems.</span>
                        </h2>

                        <p className="mt-5 max-w-xl text-base leading-8 text-[#756C86]">
                            Independent software products built around real-world requirements, original engineering, and practical technology.
                        </p>
                    </div>

                    <div className="flex items-center gap-5">
                        <div>
                            <h3 className="text-3xl font-bold text-[#292044]">06</h3>
                            <p className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-[#9489A5]">Products</p>
                        </div>
                        <div className="h-10 w-px bg-[#E8E0FF]"></div>
                        <div>
                            <h3 className="text-3xl font-bold text-[#7955D9]">03</h3>
                            <p className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-[#9489A5]">Available</p>
                        </div>
                    </div>
                </div>

                <div className="grid gap-6 md:grid-cols-2">

                    {projects.map((project) => {
                        const Icon = project.icon

                        return (
                            <div
                                key={project.number}
                                className="group relative overflow-hidden rounded-3xl border border-[#EEEAF5] bg-white/90 p-7 shadow-[0_12px_40px_rgba(65,45,110,0.04)] transition duration-300 hover:-translate-y-1 hover:border-[#D9CCFA] hover:shadow-[0_20px_50px_rgba(65,45,110,0.09)] sm:p-9"
                            >
                                <div className="flex items-center justify-between">
                                    <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${project.comingSoon ? 'bg-[#F1EDFF] text-[#7955D9]' : 'bg-[#EAF9FA] text-[#36A9B5]'}`}>
                                        <Icon size={25} />
                                    </div>

                                    <span className="text-sm font-bold tracking-widest text-[#C5BBD7]">
                                        /{project.number}
                                    </span>
                                </div>

                                <div className={`mt-8 ${project.comingSoon ? 'blur-[5px] select-none' : ''}`}>
                                    <p className="text-[10px] font-bold tracking-[0.2em] text-[#9270EA]">
                                        {project.category}
                                    </p>

                                    <h3 className="mt-3 text-2xl font-bold tracking-tight text-[#292044] sm:text-3xl">
                                        {project.title}
                                    </h3>

                                    <p className="mt-4 max-w-lg text-sm leading-7 text-[#756C86]">
                                        {project.description}
                                    </p>

                                    <div className="mt-7 flex flex-wrap gap-2">
                                        {project.tags.map((tag) => (
                                            <span
                                                key={tag}
                                                className="rounded-lg border border-[#EEEAF5] bg-[#FAF8FF] px-3 py-2 text-[10px] font-semibold text-[#7955D9]"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                {project.comingSoon ? (
                                    <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/40 backdrop-blur-[2px]">
                                        <div className="flex flex-col items-center rounded-2xl border border-[#E8E0FF] bg-white/95 px-8 py-6 text-center shadow-[0_15px_40px_rgba(65,45,110,0.12)]">
                                            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-[#F1EDFF] text-[#7955D9]">
                                                <FaLock size={19} />
                                            </div>

                                            <span className="text-sm font-bold tracking-[0.2em] text-[#7955D9]">
                                                COMING SOON
                                            </span>

                                            <p className="mt-2 text-xs text-[#9489A5]">
                                                Currently under development
                                            </p>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="mt-8 flex items-center justify-between border-t border-[#EEEAF5] pt-6">
                                        <span className="flex items-center gap-2 text-xs font-semibold text-[#269866]">
                                            <span className="h-2 w-2 rounded-full bg-[#36B77B]"></span>
                                            Available Now
                                        </span>

                                        <a
                                            href={project.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="group/link inline-flex items-center gap-2 rounded-xl bg-[#7955D9] px-5 py-3 text-xs font-semibold text-white transition hover:bg-[#6844C7]"
                                        >
                                            Explore API
                                            <FaArrowUpRightFromSquare className="text-base transition-transform group-hover/link:translate-x-1 group-hover/link:-translate-y-1" />
                                        </a>
                                    </div>
                                )}
                            </div>
                        )
                    })}

                </div>

                <div className="mt-12 flex flex-col items-center justify-between gap-5 rounded-2xl border border-[#E8E0FF] bg-white/70 p-6 sm:flex-row sm:px-8">
                    <div>
                        <h3 className="font-bold text-[#292044]">
                            More engineering in progress.
                        </h3>
                        <p className="mt-1 text-sm text-[#9489A5]">
                            Building independent technologies one product at a time.
                        </p>
                    </div>

                    <a
                        href="/about"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#7955D9] transition hover:text-[#6844C7]"
                    >
                        About BlackAlphaLabs
                        <FaArrowUpRightFromSquare />
                    </a>
                </div>

            </div>
        </section>
    )
}

export default Projects