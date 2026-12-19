import React from 'react'
import {
    FaArrowUpRightFromSquare,
    FaGithub,
    FaNpm,
    FaCode,
    FaBoxOpen,
    FaDatabase,
    FaServer,
    FaLayerGroup,
    FaTerminal,
    FaReact,
    FaRocket,
    FaCodeBranch,
    FaCube,
    FaLaptopCode
} from 'react-icons/fa6'

const openSourceProjects = [
    {
        name: 'JKCSS',
        category: 'CSS FRAMEWORK',
        description: 'A utility-first CSS framework designed to simplify modern frontend development with reusable styling utilities and a flexible approach to building user interfaces.',
        icon: FaLayerGroup,
        color: 'text-[#7955D9]',
        background: 'bg-[#7955D9]/10',
        link: 'https://www.npmjs.com/package/@jehankandy/jkcss',
        label: 'NPM Package'
    },
    {
        name: 'CoconutDB',
        category: 'DATABASE TECHNOLOGY',
        description: 'A document-oriented database technology exploring flexible document storage, data management, and developer-friendly database operations.',
        icon: FaDatabase,
        color: 'text-[#2497A6]',
        background: 'bg-[#2497A6]/10',
        link: 'https://www.npmjs.com/package/coconutdb',
        label: 'NPM Package'
    },
    {
        name: 'CoconutServeJS',
        category: 'BACKEND FRAMEWORK',
        description: 'A Node.js backend development framework focused on building server-side applications through its own routing, middleware, and backend development architecture.',
        icon: FaServer,
        color: 'text-[#7955D9]',
        background: 'bg-[#7955D9]/10',
        link: 'https://www.npmjs.com/package/coconutserve',
        label: 'NPM Package'
    },
    {
        name: '@blackalphalabs/create-nest-app',
        category: 'DEVELOPER CLI',
        description: 'A NestJS project generator that automates backend project setup using a reusable architecture with authentication, user management, roles, audit logging, and common backend modules.',
        icon: FaTerminal,
        color: 'text-[#2497A6]',
        background: 'bg-[#2497A6]/10',
        link: 'https://www.npmjs.com/package/@blackalphalabs/create-nest-app',
        label: 'NPM Package'
    }
]

const technologies = [
    {
        name: 'Frontend Development',
        description: 'CSS frameworks, React utilities, and interface development tools.',
        icon: FaReact
    },
    {
        name: 'Database Engineering',
        description: 'Document-oriented database technologies and data management tools.',
        icon: FaDatabase
    },
    {
        name: 'Backend Development',
        description: 'Backend frameworks, server runtimes, and reusable application architectures.',
        icon: FaServer
    },
    {
        name: 'Developer Tooling',
        description: 'NPM packages, CLI utilities, and productivity-focused developer tools.',
        icon: FaCode
    }
]

const Hero = () => {
    return (
        <section className="relative overflow-hidden bg-[#FFFEFC] px-5 py-20 sm:px-8 lg:px-16 lg:py-28">
            <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-[#7955D9]/5 blur-3xl" />
            <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#2497A6]/5 blur-3xl" />

            <div className="relative mx-auto max-w-7xl">
                <div className="grid items-center gap-16 lg:grid-cols-2">
                    <div className="max-w-2xl">
                        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#7955D9]/15 bg-[#F1EDFF] px-4 py-2">
                            <FaCodeBranch className="text-sm text-[#7955D9]" />
                            <span className="text-xs font-semibold tracking-wide text-[#7955D9]">
                                BlackAlphaLabs · Open Source
                            </span>
                        </div>

                        <h1 className="text-5xl font-bold leading-[1.08] tracking-tight text-[#17151D] sm:text-6xl lg:text-7xl">
                            Building
                            <br />
                            Tools for
                            <br />
                            <span className="text-[#7955D9]">Developers.</span>
                        </h1>

                        <p className="mt-8 max-w-xl text-base leading-8 text-[#686570] sm:text-lg">
                            Exploring and building open-source software, NPM packages, developer tools, frameworks, and technologies that help developers create better software.
                        </p>

                        <p className="mt-4 max-w-xl text-sm leading-7 text-[#85818C] sm:text-base">
                            From frontend frameworks and database technologies to backend development tools and reusable application architectures, our projects focus on practical engineering and developer productivity.
                        </p>

                        <div className="mt-9 flex flex-wrap items-center gap-4">
                            <a
                                href="https://www.npmjs.com/~jehankandy?activeTab=packages"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group inline-flex items-center gap-3 rounded-xl bg-[#7955D9] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#6542C2]"
                            >
                                <FaNpm className="text-lg" />
                                Explore NPM Packages
                                <FaArrowUpRightFromSquare className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                            </a>

                            <a
                                href="https://www.npmjs.com/~backendexpert?activeTab=packages"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group inline-flex items-center gap-3 rounded-xl bg-[#7955D9] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#6542C2]"
                            >
                                <FaNpm className="text-lg" />
                                Explore NPM Packages
                                <FaArrowUpRightFromSquare className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                            </a>

                            <a
                                href="https://github.com/BackendExpert"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-3 rounded-xl border border-[#E7E3ED] px-6 py-4 text-sm font-semibold text-[#28252F] transition hover:border-[#7955D9] hover:text-[#7955D9]"
                            >
                                <FaGithub className="text-lg" />
                                GitHub
                            </a>
                        </div>

                        <div className="mt-14 grid max-w-lg grid-cols-3 gap-5 border-t border-[#EAE7EE] pt-7">
                            <div>
                                <FaBoxOpen className="mb-3 text-xl text-[#7955D9]" />
                                <p className="text-sm font-semibold text-[#28252F]">NPM Packages</p>
                                <p className="mt-1 text-xs text-[#898590]">Reusable Tools</p>
                            </div>

                            <div>
                                <FaDatabase className="mb-3 text-xl text-[#2497A6]" />
                                <p className="text-sm font-semibold text-[#28252F]">Open Technologies</p>
                                <p className="mt-1 text-xs text-[#898590]">Developer Systems</p>
                            </div>

                            <div>
                                <FaCode className="mb-3 text-xl text-[#7955D9]" />
                                <p className="text-sm font-semibold text-[#28252F]">Developer Tools</p>
                                <p className="mt-1 text-xs text-[#898590]">Engineering Utilities</p>
                            </div>
                        </div>
                    </div>

                    <div className="relative mx-auto w-full max-w-xl lg:ml-auto">
                        <div className="overflow-hidden rounded-3xl border border-[#EAE7EE] bg-[#201B2B] p-6 shadow-[0_25px_80px_rgba(40,30,70,0.12)] sm:p-8">
                            <div className="flex items-center justify-between border-b border-white/10 pb-5">
                                <div>
                                    <div className="flex items-center gap-2">
                                        <span className="h-2 w-2 rounded-full bg-[#65C5CE]" />
                                        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#65C5CE]">
                                            Developer Ecosystem
                                        </p>
                                    </div>

                                    <h2 className="mt-3 text-2xl font-bold text-white">
                                        Open Source Projects
                                    </h2>

                                    <p className="mt-2 text-xs text-white/40">
                                        Software built for developers.
                                    </p>
                                </div>

                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/[0.07] text-[#B8A4F4]">
                                    <FaCodeBranch className="text-xl" />
                                </div>
                            </div>

                            <div className="mt-6 space-y-3">
                                {openSourceProjects.map((project) => {
                                    const Icon = project.icon

                                    return (
                                        <a
                                            key={project.name}
                                            href={project.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="group flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition hover:border-[#B8A4F4]/40 hover:bg-white/[0.08]"
                                        >
                                            <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${project.background} ${project.color}`}>
                                                <Icon className="text-lg" />
                                            </div>

                                            <div className="min-w-0 flex-1">
                                                <div className="flex flex-wrap items-center justify-between gap-2">
                                                    <h3 className="text-sm font-bold text-white">
                                                        {project.name}
                                                    </h3>
                                                    <FaArrowUpRightFromSquare className="text-xs text-white/30 transition group-hover:text-[#B8A4F4]" />
                                                </div>

                                                <p className="mt-1 text-[9px] font-bold tracking-wider text-[#65C5CE]">
                                                    {project.category}
                                                </p>

                                                <p className="mt-2 text-xs leading-5 text-white/45">
                                                    {project.description}
                                                </p>
                                            </div>
                                        </a>
                                    )
                                })}
                            </div>

                            <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
                                <div className="flex items-center gap-2">
                                    <FaNpm className="text-xl text-[#CB3837]" />
                                    <span className="text-xs font-semibold text-white/60">
                                        NPM Package Ecosystem
                                    </span>
                                </div>

                                <a
                                    href="https://www.npmjs.com/~jehankandy?activeTab=packages"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-xs font-semibold text-[#B8A4F4] transition hover:text-white"
                                >
                                    View Packages →
                                </a>
                            </div>
                        </div>

                        <div className="absolute -right-4 top-24 hidden rounded-2xl border border-[#EAE7EE] bg-white p-4 shadow-xl sm:block lg:-right-8">
                            <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F1EDFF] text-[#7955D9]">
                                    <FaTerminal />
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-[#28252F]">
                                        Developer First
                                    </p>
                                    <p className="mt-1 text-[10px] text-[#898590]">
                                        Practical Engineering
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="absolute -bottom-5 -left-5 hidden rounded-2xl border border-[#EAE7EE] bg-white p-4 shadow-xl sm:block lg:-left-8">
                            <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F1F9F9] text-[#2497A6]">
                                    <FaRocket />
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-[#28252F]">
                                        Built for Developers
                                    </p>
                                    <p className="mt-1 text-[10px] text-[#898590]">
                                        Reusable Technologies
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-24 border-t border-[#EAE7EE] pt-12">
                    <div className="mb-8 max-w-2xl">
                        <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#7955D9]">
                            Open Source Focus
                        </span>

                        <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#17151D] sm:text-4xl">
                            Tools Across the Development Stack.
                        </h2>

                        <p className="mt-4 text-sm leading-7 text-[#77737E]">
                            Our open-source work covers different areas of software development, providing reusable technologies and tools for developers.
                        </p>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {technologies.map((technology) => {
                            const Icon = technology.icon

                            return (
                                <div
                                    key={technology.name}
                                    className="rounded-2xl border border-[#EAE7EE] bg-white p-6 transition hover:-translate-y-1 hover:border-[#7955D9]/40 hover:shadow-lg"
                                >
                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F1EDFF] text-[#7955D9]">
                                        <Icon className="text-xl" />
                                    </div>

                                    <h3 className="mt-5 text-base font-bold text-[#28252F]">
                                        {technology.name}
                                    </h3>

                                    <p className="mt-2 text-sm leading-6 text-[#85818C]">
                                        {technology.description}
                                    </p>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Hero