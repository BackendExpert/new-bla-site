import React from 'react'
import {
    FaArrowRight,
    FaArrowUpRightFromSquare,
    FaBookOpen,
    FaCode,
    FaLayerGroup,
    FaFlag,
    FaRocket,
    FaBoxesStacked,
    FaGithub,
    FaLightbulb,
    FaCalendarDays,
    FaStar,
    FaEarthAsia,
    FaCircleCheck,
    FaClockRotateLeft
} from 'react-icons/fa6'

import { FaGlobeAsia } from "react-icons/fa";

const JKCSS = () => {
    const features = [
        {
            number: '01',
            title: 'Human-readable Utilities',
            description: 'Human-readable utilities designed for clean and structured UI development.',
            icon: FaCode
        },
        {
            number: '02',
            title: 'Production-ready Architecture',
            description: 'Production-ready architecture built to scale across complex applications.',
            icon: FaLayerGroup
        },
        {
            number: '03',
            title: 'Predictable Layouts',
            description: 'Predictable layouts with minimal conflicts and consistent behavior.',
            icon: FaCircleCheck
        }
    ]

    const capabilities = [
        {
            number: '01',
            title: 'CSS Framework',
            description: 'Utility-first and component-driven architecture for fast, structured UI development.',
            icon: FaCode
        },
        {
            number: '02',
            title: 'Developer Ecosystem',
            description: 'Integrated tooling, packages, and extensions built to enhance productivity.',
            icon: FaBoxesStacked
        },
        {
            number: '03',
            title: 'Open Source',
            description: 'Transparent, community-driven development with public repositories.',
            icon: FaGithub
        },
        {
            number: '04',
            title: 'South Asian Innovation',
            description: 'Engineered in Sri Lanka to contribute to the South Asian technology ecosystem.',
            icon: FaGlobeAsia
        }
    ]

    const statistics = [
        { value: '2022', label: 'Founded' },
        { value: '7+', label: 'Framework Versions' },
        { value: '20+', label: 'Repositories' },
        { value: '100%', label: 'Open Source' }
    ]

    const timeline = [
        {
            version: 'Planning',
            date: 'Dec 2021 → May 2023',
            category: 'Phase',
            title: 'Initial Research & Planning',
            details: [
                'Initial planning, research, and system design exploration.',
                'Focused on defining architecture, core principles, and framework direction.',
                'Foundation phase before the first public release.'
            ]
        },
        {
            version: '6.0.0',
            date: 'May 2024',
            category: 'New Era',
            title: 'Utility-First CSS Architecture',
            details: [
                'Next-generation framework direction.',
                'Focus on speed, clarity, and scalability.'
            ]
        },
        {
            version: 'NPM Ecosystem',
            date: 'May 2024',
            category: 'Distribution',
            title: 'Official Package Expansion',
            details: [
                'Official NPM package expansion.',
                'Package: @jehankandy/jkcss',
                'Scalable ecosystem distribution.'
            ]
        },
        {
            version: '5.1.0',
            date: '8 March 2024',
            category: 'Latest v5',
            title: 'Interface Improvements',
            details: [
                'Improve base interfaces.',
                'Develop site interface.',
                'Updating Button.',
                'Adding Button Groups.'
            ]
        },
        {
            version: '5.0.0',
            date: '25 February 2024',
            category: 'Major Release',
            title: 'Fifth Major Release',
            details: [
                'Vite.js framework integration.',
                'Develop site interface.'
            ]
        },
        {
            version: '5.0.0-beta2',
            date: '24 February 2024',
            category: 'Beta Release',
            title: 'Interface Refinements',
            details: [
                'Improve base interfaces.',
                'Documentation UI improvements.'
            ]
        },
        {
            version: '5.0.0-beta1',
            date: '22 February 2024',
            category: 'Beta Release',
            title: 'Development Preview',
            details: [
                'Improve base interfaces.',
                'Develop site interface.'
            ]
        },
        {
            version: '4.5.0',
            date: '12 February 2024',
            category: 'NPM Update',
            title: 'Styling Improvements',
            details: [
                'NPM package update (10th).',
                'Image alignment.',
                'Spacing system.'
            ]
        },
        {
            version: '4.4.0',
            date: '7 January 2024',
            category: 'NPM Update',
            title: 'Image Styling',
            details: [
                'NPM package update (9th).',
                'Image styling.'
            ]
        },
        {
            version: '4.3.0',
            date: '30 January 2024',
            category: 'Feature Update',
            title: 'Modal Improvements',
            details: [
                'Modal fixes.',
                'Multiple modals support.'
            ]
        },
        {
            version: '4.2.0',
            date: '27 January 2024',
            category: 'Feature Update',
            title: 'Alerts & Interfaces',
            details: [
                'Adding Alerts.',
                'Improved interfaces.'
            ]
        },
        {
            version: '4.1.1',
            date: '27 January 2024',
            category: 'Patch Release',
            title: 'Bug Fixes',
            details: [
                'Bug fixes.',
                'Improved modals UX.'
            ]
        },
        {
            version: '4.1.0',
            date: '25 January 2024',
            category: 'Feature Release',
            title: 'Component Expansion',
            details: [
                'Tables, Forms, and Cards added.'
            ]
        },
        {
            version: '4.0.0',
            date: '24 January 2024',
            category: 'Major Release',
            title: 'Fourth Major Release',
            details: [
                'JavaScript integration.',
                'Modals system.'
            ]
        },
        {
            version: '3.0.1',
            date: '22 January 2024',
            category: 'Patch Release',
            title: 'Responsive Improvements',
            details: [
                'Responsive layouts improvement.'
            ]
        },
        {
            version: '3.0.0',
            date: '16 January 2024',
            category: 'Major Release',
            title: 'Third Major Release',
            details: [
                'Layout system (columns).'
            ]
        },
        {
            version: '2.1.0-beta1',
            date: '04 January 2024',
            category: 'Beta Release',
            title: 'Documentation & Structure',
            details: [
                'Typography documentation update.',
                'Responsive navbar.',
                'Structure improvements.'
            ]
        },
        {
            version: '2.1.0-alpha1',
            date: '02 January 2024',
            category: 'Alpha Release',
            title: 'Display Styles',
            details: [
                'Display styles.',
                'Documentation updates.'
            ]
        },
        {
            version: '2.0.0',
            date: '01 January 2024',
            category: 'Major Release',
            title: 'Typography System',
            details: [
                'Typography system introduced.'
            ]
        },
        {
            version: '1.2.0',
            date: '26 December 2023',
            category: 'Feature Update',
            title: 'Button Improvements',
            details: [
                'Button states.',
                'Button sizes.'
            ]
        },
        {
            version: '1.1.0',
            date: '24 December 2023',
            category: 'Patch Release',
            title: 'Layouts Testing',
            details: [
                'Bug fixes.',
                'Layouts testing.'
            ]
        },
        {
            version: '1.1.0-alpha1',
            date: '12 December 2023',
            category: 'Alpha Release',
            title: 'Component CSS',
            details: [
                'Component CSS start.',
                'Layouts testing.'
            ]
        },
        {
            version: '1.0.1',
            date: '07 December 2023',
            category: 'NPM Release',
            title: 'First NPM Package',
            details: [
                'First NPM package.',
                'CDN preparation.'
            ]
        },
        {
            version: '1.0.1-alpha1',
            date: '31 October 2023',
            category: 'Pre-release',
            title: 'Component System',
            details: [
                'Pre-release testing.',
                'Component system start.'
            ]
        },
        {
            version: '1.0.0',
            date: '21 August 2023',
            category: 'Stable Release',
            title: 'Initial Stable Core',
            details: [
                'Initial stable core.',
                'Domain setup.'
            ]
        },
        {
            version: '1.0.0-beta2',
            date: '11 August 2023',
            category: 'Beta Release',
            title: 'Pre-release Improvements',
            details: [
                'Pre-release improvements.'
            ]
        },
        {
            version: '1.0.0-beta1',
            date: '30 June 2023',
            category: 'Beta Release',
            title: 'Early Beta Stage',
            details: [
                'Early beta stage.'
            ]
        },
        {
            version: '0.2.0',
            date: '04 June 2023',
            category: 'Test Release',
            title: 'Base Interfaces',
            details: [
                'Test release.',
                'Base interfaces.'
            ]
        },
        {
            version: '0.1.1',
            date: '31 May 2023',
            category: 'Pre-release',
            title: 'Initial Improvements',
            details: [
                'Pre-release improvements.'
            ]
        },
        {
            version: '0.1.0',
            date: '18 May 2023',
            category: 'Initial Release',
            title: 'The Beginning',
            details: [
                'Initial release.',
                'Base interfaces.'
            ]
        }
    ]

    return (
        <div className="min-h-screen overflow-hidden bg-[#FCFBFF] text-[#242039]">
            <section className="relative px-6 pb-24 pt-20 sm:px-10 lg:px-16 lg:pb-32 lg:pt-28">
                <div className="pointer-events-none absolute -right-40 -top-40 h-[550px] w-[550px] rounded-full bg-[#EDE6FF] opacity-70 blur-[100px]" />
                <div className="pointer-events-none absolute -bottom-20 -left-40 h-[400px] w-[400px] rounded-full bg-[#DDF7F4] opacity-60 blur-[100px]" />

                <div className="relative mx-auto max-w-7xl">
                    <div className="mb-12 flex flex-wrap items-center gap-3">
                        <span className="inline-flex items-center gap-2 rounded-full border border-[#E5DDF8] bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-[#7955D9]">
                            <FaFlag />
                            Built in Sri Lanka
                        </span>
                        <span className="inline-flex items-center gap-2 rounded-full border border-[#D7ECE9] bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-[#258D83]">
                            <FaGlobeAsia />
                            South Asian Innovation
                        </span>
                        <span className="inline-flex items-center gap-2 rounded-full border border-[#E9E5F1] bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-[#665D79]">
                            <FaCircleCheck />
                            Production Ready
                        </span>
                    </div>

                    <div className="grid items-center gap-16 lg:grid-cols-[1.15fr_0.85fr]">
                        <div>
                            <p className="mb-5 text-sm font-bold uppercase tracking-[0.3em] text-[#8B70D1]">
                                BlackAlphaLabs Framework
                            </p>

                            <h1 className="text-6xl font-black tracking-[-0.07em] text-[#292044] sm:text-7xl lg:text-8xl">
                                JK<span className="text-[#7955D9]">CSS</span>
                                <span className="ml-3 align-top text-2xl font-bold tracking-normal text-[#B5A5D8]">®</span>
                            </h1>

                            <h2 className="mt-7 max-w-2xl text-2xl font-bold leading-snug tracking-tight text-[#44375F] sm:text-3xl">
                                Utility-first CSS framework built for speed and clarity.
                            </h2>

                            <p className="mt-6 max-w-2xl text-base leading-8 text-[#777087] sm:text-lg">
                                A modern framework engineered for predictable layouts, clean semantics, and long-term maintainability. Designed and developed in Sri Lanka, representing South Asian innovation in modern frontend technology.
                            </p>

                            <div className="mt-9 flex flex-wrap gap-4">
                                <a
                                    href="https://jkcss-css-framework.github.io/JKCSS-Framework/site/content/docs/index.html"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-3 rounded-xl bg-[#7955D9] px-7 py-4 text-sm font-bold text-white shadow-lg shadow-[#7955D9]/20 transition hover:-translate-y-1 hover:bg-[#6844C5]"
                                >
                                    Get Started
                                    <FaArrowRight />
                                </a>
                                <a
                                    href="https://jkcss-css-framework.github.io/JKCSS-Framework/site/content/docs/index.html"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-3 rounded-xl border border-[#E5DDF8] bg-white px-7 py-4 text-sm font-bold text-[#574779] transition hover:-translate-y-1 hover:border-[#7955D9] hover:text-[#7955D9]"
                                >
                                    View Documentation
                                    <FaArrowUpRightFromSquare />
                                </a>
                            </div>

                            <div className="mt-12 grid gap-6 sm:grid-cols-3">
                                {features.map((feature) => {
                                    const Icon = feature.icon

                                    return (
                                        <div key={feature.number} className="border-l-2 border-[#DCD0F5] pl-4">
                                            <span className="text-xs font-black tracking-[0.2em] text-[#A18BCF]">
                                                {feature.number}
                                            </span>
                                            <h3 className="mt-3 text-sm font-bold text-[#39304F]">
                                                {feature.title}
                                            </h3>
                                            <p className="mt-2 text-xs leading-6 text-[#898397]">
                                                {feature.description}
                                            </p>
                                        </div>
                                    )
                                })}
                            </div>
                        </div>

                        <div className="relative mx-auto w-full max-w-lg">
                            <div className="absolute -inset-5 rounded-[2.5rem] bg-gradient-to-br from-[#E7DEFF] via-[#F7F4FF] to-[#DDF7F4] blur-xl" />
                            <div className="relative overflow-hidden rounded-[2rem] border border-white bg-white p-7 shadow-[0_30px_100px_rgba(65,45,110,0.12)] sm:p-9">
                                <div className="flex items-center justify-between border-b border-[#F0EDF5] pb-5">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F0EAFF] text-lg font-black text-[#7955D9]">
                                            JK
                                        </div>
                                        <div>
                                            <p className="text-sm font-black text-[#292044]">JKCSS</p>
                                            <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#A49AAF]">
                                                Framework Preview
                                            </p>
                                        </div>
                                    </div>
                                    <span className="rounded-full bg-[#E8F8F3] px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#299477]">
                                        Stable
                                    </span>
                                </div>

                                <div className="py-10">
                                    <div className="mb-7 flex items-center justify-between">
                                        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#A39AAF]">
                                            Utility-first
                                        </span>
                                        <FaCode className="text-xl text-[#A58ADD]" />
                                    </div>

                                    <div className="space-y-3">
                                        <div className="h-3 w-3/4 rounded-full bg-[#E9E2F8]" />
                                        <div className="h-3 w-full rounded-full bg-[#F0EDF5]" />
                                        <div className="h-3 w-2/3 rounded-full bg-[#F0EDF5]" />
                                    </div>

                                    <div className="mt-9 grid grid-cols-2 gap-3">
                                        <div className="rounded-2xl bg-[#F4F0FF] p-5">
                                            <FaLayerGroup className="mb-5 text-2xl text-[#7955D9]" />
                                            <p className="text-sm font-bold text-[#45365F]">Structured</p>
                                            <p className="mt-1 text-xs text-[#958BA8]">Clean architecture</p>
                                        </div>
                                        <div className="rounded-2xl bg-[#EAF8F6] p-5">
                                            <FaRocket className="mb-5 text-2xl text-[#299B91]" />
                                            <p className="text-sm font-bold text-[#345C58]">Efficient</p>
                                            <p className="mt-1 text-xs text-[#83A6A0]">Built for speed</p>
                                        </div>
                                    </div>

                                    <div className="mt-4 rounded-2xl border border-[#EEEAF4] p-5">
                                        <div className="flex items-center justify-between">
                                            <span className="text-xs font-bold text-[#665B78]">Developer Experience</span>
                                            <FaStar className="text-sm text-[#D6A84C]" />
                                        </div>
                                        <div className="mt-4 flex gap-2">
                                            <span className="h-2 flex-1 rounded-full bg-[#7955D9]" />
                                            <span className="h-2 flex-1 rounded-full bg-[#7955D9]" />
                                            <span className="h-2 flex-1 rounded-full bg-[#7955D9]" />
                                            <span className="h-2 flex-1 rounded-full bg-[#DCD3EC]" />
                                            <span className="h-2 flex-1 rounded-full bg-[#DCD3EC]" />
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between border-t border-[#F0EDF5] pt-5">
                                    <span className="text-xs font-semibold text-[#9991A6]">An independent Sri Lankan creation</span>
                                    <span className="text-xl">🇱🇰</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="border-y border-[#EEEAF5] bg-white px-6 py-16 sm:px-10 lg:px-16">
                <div className="mx-auto max-w-7xl">
                    <div className="mb-10">
                        <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#8B70D1]">
                            Framework Overview
                        </p>
                        <h2 className="mt-3 text-3xl font-black tracking-tight text-[#292044] sm:text-4xl">
                            JKCSS Ecosystem
                        </h2>
                        <p className="mt-4 max-w-3xl text-base leading-8 text-[#81798F]">
                            An open-source CSS framework ecosystem originating in Sri Lanka, focused on modern frontend architecture, reusable systems, and scalable UI development workflows for developers across South Asia and beyond.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-8 border-t border-[#EEEAF5] pt-9 lg:grid-cols-4">
                        {statistics.map((stat) => (
                            <div key={stat.label}>
                                <p className="text-4xl font-black tracking-tight text-[#7955D9] sm:text-5xl">
                                    {stat.value}
                                </p>
                                <p className="mt-2 text-xs font-bold uppercase tracking-[0.15em] text-[#91899F]">
                                    {stat.label}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="px-6 py-24 sm:px-10 lg:px-16">
                <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.8fr_1.2fr]">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#8B70D1]">
                            Definition
                        </p>
                        <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight text-[#292044] sm:text-4xl">
                            What is <span className="text-[#7955D9]">JKCSS?</span>
                        </h2>
                        <p className="mt-6 text-base leading-8 text-[#81798F]">
                            JKCSS is a complete frontend system combining a utility-first CSS framework, developer tooling, and ecosystem-level integrations designed to accelerate modern application development.
                        </p>
                        <p className="mt-4 text-base leading-8 text-[#81798F]">
                            Built with a focus on clarity, performance, and long-term maintainability, it provides developers with predictable styling patterns and scalable architecture.
                        </p>
                        <a
                            href="https://jkcss-css-framework.github.io/JKCSS-Framework/site/content/docs/index.html"
                            target="_blank"
                            rel="noreferrer"
                            className="mt-8 inline-flex items-center gap-3 text-sm font-bold text-[#7955D9] transition hover:gap-5"
                        >
                            Explore System
                            <FaArrowRight />
                        </a>
                    </div>

                    <div>
                        <div className="mb-7 flex items-center justify-between">
                            <div>
                                <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#8B70D1]">
                                    Framework Architecture
                                </p>
                                <h3 className="mt-2 text-2xl font-black tracking-tight text-[#292044]">
                                    Core Capabilities
                                </h3>
                            </div>
                            <span className="hidden rounded-full border border-[#E8E0F6] px-4 py-2 text-xs font-bold text-[#7955D9] sm:inline-block">
                                04 Modules
                            </span>
                        </div>

                        <div className="grid gap-3 sm:grid-cols-2">
                            {capabilities.map((item) => {
                                const Icon = item.icon

                                return (
                                    <div
                                        key={item.number}
                                        className="group rounded-2xl border border-[#EEEAF5] bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#D8C9F5] hover:shadow-[0_15px_40px_rgba(65,45,110,0.07)]"
                                    >
                                        <div className="flex items-center justify-between">
                                            <span className="text-xs font-black tracking-[0.2em] text-[#B3A6CC]">
                                                {item.number}
                                            </span>
                                            <Icon className="text-xl text-[#7955D9] transition group-hover:scale-110" />
                                        </div>
                                        <h4 className="mt-7 text-lg font-black text-[#39304F]">
                                            {item.title}
                                        </h4>
                                        <p className="mt-3 text-sm leading-7 text-[#898397]">
                                            {item.description}
                                        </p>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                </div>
            </section>

            <section className="relative overflow-hidden bg-[#292044] px-6 py-24 text-white sm:px-10 lg:px-16">
                <div className="pointer-events-none absolute -right-20 -top-40 h-96 w-96 rounded-full bg-[#7955D9] opacity-20 blur-[100px]" />
                <div className="pointer-events-none absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-[#36A9B5] opacity-10 blur-[100px]" />

                <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_0.8fr]">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#BBA8F0]">
                            Vision
                        </p>
                        <h2 className="mt-5 max-w-2xl text-4xl font-black leading-tight tracking-tight sm:text-5xl">
                            Building the Future of <span className="text-[#BBA8F0]">Frontend Systems</span>
                        </h2>
                        <p className="mt-6 max-w-2xl text-base leading-8 text-[#C4BDD2]">
                            JKCSS continues to evolve as a system-level platform, focusing on performance, developer experience, and scalable architecture. It is not just a framework, but a foundation for building modern software systems.
                        </p>
                        <a
                            href="#jkcss-timeline"
                            className="mt-9 inline-flex items-center gap-3 rounded-xl border border-white/20 px-6 py-4 text-sm font-bold text-white transition hover:border-[#BBA8F0] hover:bg-white/10"
                        >
                            Full Timeline
                            <FaArrowRight />
                        </a>
                    </div>

                    <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-8 backdrop-blur-sm sm:p-10">
                        <div className="flex items-center gap-4">
                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#7955D9] text-2xl">
                                <FaEarthAsia />
                            </div>
                            <div>
                                <p className="text-lg font-black">Made in Sri Lanka</p>
                                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.15em] text-[#BBA8F0]">
                                    South Asian Technology
                                </p>
                            </div>
                        </div>
                        <div className="my-8 h-px bg-white/10" />
                        <p className="text-2xl font-bold leading-relaxed text-white">
                            Creating independent technology. Building regional innovation. Contributing to the global developer ecosystem.
                        </p>
                        <div className="mt-8 flex items-center gap-3 text-sm font-bold text-[#BBA8F0]">
                            <FaFlag />
                            Sri Lanka 🇱🇰
                        </div>
                    </div>
                </div>
            </section>

            <section id="jkcss-timeline" className="px-6 py-24 sm:px-10 lg:px-16">
                <div className="mx-auto max-w-7xl">
                    <div className="mb-16 grid gap-6 lg:grid-cols-[1fr_0.7fr] lg:items-end">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#8B70D1]">
                                <FaClockRotateLeft className="mr-2 inline" />
                                Framework History
                            </p>
                            <h2 className="mt-4 text-4xl font-black tracking-tight text-[#292044] sm:text-5xl">
                                JKCSS Evolution
                            </h2>
                        </div>
                        <p className="max-w-xl text-base leading-8 text-[#81798F]">
                            From early research in Sri Lanka to a developed framework ecosystem, JKCSS has evolved through continuous experimentation, engineering, and system design.
                        </p>
                    </div>

                    <div className="relative">
                        <div className="absolute bottom-0 left-[15px] top-0 w-px bg-[#E5DDF3] sm:left-[23px]" />

                        <div className="space-y-5">
                            {timeline.map((item, index) => (
                                <div key={`${item.version}-${item.date}`} className="relative grid grid-cols-[32px_1fr] gap-5 sm:grid-cols-[48px_1fr] sm:gap-8">
                                    <div className="relative z-10 flex justify-center pt-7">
                                        <div className={`h-3 w-3 rounded-full border-[3px] border-[#FCFBFF] ${index === 0 ? 'bg-[#7955D9] ring-4 ring-[#E8DFFF]' : 'bg-[#B9A6DF]'}`} />
                                    </div>

                                    <div className={`rounded-2xl border p-6 transition sm:p-8 ${index === 0 ? 'border-[#DCCEF8] bg-[#F7F3FF]' : 'border-[#EEEAF5] bg-white hover:border-[#DCCEF8]'}`}>
                                        <div className="flex flex-wrap items-center justify-between gap-3">
                                            <span className={`rounded-lg px-3 py-1.5 text-xs font-black tracking-wide ${index === 0 ? 'bg-[#7955D9] text-white' : 'bg-[#F1EDFA] text-[#7955D9]'}`}>
                                                {item.version}
                                            </span>
                                            <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#928A9F]">
                                                <FaCalendarDays />
                                                {item.date}
                                            </span>
                                        </div>

                                        <div className="mt-5">
                                            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#A18BCF]">
                                                {item.category}
                                            </p>
                                            <h3 className="mt-2 text-lg font-black text-[#39304F] sm:text-xl">
                                                {item.title}
                                            </h3>
                                        </div>

                                        <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                                            {item.details.map((detail, detailIndex) => (
                                                <li key={detailIndex} className="flex items-start gap-3 text-sm leading-6 text-[#81798F]">
                                                    <FaCircleCheck className="mt-1 shrink-0 text-xs text-[#9A80D2]" />
                                                    {detail}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="mt-16 rounded-3xl border border-[#E8E0F6] bg-white p-8 text-center sm:p-12">
                        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F0EAFF] text-2xl text-[#7955D9]">
                            <FaLightbulb />
                        </div>
                        <h3 className="mt-6 text-2xl font-black tracking-tight text-[#292044]">
                            An Ongoing Journey of Innovation
                        </h3>
                        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#81798F]">
                            JKCSS represents an independent software engineering initiative from Sri Lanka, contributing to the growth of South Asia's technology and open-source ecosystem.
                        </p>
                        <a
                            href="https://jkcss-css-framework.github.io/JKCSS-Framework/site/content/docs/index.html"
                            target="_blank"
                            rel="noreferrer"
                            className="mt-8 inline-flex items-center gap-3 rounded-xl bg-[#7955D9] px-7 py-4 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-[#6844C5]"
                        >
                            Explore JKCSS
                            <FaArrowUpRightFromSquare />
                        </a>
                    </div>
                </div>
            </section>

            <footer className="border-t border-[#EEEAF5] bg-white px-6 py-8 sm:px-10 lg:px-16">
                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
                    <div>
                        <p className="text-sm font-black tracking-wide text-[#39304F]">
                            JKCSS <span className="font-medium text-[#A49AAF]">by BlackAlphaLabs</span>
                        </p>
                        <p className="mt-1 text-xs text-[#A49AAF]">
                            An independent framework ecosystem built in Sri Lanka 🇱🇰
                        </p>
                    </div>
                    <a
                        href="https://jkcss-css-framework.github.io/JKCSS-Framework/site/content/docs/index.html"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 text-xs font-bold text-[#7955D9] hover:text-[#5935AC]"
                    >
                        Documentation
                        <FaArrowUpRightFromSquare />
                    </a>
                </div>
            </footer>
        </div>
    )
}

export default JKCSS