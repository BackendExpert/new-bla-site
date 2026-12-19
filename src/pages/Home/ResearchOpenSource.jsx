
import React from 'react'
import {
    FaBookOpen,
    FaGithub,
    FaCodeBranch,
    FaFlask,
    FaArrowUpRightFromSquare,
    FaArrowRight,
    FaBrain,
    FaDatabase,
    FaNpm
} from 'react-icons/fa6'

const researchAreas = [
    {
        number: '01',
        title: 'Software Engineering Research',
        description: 'Exploring software engineering methodologies, development practices, system architecture and new approaches to building reliable software.',
        icon: FaFlask,
        color: 'bg-[#F1EDFF]',
        iconColor: 'text-[#7955D9]'
    },
    {
        number: '02',
        title: 'Artificial Intelligence',
        description: 'Investigating language models, AI-assisted development and practical applications of machine learning in software engineering.',
        icon: FaBrain,
        color: 'bg-[#E0F7FA]',
        iconColor: 'text-[#269BA8]'
    },
    {
        number: '03',
        title: 'Database Innovation',
        description: 'Researching document-oriented data storage, database architecture and alternative approaches to data management.',
        icon: FaDatabase,
        color: 'bg-[#F1EDFF]',
        iconColor: 'text-[#7955D9]'
    }
]

const openSourceProjects = [
    {
        number: '01',
        name: 'Create Nest App',
        description: 'A NestJS project scaffolding package designed to accelerate backend development.',
        type: 'NPM PACKAGE',
        link: 'https://www.npmjs.com/package/@blackalphalabs/create-nest-app'
    },
    {
        number: '02',
        name: 'JKCSS',
        description: 'An independently developed CSS framework for modern frontend development.',
        type: 'CSS FRAMEWORK',
        link: null
    },
    {
        number: '03',
        name: 'BAL Coder 7B',
        description: 'A specialized coding language model developed under the BlackAlphaLabs ecosystem.',
        type: 'AI MODEL',
        link: 'https://huggingface.co/BlackAlphaLabs/bal-coder-7b-v1.0.0'
    }
]

const npmProfiles = [
    {
        name: 'BackendExpert',
        username: '@backendexpert',
        description: 'Backend engineering, database technologies, AI development tools and reusable developer packages.',
        link: 'https://www.npmjs.com/~backendexpert'
    },
    {
        name: 'JehanKandy',
        username: '@jehankandy',
        description: 'Published packages covering CSS frameworks, database technology, React tools and backend development.',
        link: 'https://www.npmjs.com/~jehankandy'
    }
]

const ResearchOpenSource = () => {
    return (
        <section className="relative overflow-hidden bg-[#FFFEFC] px-6 py-24 md:px-12 lg:px-20">
            <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-[#F1EDFF] opacity-70 blur-[110px]" />
            <div className="pointer-events-none absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-[#E0F7FA] opacity-60 blur-[100px]" />

            <div className="relative mx-auto max-w-7xl">
                <div className="mb-16 grid gap-8 lg:grid-cols-[1fr_0.7fr] lg:items-end">
                    <div>
                        <div className="mb-5 flex items-center gap-3">
                            <span className="h-px w-9 bg-[#7955D9]" />
                            <span className="text-xs font-bold uppercase tracking-[0.24em] text-[#7955D9]">
                                Research & Open Source
                            </span>
                        </div>

                        <h2 className="max-w-3xl text-4xl font-bold leading-[1.12] tracking-tight text-[#292044] md:text-5xl lg:text-6xl">
                            Beyond development.
                            <span className="text-[#7955D9]"> Into discovery.</span>
                        </h2>
                    </div>

                    <p className="max-w-lg text-base leading-8 text-[#756C86] lg:justify-self-end">
                        We explore engineering challenges, investigate emerging technologies and contribute practical tools to the wider developer ecosystem.
                    </p>
                </div>

                <div className="grid gap-5 lg:grid-cols-3">
                    {researchAreas.map((area) => {
                        const Icon = area.icon

                        return (
                            <article
                                key={area.number}
                                className="rounded-[26px] border border-[#EEEAF5] bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#D8CCF7] hover:shadow-[0_20px_50px_rgba(75,53,125,0.07)]"
                            >
                                <div className="mb-8 flex items-center justify-between">
                                    <span className="text-xs font-bold tracking-[0.2em] text-[#A69CB7]">
                                        / {area.number}
                                    </span>

                                    <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${area.color}`}>
                                        <Icon className={`text-xl ${area.iconColor}`} />
                                    </div>
                                </div>

                                <h3 className="mb-3 text-xl font-bold text-[#292044]">
                                    {area.title}
                                </h3>

                                <p className="text-sm leading-7 text-[#756C86]">
                                    {area.description}
                                </p>
                            </article>
                        )
                    })}
                </div>

                <div className="mt-20 grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
                    <div className="flex flex-col justify-between">
                        <div>
                            <div className="mb-5 flex items-center gap-3">
                                <span className="h-px w-8 bg-[#7955D9]" />
                                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#7955D9]">
                                    Open Source Ecosystem
                                </span>
                            </div>

                            <h3 className="max-w-md text-3xl font-bold leading-tight text-[#292044] md:text-4xl">
                                Built to solve problems.
                                <span className="text-[#7955D9]"> Shared to move technology forward.</span>
                            </h3>

                            <p className="mt-5 max-w-md text-sm leading-8 text-[#756C86]">
                                Our ecosystem includes developer tools, software frameworks and AI models created through independent engineering.
                            </p>
                        </div>

                        <a
                            href="https://github.com/BlackAlphaLabs"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-8 inline-flex w-fit items-center gap-3 rounded-full bg-[#292044] px-6 py-3.5 text-sm font-bold text-white transition-all hover:bg-[#7955D9]"
                        >
                            <FaGithub className="text-base" />
                            Explore GitHub
                            <FaArrowUpRightFromSquare className="text-xs" />
                        </a>
                    </div>

                    <div className="overflow-hidden rounded-[28px] border border-[#EEEAF5] bg-white">
                        {openSourceProjects.map((project, index) => (
                            <div
                                key={project.number}
                                className={`group flex flex-col gap-5 p-6 transition-colors hover:bg-[#FBF9FF] sm:flex-row sm:items-center sm:justify-between md:p-7 ${index !== openSourceProjects.length - 1 ? 'border-b border-[#F0EDF5]' : ''
                                    }`}
                            >
                                <div className="flex gap-5">
                                    <span className="pt-1 text-xs font-bold tracking-widest text-[#A69CB7]">
                                        {project.number}
                                    </span>

                                    <div>
                                        <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#9270EA]">
                                            {project.type}
                                        </span>

                                        <h4 className="mt-2 text-lg font-bold text-[#292044]">
                                            {project.name}
                                        </h4>

                                        <p className="mt-2 max-w-md text-sm leading-7 text-[#756C86]">
                                            {project.description}
                                        </p>
                                    </div>
                                </div>

                                {project.link ? (
                                    <a
                                        href={project.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`Explore ${project.name}`}
                                        className="flex h-11 w-11 shrink-0 items-center justify-center self-end rounded-full border border-[#EEEAF5] text-[#7955D9] transition-all group-hover:border-[#7955D9] group-hover:bg-[#7955D9] group-hover:text-white sm:self-center"
                                    >
                                        <FaArrowUpRightFromSquare className="text-sm" />
                                    </a>
                                ) : (
                                    <span className="flex shrink-0 items-center gap-2 self-end text-xs font-semibold text-[#9489A5] sm:self-center">
                                        In Development
                                        <FaArrowRight />
                                    </span>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mt-20">
                    <div className="mb-8">
                        <div className="mb-5 flex items-center gap-3">
                            <span className="h-px w-8 bg-[#7955D9]" />
                            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#7955D9]">
                                NPM Package Ecosystem
                            </span>
                        </div>

                        <h3 className="text-3xl font-bold text-[#292044] md:text-4xl">
                            Packages built for developers.
                        </h3>

                        <p className="mt-3 max-w-2xl text-sm leading-7 text-[#756C86]">
                            Explore our published JavaScript and TypeScript packages, developer tools and independent software engineering projects.
                        </p>
                    </div>

                    <div className="grid gap-5 md:grid-cols-2">
                        {npmProfiles.map((profile) => (
                            <a
                                key={profile.username}
                                href={profile.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group rounded-[26px] border border-[#EEEAF5] bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#D8CCF7] hover:shadow-[0_20px_50px_rgba(75,53,125,0.07)]"
                            >
                                <div className="mb-8 flex items-center justify-between">
                                    <FaNpm className="text-4xl text-[#CB3837]" />
                                    <FaArrowUpRightFromSquare className="text-sm text-[#9489A5] transition-colors group-hover:text-[#7955D9]" />
                                </div>

                                <h4 className="text-xl font-bold text-[#292044]">
                                    {profile.name}
                                </h4>

                                <p className="mt-2 text-sm font-semibold text-[#7955D9]">
                                    {profile.username}
                                </p>

                                <p className="mt-4 text-sm leading-7 text-[#756C86]">
                                    {profile.description}
                                </p>

                                <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#7955D9] transition-all group-hover:gap-3">
                                    Explore npm Profile
                                    <FaArrowUpRightFromSquare className="text-xs" />
                                </span>
                            </a>
                        ))}
                    </div>
                </div>

                <div className="mt-16 rounded-[28px] bg-[#F1EDFF] p-8 md:p-10">
                    <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                        <div className="flex items-start gap-5">
                            <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white sm:flex">
                                <FaBookOpen className="text-2xl text-[#7955D9]" />
                            </div>

                            <div>
                                <h3 className="mb-2 text-xl font-bold text-[#292044] md:text-2xl">
                                    Research drives innovation.
                                </h3>
                                <p className="max-w-2xl text-sm leading-7 text-[#756C86]">
                                    We believe meaningful engineering progress comes from questioning existing approaches, conducting research and building original solutions.
                                </p>
                            </div>
                        </div>

                        <FaCodeBranch className="hidden text-4xl text-[#B9A5EB] md:block" />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default ResearchOpenSource
