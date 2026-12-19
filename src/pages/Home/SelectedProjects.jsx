import React from 'react'
import {
    FaArrowRight,
    FaArrowUpRightFromSquare,
    FaBrain,
    FaCode,
    FaDatabase,
    FaGithub,
    FaGlobe,
    FaLayerGroup,
    FaMicrochip,
    FaNetworkWired
} from 'react-icons/fa6';

const SelectedProjects = () => {
    const projects = [
        {
            number: '01',
            category: 'ARTIFICIAL INTELLIGENCE',
            title: 'BAL Coder',
            subtitle: 'A Specialized Coding Language Model',
            description: 'An independently developed software engineering language model built upon Qwen2.5-Coder, designed to explore specialized AI capabilities for programming and development workflows.',
            technologies: ['Qwen2.5-Coder', 'LLM', 'GGUF', 'AI'],
            icon: FaBrain,
            theme: 'bg-[#292044]',
            iconColor: 'text-[#B9A5F2]',
            textColor: 'text-white',
            mutedColor: 'text-[#C5BDD2]',
            link: 'https://huggingface.co/BlackAlphaLabs/bal-coder-7b-v1.0.0',
            linkText: 'Explore Model',
            featured: true
        },
        {
            number: '02',
            category: 'DEVELOPER INFRASTRUCTURE',
            title: 'Sri Lanka Travel & Information API',
            subtitle: 'Travel Data. Developer Infrastructure.',
            description: 'A developer-focused API providing access to Sri Lankan travel information and flight-related data through structured endpoints.',
            technologies: ['NestJS', 'REST API', 'Travel Data'],
            icon: FaGlobe,
            theme: 'bg-[#F1EDFF]',
            iconColor: 'text-[#7955D9]',
            textColor: 'text-[#292044]',
            mutedColor: 'text-[#756C86]',
            link: 'https://travel-backend.blackalphalabs.com/',
            linkText: 'Explore API'
        },
        {
            number: '03',
            category: 'FRONTEND TECHNOLOGY',
            title: 'JKCSS',
            subtitle: "South Asia's & Sri Lanka's First CSS Framework",
            description: 'An original CSS framework developed by BlackAlphaLabs, introducing a dedicated styling ecosystem from South Asia and Sri Lanka for modern web development.',
            technologies: ['CSS', 'Frontend', 'Web Development', 'Open Source'],
            icon: FaCode,
            theme: 'bg-[#EAF9FA]',
            iconColor: 'text-[#36A9B5]',
            textColor: 'text-[#292044]',
            mutedColor: 'text-[#756C86]',
            link: 'jkcss',
            linkText: 'Explore CSS Framework'
        },
        {
            number: '04',
            category: 'DATABASE ENGINEERING',
            title: 'CoconutDB',
            subtitle: "South Asia's & Sri Lanka's First NoSQL Document-Oriented Database",
            description: 'An independently engineered NoSQL document-oriented database initiative by BlackAlphaLabs, bringing original database technology from Sri Lanka to the wider software engineering ecosystem.',
            technologies: ['NoSQL', 'Document Database', 'Database Engineering', 'Data Storage'],
            icon: FaDatabase,
            theme: 'bg-[#F1EDFF]',
            iconColor: 'text-[#7955D9]',
            textColor: 'text-[#292044]',
            mutedColor: 'text-[#756C86]',
            link: 'coconutdb',
            linkText: 'Explore NoSQL Database'
        }
    ]

    return (
        <section className="relative overflow-hidden bg-[#FFFEFC] px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
            <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-[#F1EDFF] blur-3xl"></div>
            <div className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-[#E0F7FA] blur-3xl"></div>

            <div className="relative mx-auto max-w-7xl">
                <div className="mb-16 grid gap-8 lg:grid-cols-[1fr_0.7fr] lg:items-end">
                    <div>
                        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#E8E0FF] bg-white px-4 py-2">
                            <FaMicrochip className="text-[#7955D9]" />
                            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#7955D9]">
                                Selected Engineering Work
                            </span>
                        </div>

                        <h2 className="max-w-2xl text-4xl font-bold leading-[1.12] tracking-[-0.045em] text-[#292044] sm:text-5xl lg:text-6xl">
                            Built from
                            <span className="block text-[#7955D9]">original thinking.</span>
                        </h2>
                    </div>

                    <div className="lg:pb-2">
                        <p className="max-w-xl text-base leading-8 text-[#756C86] sm:text-lg">
                            From artificial intelligence to database engineering, explore technologies and independent projects developed under the BlackAlphaLabs ecosystem.
                        </p>
                    </div>
                </div>

                <div className="grid gap-5 lg:grid-cols-2">
                    {projects.map((project) => {
                        const Icon = project.icon

                        return (
                            <article
                                key={project.number}
                                className={`group relative flex min-h-[440px] flex-col overflow-hidden rounded-[2rem] border border-[#EEEAF5] ${project.theme} p-7 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_25px_60px_rgba(65,45,110,0.12)] sm:p-9 ${project.featured ? 'lg:col-span-2 lg:min-h-[390px]' : ''}`}
                            >
                                {project.featured && (
                                    <div className="pointer-events-none absolute -right-16 -top-20 h-80 w-80 rounded-full border border-[#9270EA]/20"></div>
                                )}

                                <div className="relative flex items-center justify-between">
                                    <span className={`text-xs font-bold tracking-[0.2em] ${project.featured ? 'text-[#B9A5F2]' : 'text-[#A49AAF]'}`}>
                                        / {project.number}
                                    </span>

                                    <span className={`rounded-full border px-4 py-2 text-[10px] font-bold tracking-[0.12em] ${project.featured ? 'border-white/15 text-[#C5BDD2]' : 'border-[#E5DDF8] text-[#7955D9]'}`}>
                                        {project.category}
                                    </span>
                                </div>

                                <div className={`relative mt-10 flex flex-1 flex-col ${project.featured ? 'lg:flex-row lg:items-center lg:gap-12' : ''}`}>
                                    <div className="flex-1">
                                        <div className={`mb-7 flex h-16 w-16 items-center justify-center rounded-2xl ${project.featured ? 'bg-white/10' : 'bg-white/80'} ${project.iconColor} shadow-sm`}>
                                            <Icon className="text-3xl" />
                                        </div>

                                        <h3 className={`max-w-xl text-3xl font-bold leading-tight tracking-tight ${project.textColor} sm:text-4xl`}>
                                            {project.title}
                                        </h3>

                                        <p className={`mt-3 text-sm font-semibold ${project.featured ? 'text-[#B9A5F2]' : 'text-[#7955D9]'}`}>
                                            {project.subtitle}
                                        </p>

                                        <p className={`mt-5 max-w-xl text-sm leading-7 ${project.mutedColor}`}>
                                            {project.description}
                                        </p>
                                    </div>

                                    {project.featured && (
                                        <div className="mt-10 flex h-56 w-full shrink-0 items-center justify-center rounded-[1.5rem] border border-white/10 bg-white/[0.04] lg:mt-0 lg:h-64 lg:w-[38%]">
                                            <div className="text-center">
                                                <FaBrain className="mx-auto text-6xl text-[#B9A5F2] transition-transform duration-500 group-hover:scale-110" />
                                                <p className="mt-5 text-xs font-bold tracking-[0.25em] text-[#C5BDD2]">
                                                    BAL / CODER
                                                </p>
                                                <p className="mt-2 text-2xl font-bold text-white">7B</p>
                                            </div>
                                        </div>
                                    )}
                                </div>

                                <div className="relative mt-9 border-t border-current/10 pt-6">
                                    <div className="flex flex-wrap gap-2">
                                        {project.technologies.map((technology) => {
                                            return (
                                                <span
                                                    key={technology}
                                                    className={`rounded-lg border px-3 py-2 text-[10px] font-semibold ${project.featured ? 'border-white/10 bg-white/5 text-[#C5BDD2]' : 'border-[#E5DDF8] bg-white/60 text-[#756C86]'}`}
                                                >
                                                    {technology}
                                                </span>
                                            )
                                        })}
                                    </div>

                                    <div className="mt-7 flex items-center justify-between">
                                        {project.link ? (
                                            <a
                                                href={project.link}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className={`inline-flex items-center gap-3 text-sm font-bold transition-all duration-300 ${project.featured ? 'text-white hover:text-[#B9A5F2]' : 'text-[#7955D9] hover:text-[#6844C7]'}`}
                                            >
                                                {project.linkText}
                                                <FaArrowUpRightFromSquare className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                                            </a>
                                        ) : (
                                            <span className={`inline-flex items-center gap-3 text-sm font-bold ${project.featured ? 'text-white' : 'text-[#7955D9]'}`}>
                                                {project.linkText}
                                                <FaArrowRight />
                                            </span>
                                        )}

                                        <span className={`text-xs font-semibold ${project.featured ? 'text-[#9489A5]' : 'text-[#A49AAF]'}`}>
                                            BLACKALPHALABS
                                        </span>
                                    </div>
                                </div>
                            </article>
                        )
                    })}
                </div>

                <div className="mt-8 flex flex-col gap-6 rounded-[2rem] bg-[#292044] p-8 sm:p-10 lg:flex-row lg:items-center lg:justify-between lg:p-12">
                    <div className="max-w-2xl">
                        <div className="mb-4 flex items-center gap-3 text-[#B9A5F2]">
                            <FaLayerGroup />
                            <span className="text-xs font-bold uppercase tracking-[0.18em]">
                                The BlackAlphaLabs Ecosystem
                            </span>
                        </div>

                        <h3 className="text-3xl font-bold leading-tight text-white sm:text-4xl">
                            Not just using technology.
                            <span className="block text-[#B9A5F2]">Building it.</span>
                        </h3>

                        <p className="mt-4 text-sm leading-7 text-[#C5BDD2]">
                            Independent products, engineering experiments, and technologies developed with a commitment to original thinking.
                        </p>
                    </div>

                    <a
                        href="/contact"
                        className="group inline-flex shrink-0 items-center justify-center gap-3 self-start rounded-xl bg-white px-7 py-4 text-sm font-bold text-[#7955D9] transition-all duration-300 hover:-translate-y-1 hover:bg-[#F1EDFF] lg:self-center"
                    >
                        Work with us
                        <FaArrowUpRightFromSquare className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </a>
                </div>
            </div>
        </section>
    )
}

export default SelectedProjects