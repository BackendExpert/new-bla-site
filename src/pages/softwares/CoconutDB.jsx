import React from 'react'
import {
    FaDatabase,
    FaFlag,
    FaCircleCheck,
    FaArrowRight,
    FaArrowUpRightFromSquare,
    FaCode,
    FaLayerGroup,
    FaShieldHalved,
    FaGaugeHigh,
    FaServer,
    FaDesktop,
    FaFolderTree,
    FaArrowsRotate,
    FaCloud,
    FaUsers,
    FaLock,
    FaMagnifyingGlass,
    FaBoxesStacked,
    FaClockRotateLeft,
    FaCalendarDays,
    FaRocket,
    FaLightbulb,
    FaLaptopCode,
    FaTerminal,
    FaHardDrive,
    FaNetworkWired
} from 'react-icons/fa6'

import { FaGlobeAsia } from "react-icons/fa";


const CoconutDB = () => {
    const features = [
        {
            number: '01',
            title: 'Document-centric Storage',
            description: 'Flexible JSON-like document models designed for natural data representation and modern application development.',
            icon: FaDatabase
        },
        {
            number: '02',
            title: 'Production-focused Architecture',
            description: 'An architecture focused on consistency, durability, reliability, and predictable application behavior.',
            icon: FaShieldHalved
        },
        {
            number: '03',
            title: 'Predictable Performance',
            description: 'Designed around optimized data access, indexing capabilities, and efficient query execution.',
            icon: FaGaugeHigh
        }
    ]

    const capabilities = [
        {
            number: '01',
            title: 'Centralized Database',
            description: 'Manage multiple databases through a centralized local workspace independent of individual project structures.',
            icon: FaDatabase
        },
        {
            number: '02',
            title: 'Zero Server Dependency',
            description: 'A lightweight local database architecture without requiring a separately configured database server.',
            icon: FaServer
        },
        {
            number: '03',
            title: 'Desktop Administration',
            description: 'A desktop-based management experience for accessing and managing local database projects.',
            icon: FaDesktop
        },
        {
            number: '04',
            title: 'Real-time Synchronization',
            description: 'File synchronization between connected applications and the desktop management environment.',
            icon: FaArrowsRotate
        },
        {
            number: '05',
            title: 'Lightweight JSON Storage',
            description: 'A straightforward JSON-based storage approach for local applications and development environments.',
            icon: FaFolderTree
        },
        {
            number: '06',
            title: 'Cross-project Accessibility',
            description: 'Access multiple project databases through a shared centralized storage architecture.',
            icon: FaNetworkWired
        },
        {
            number: '07',
            title: 'Integration API',
            description: 'Developer-friendly collection operations designed for straightforward application integration.',
            icon: FaCode
        },
        {
            number: '08',
            title: 'Automatic Persistence',
            description: 'Automatic data persistence to support dependable local application workflows.',
            icon: FaHardDrive
        }
    ]

    const useCases = [
        'Desktop Applications',
        'Local Development Tools',
        'Offline-first Systems',
        'Educational Projects',
        'Small Business Applications',
        'Internal Enterprise Tools',
        'Rapid Prototyping'
    ]

    const roadmap = [
        {
            number: '01',
            title: 'Remote Database Server',
            description: 'Extend CoconutDB beyond local environments.'
        },
        {
            number: '02',
            title: 'Multi-user Support',
            description: 'Enable multiple users to work with shared database environments.'
        },
        {
            number: '03',
            title: 'Authentication & Authorization',
            description: 'Introduce controlled access and identity management.'
        },
        {
            number: '04',
            title: 'Database Backup Management',
            description: 'Provide structured backup and recovery capabilities.'
        },
        {
            number: '05',
            title: 'Query Optimization Engine',
            description: 'Further improve query processing and execution efficiency.'
        },
        {
            number: '06',
            title: 'Migration Tools',
            description: 'Support structured database migration workflows.'
        },
        {
            number: '07',
            title: 'Plugin Ecosystem',
            description: 'Enable extensibility through additional integrations.'
        },
        {
            number: '08',
            title: 'REST API Gateway',
            description: 'Introduce remote application access through an API layer.'
        },
        {
            number: '09',
            title: 'Cloud Synchronization',
            description: 'Connect local database environments with cloud infrastructure.'
        },
        {
            number: '10',
            title: 'Distributed Storage',
            description: 'Explore distributed database storage capabilities.'
        }
    ]

    const releases = [
        {
            version: 'v1.0.0',
            date: '28 November 2024',
            status: 'In Development',
            title: 'Initial Database Release',
            description: 'Initial public release, core CRUD operations, and lightweight database engine.'
        },
        {
            version: 'v2.0.0',
            date: '19 December 2024',
            status: 'In Development',
            title: 'Feature Expansion',
            description: 'Extended querying capabilities and internal performance improvements.'
        },
        {
            version: 'v3.0.0-beta',
            date: '03 June 2025',
            status: 'Beta',
            title: 'Centralized Architecture',
            description: 'Third major release, simplified integration, and refactored database core.'
        }
    ]

    const timeline = [
        {
            phase: 'Initial Development',
            version: 'v1.0.0',
            date: 'Sep – Nov 2024',
            description: 'Core structure, initial testing, and first NPM release.'
        },
        {
            phase: 'Feature Expansion',
            version: 'v2.0.0',
            date: 'Nov – Dec 2024',
            description: 'Advanced features and internal architectural improvements.'
        },
        {
            phase: 'CoconutDB Web Alpha Testing',
            version: 'Web Alpha',
            date: 'Jan – Feb 2025',
            description: 'Temporary browser-based interface for early adopters and real-time interaction.'
        },
        {
            phase: 'Planning & Proposal Drafting',
            version: 'Research',
            date: 'Mar 2025',
            description: 'Research objectives, architectural direction, and project scope finalized.'
        },
        {
            phase: 'Third Major Release',
            version: 'v3.0.0-beta',
            date: 'June 2025',
            description: 'Simplified integration, centralized workspace architecture, and core performance improvements.'
        }
    ]

    const stats = [
        { value: 'v3.0.0', label: 'Architecture Version' },
        { value: '100%', label: 'Local Database Focus' },
        { value: 'MIT', label: 'License' },
        { value: '🇱🇰', label: 'Sri Lankan Innovation' }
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
                            Built in Sri Lanka 🇱🇰
                        </span>
                        <span className="inline-flex items-center gap-2 rounded-full border border-[#D7ECE9] bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-[#258D83]">
                            <FaGlobeAsia />
                            South Asian Innovation
                        </span>
                        <span className="inline-flex items-center gap-2 rounded-full border border-[#E9E5F1] bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-[#665D79]">
                            <FaCircleCheck />
                            Production Focused
                        </span>
                    </div>

                    <div className="grid items-center gap-16 lg:grid-cols-[1.15fr_0.85fr]">
                        <div>
                            <p className="mb-5 text-sm font-bold uppercase tracking-[0.3em] text-[#8B70D1]">
                                BlackAlphaLabs Database
                            </p>

                            <h1 className="text-6xl font-black tracking-[-0.07em] text-[#292044] sm:text-7xl lg:text-8xl">
                                Coconut<span className="text-[#7955D9]">DB</span>
                            </h1>

                            <div className="mt-5 inline-flex flex-wrap items-center gap-2">
                                <span className="rounded-lg bg-[#7955D9] px-3 py-2 text-xs font-black uppercase tracking-wider text-white">
                                    Sri Lanka's First
                                </span>
                                <span className="rounded-lg bg-[#36A9B5] px-3 py-2 text-xs font-black uppercase tracking-wider text-white">
                                    South Asia's First
                                </span>
                                <span className="text-xs font-bold uppercase tracking-wider text-[#7955D9]">
                                    NoSQL Database Innovation 🇱🇰
                                </span>
                            </div>

                            <h2 className="mt-7 max-w-2xl text-2xl font-bold leading-snug tracking-tight text-[#44375F] sm:text-3xl">
                                Document-oriented NoSQL database built for modern applications.
                            </h2>

                            <p className="mt-6 max-w-2xl text-base leading-8 text-[#777087] sm:text-lg">
                                CoconutDB is a database initiative developed in Sri Lanka by BlackAlphaLabs, engineered around scalability, flexibility, and predictable performance. It enables developers to build reliable and efficient data-driven applications through flexible document-oriented storage.
                            </p>

                            <div className="mt-9 flex flex-wrap gap-4">
                                <a
                                    href="#coconutdb-overview"
                                    className="inline-flex items-center gap-3 rounded-xl bg-[#7955D9] px-7 py-4 text-sm font-bold text-white shadow-lg shadow-[#7955D9]/20 transition hover:-translate-y-1 hover:bg-[#6844C5]"
                                >
                                    Explore CoconutDB
                                    <FaArrowRight />
                                </a>
                                <a
                                    href="#coconutdb-architecture"
                                    className="inline-flex items-center gap-3 rounded-xl border border-[#E5DDF8] bg-white px-7 py-4 text-sm font-bold text-[#574779] transition hover:-translate-y-1 hover:border-[#7955D9] hover:text-[#7955D9]"
                                >
                                    View Architecture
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
                                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F0EAFF] text-xl text-[#7955D9]">
                                            <FaDatabase />
                                        </div>
                                        <div>
                                            <p className="text-sm font-black text-[#292044]">CoconutDB</p>
                                            <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#A49AAF]">
                                                Database Engine
                                            </p>
                                        </div>
                                    </div>
                                    <span className="rounded-full bg-[#E8F8F3] px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#299477]">
                                        v3.0.0
                                    </span>
                                </div>

                                <div className="py-9">
                                    <div className="mb-6 flex items-center justify-between">
                                        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#A39AAF]">
                                            Document Architecture
                                        </span>
                                        <FaLayerGroup className="text-xl text-[#A58ADD]" />
                                    </div>

                                    <div className="space-y-3">
                                        <div className="rounded-xl border border-[#E9E2F8] bg-[#F8F5FF] p-4">
                                            <div className="flex items-center gap-3">
                                                <FaDatabase className="text-[#7955D9]" />
                                                <span className="text-xs font-bold text-[#51436C]">Database</span>
                                            </div>
                                            <div className="ml-5 mt-3 space-y-2 border-l border-[#D9CCF2] pl-4">
                                                <div className="flex items-center gap-2 text-xs text-[#81798F]">
                                                    <FaFolderTree className="text-[#A18BCF]" />
                                                    Project A
                                                </div>
                                                <div className="flex items-center gap-2 text-xs text-[#81798F]">
                                                    <FaFolderTree className="text-[#A18BCF]" />
                                                    Project B
                                                </div>
                                                <div className="flex items-center gap-2 text-xs text-[#81798F]">
                                                    <FaFolderTree className="text-[#A18BCF]" />
                                                    Project C
                                                </div>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-2 gap-3">
                                            <div className="rounded-xl bg-[#F0EAFF] p-4">
                                                <FaCode className="mb-4 text-xl text-[#7955D9]" />
                                                <p className="text-xs font-bold text-[#45365F]">Developer API</p>
                                                <p className="mt-1 text-[10px] text-[#958BA8]">Simple integration</p>
                                            </div>
                                            <div className="rounded-xl bg-[#EAF8F6] p-4">
                                                <FaDesktop className="mb-4 text-xl text-[#299B91]" />
                                                <p className="text-xs font-bold text-[#345C58]">Desktop App</p>
                                                <p className="mt-1 text-[10px] text-[#83A6A0]">Local management</p>
                                            </div>
                                        </div>

                                        <div className="rounded-xl border border-[#EEEAF4] p-4">
                                            <div className="flex items-center justify-between">
                                                <span className="text-xs font-bold text-[#665B78]">Centralized Workspace</span>
                                                <FaCircleCheck className="text-[#299B91]" />
                                            </div>
                                            <p className="mt-2 text-[10px] text-[#9991A6]">
                                                One workspace. Multiple projects. Local storage.
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between border-t border-[#F0EDF5] pt-5">
                                    <span className="text-xs font-semibold text-[#9991A6]">
                                        Engineered in Sri Lanka
                                    </span>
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
                            Why CoconutDB
                        </p>
                        <h2 className="mt-3 text-3xl font-black tracking-tight text-[#292044] sm:text-4xl">
                            Built for Real Systems
                        </h2>
                        <p className="mt-4 max-w-3xl text-base leading-8 text-[#81798F]">
                            CoconutDB balances flexibility and control by combining structured validation, scalable architecture, and developer-friendly query patterns. Its architecture is designed to support real-world applications while maintaining predictable behavior and clean data structures.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-8 border-t border-[#EEEAF5] pt-9 lg:grid-cols-4">
                        {stats.map((stat) => (
                            <div key={stat.label}>
                                <p className="text-3xl font-black tracking-tight text-[#7955D9] sm:text-4xl">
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

            <section id="coconutdb-overview" className="px-6 py-24 sm:px-10 lg:px-16">
                <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.8fr_1.2fr]">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#8B70D1]">
                            Built By
                        </p>
                        <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight text-[#292044] sm:text-4xl">
                            Black<span className="text-[#7955D9]">AlphaLabs</span>
                        </h2>
                        <p className="mt-6 text-base leading-8 text-[#81798F]">
                            CoconutDB is developed and maintained by BlackAlphaLabs, a Sri Lankan technology initiative focused on building scalable, reliable, and production-ready infrastructure tools for modern software systems.
                        </p>
                        <p className="mt-4 text-base leading-8 text-[#81798F]">
                            A system-first approach to engineering independent platforms that power next-generation applications, while contributing to the growth of South Asia's software engineering ecosystem.
                        </p>

                        <div className="mt-8 flex items-center gap-3 text-sm font-bold text-[#7955D9]">
                            <FaFlag />
                            Proudly developed in Sri Lanka 🇱🇰
                        </div>
                    </div>

                    <div>
                        <div className="mb-7">
                            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#8B70D1]">
                                Database Architecture
                            </p>
                            <h3 className="mt-2 text-2xl font-black tracking-tight text-[#292044]">
                                Core Capabilities
                            </h3>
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
                                        <h4 className="mt-7 text-base font-black text-[#39304F]">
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

            <section id="coconutdb-architecture" className="relative overflow-hidden bg-[#292044] px-6 py-24 text-white sm:px-10 lg:px-16">
                <div className="pointer-events-none absolute -right-20 -top-40 h-96 w-96 rounded-full bg-[#7955D9] opacity-20 blur-[100px]" />
                <div className="pointer-events-none absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-[#36A9B5] opacity-10 blur-[100px]" />

                <div className="relative mx-auto max-w-7xl">
                    <div className="mb-14">
                        <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#BBA8F0]">
                            CoconutDB v3.0.0
                        </p>
                        <h2 className="mt-5 max-w-3xl text-4xl font-black leading-tight tracking-tight sm:text-5xl">
                            Centralized Local Database Architecture
                        </h2>
                        <p className="mt-6 max-w-3xl text-base leading-8 text-[#C4BDD2]">
                            CoconutDB is a lightweight local database management solution designed for desktop applications, development tools, and standalone software projects. Version 3.0.0 introduces a major architectural redesign, replacing project-level JSON storage with a centralized database workspace.
                        </p>
                    </div>

                    <div className="grid gap-5 lg:grid-cols-2">
                        <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-7 sm:p-9">
                            <div className="flex items-center gap-3">
                                <FaFolderTree className="text-2xl text-[#BBA8F0]" />
                                <h3 className="text-xl font-black">Previous Architecture</h3>
                            </div>

                            <div className="mt-7 rounded-2xl bg-black/20 p-5 font-mono text-sm leading-8 text-[#C4BDD2]">
                                <p>MyProject/</p>
                                <p className="pl-5">├── data.json</p>
                                <p className="pl-5">├── src/</p>
                                <p className="pl-5">└── package.json</p>
                            </div>

                            <ul className="mt-7 space-y-3">
                                {[
                                    'Database inside each project',
                                    'One database per project',
                                    'Manual file management',
                                    'Limited cross-project accessibility'
                                ].map((item) => (
                                    <li key={item} className="flex items-center gap-3 text-sm text-[#C4BDD2]">
                                        <FaCircleCheck className="shrink-0 text-[#BBA8F0]" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="rounded-3xl border border-[#9B82D7]/30 bg-[#7955D9]/10 p-7 sm:p-9">
                            <div className="flex items-center gap-3">
                                <FaDatabase className="text-2xl text-[#BBA8F0]" />
                                <h3 className="text-xl font-black">New Architecture v3.0.0</h3>
                            </div>

                            <div className="mt-7 rounded-2xl border border-white/10 bg-black/20 p-5 font-mono text-sm leading-8 text-[#D9D0EF]">
                                <p>C:\Users\&lt;username&gt;\CoconutDB</p>
                                <p className="pl-5">├── ProjectA</p>
                                <p className="pl-5">├── ProjectB</p>
                                <p className="pl-5">└── ProjectC</p>
                            </div>

                            <ul className="mt-7 space-y-3">
                                {[
                                    'Centralized database storage',
                                    'Independent from project structure',
                                    'Managed through desktop application',
                                    'Consistent database access layer'
                                ].map((item) => (
                                    <li key={item} className="flex items-center gap-3 text-sm text-[#D9D0EF]">
                                        <FaCircleCheck className="shrink-0 text-[#BBA8F0]" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    <div className="mt-8 grid gap-5 md:grid-cols-2">
                        <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-7">
                            <div className="flex items-center gap-3">
                                <FaHardDrive className="text-xl text-[#BBA8F0]" />
                                <h3 className="font-black">Storage Location</h3>
                            </div>
                            <p className="mt-5 break-all rounded-xl bg-black/20 p-4 font-mono text-sm text-[#D9D0EF]">
                                C:\Users\&lt;username&gt;\CoconutDB
                            </p>
                            <p className="mt-4 text-sm leading-7 text-[#C4BDD2]">
                                All databases, collections, metadata, and configuration files are stored within the centralized local workspace.
                            </p>
                        </div>

                        <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-7">
                            <div className="flex items-center gap-3">
                                <FaArrowsRotate className="text-xl text-[#BBA8F0]" />
                                <h3 className="font-black">How It Works</h3>
                            </div>
                            <div className="mt-5 space-y-3">
                                {[
                                    'Applications connect to CoconutDB.',
                                    'Operations are executed by the database engine.',
                                    'Data is stored in the centralized workspace.',
                                    'Desktop reflects changes in real time.',
                                    'Applications and desktop synchronize data.'
                                ].map((item, index) => (
                                    <div key={item} className="flex items-start gap-3 text-sm leading-6 text-[#C4BDD2]">
                                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#7955D9]/40 text-[10px] font-black text-white">
                                            {index + 1}
                                        </span>
                                        {item}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="px-6 py-24 sm:px-10 lg:px-16">
                <div className="mx-auto max-w-7xl">
                    <div className="mb-12">
                        <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#8B70D1]">
                            Engineering Advantages
                        </p>
                        <h2 className="mt-4 text-3xl font-black tracking-tight text-[#292044] sm:text-4xl">
                            Why the Centralized Model?
                        </h2>
                        <p className="mt-4 max-w-3xl text-base leading-8 text-[#81798F]">
                            The v3.0.0 architecture separates database storage from application directories, providing a consistent local database management experience.
                        </p>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {[
                            { title: 'Centralized Access', description: 'Manage databases from one shared workspace.', icon: FaDatabase },
                            { title: 'Better Maintainability', description: 'Keep data independent of project structures.', icon: FaLayerGroup },
                            { title: 'Local Administration', description: 'Manage database environments through desktop tooling.', icon: FaDesktop },
                            { title: 'Rapid Development', description: 'Reduce setup complexity for local projects.', icon: FaRocket },
                            { title: 'Async Operations', description: 'Support asynchronous application workflows.', icon: FaCode },
                            { title: 'Lightweight Storage', description: 'Use a straightforward local JSON storage approach.', icon: FaHardDrive },
                            { title: 'No Server Configuration', description: 'Work without a separately configured database server.', icon: FaServer },
                            { title: 'Cross-project Usage', description: 'Access centralized data from multiple projects.', icon: FaNetworkWired }
                        ].map((item) => {
                            const Icon = item.icon

                            return (
                                <div key={item.title} className="rounded-2xl border border-[#EEEAF5] bg-white p-6 transition hover:-translate-y-1 hover:border-[#D8C9F5] hover:shadow-lg">
                                    <Icon className="text-2xl text-[#7955D9]" />
                                    <h3 className="mt-5 font-black text-[#39304F]">{item.title}</h3>
                                    <p className="mt-2 text-sm leading-7 text-[#898397]">{item.description}</p>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </section>

            <section className="border-y border-[#EEEAF5] bg-white px-6 py-24 sm:px-10 lg:px-16">
                <div className="mx-auto max-w-7xl">
                    <div className="mb-10">
                        <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#8B70D1]">
                            Developer Integration
                        </p>
                        <h2 className="mt-4 text-3xl font-black tracking-tight text-[#292044] sm:text-4xl">
                            NestJS Integration
                        </h2>
                        <p className="mt-4 max-w-3xl text-base leading-8 text-[#81798F]">
                            CoconutDB provides a straightforward collection-based integration pattern for NestJS applications, allowing developers to access database operations through an injectable service.
                        </p>
                    </div>

                    <div className="overflow-hidden rounded-3xl border border-[#EAE5F3] bg-[#292044] shadow-[0_25px_70px_rgba(65,45,110,0.12)]">
                        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
                            <div className="flex items-center gap-3">
                                <FaTerminal className="text-[#BBA8F0]" />
                                <span className="text-xs font-bold text-white">NestJS / TypeScript</span>
                            </div>
                            <span className="rounded-lg bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#BBA8F0]">
                                Example
                            </span>
                        </div>

                        <div className="overflow-x-auto p-6 sm:p-8">
                            <pre className="min-w-[600px] whitespace-pre-wrap font-mono text-xs leading-7 text-[#D9D0EF] sm:text-sm">
                                <code>{`@Global()
@Module({
    providers: [DatabaseService],
    exports: [DatabaseService]
})
export class DatabaseModule {}

@Injectable()
export class DatabaseService {
    private db = new Database("nestjs-testing");

    public users = this.db.collection("users");
    public posts = this.db.collection("posts");
}

@Injectable()
export class UserService {
    constructor(
        private readonly databaseService: DatabaseService
    ) {}

    async createUser(name: string, age: number) {
        return await this.databaseService.users.create({
            name,
            age
        });
    }
}

@Post('/create-user')
createUser(@Body() body) {
    return this.userService.createUser(body.name, body.age);
}`}</code>
                            </pre>
                        </div>
                    </div>
                </div>
            </section>

            <section className="px-6 py-24 sm:px-10 lg:px-16">
                <div className="mx-auto max-w-7xl">
                    <div className="mb-12">
                        <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#8B70D1]">
                            Application Areas
                        </p>
                        <h2 className="mt-4 text-3xl font-black tracking-tight text-[#292044] sm:text-4xl">
                            Designed for Local Applications
                        </h2>
                        <p className="mt-4 max-w-3xl text-base leading-8 text-[#81798F]">
                            CoconutDB's centralized local architecture is intended for applications that benefit from lightweight storage, simple integration, and local database management.
                        </p>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {useCases.map((useCase, index) => (
                            <div key={useCase} className="flex items-center gap-4 rounded-xl border border-[#EEEAF5] bg-white p-5 transition hover:border-[#D8C9F5]">
                                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F1EDFF] text-xs font-black text-[#7955D9]">
                                    {String(index + 1).padStart(2, '0')}
                                </span>
                                <span className="text-sm font-bold text-[#51476A]">{useCase}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="relative overflow-hidden bg-[#292044] px-6 py-24 text-white sm:px-10 lg:px-16">
                <div className="pointer-events-none absolute -right-20 -top-40 h-96 w-96 rounded-full bg-[#7955D9] opacity-20 blur-[100px]" />

                <div className="relative mx-auto max-w-7xl">
                    <div className="mb-12 max-w-3xl">
                        <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#BBA8F0]">
                            Future Roadmap
                        </p>
                        <h2 className="mt-5 text-4xl font-black tracking-tight sm:text-5xl">
                            Where CoconutDB Goes Next
                        </h2>
                        <p className="mt-5 text-base leading-8 text-[#C4BDD2]">
                            The long-term vision is to evolve CoconutDB from a centralized local database solution into a broader database ecosystem with advanced connectivity, administration, and scalability capabilities.
                        </p>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {roadmap.map((item) => (
                            <div key={item.number} className="rounded-2xl border border-white/10 bg-white/[0.06] p-6 transition hover:border-[#BBA8F0]/50 hover:bg-white/[0.09]">
                                <div className="flex items-center justify-between">
                                    <span className="text-xs font-black tracking-[0.2em] text-[#BBA8F0]">{item.number}</span>
                                    <FaArrowRight className="text-sm text-[#BBA8F0]" />
                                </div>
                                <h3 className="mt-6 font-black text-white">{item.title}</h3>
                                <p className="mt-2 text-sm leading-7 text-[#BDB5CC]">{item.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="px-6 py-24 sm:px-10 lg:px-16">
                <div className="mx-auto max-w-7xl">
                    <div className="mb-12">
                        <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#8B70D1]">
                            Version Info
                        </p>
                        <h2 className="mt-4 text-3xl font-black tracking-tight text-[#292044] sm:text-4xl">
                            CoconutDB Releases
                        </h2>
                        <p className="mt-4 max-w-3xl text-base leading-8 text-[#81798F]">
                            CoconutDB has progressed through multiple development stages, introducing new capabilities and architectural improvements with each major version.
                        </p>
                    </div>

                    <div className="overflow-hidden rounded-2xl border border-[#EEEAF5] bg-white">
                        <div className="hidden grid-cols-[0.7fr_1fr_0.8fr_2fr] gap-5 border-b border-[#EEEAF5] bg-[#F8F6FC] px-6 py-5 text-xs font-black uppercase tracking-wider text-[#81798F] md:grid">
                            <span>Version</span>
                            <span>Release Date</span>
                            <span>Status</span>
                            <span>Key Features</span>
                        </div>

                        {releases.map((release) => (
                            <div key={release.version} className="grid gap-3 border-b border-[#EEEAF5] px-6 py-6 last:border-0 md:grid-cols-[0.7fr_1fr_0.8fr_2fr] md:items-center md:gap-5">
                                <div>
                                    <span className="text-sm font-black text-[#7955D9]">{release.version}</span>
                                </div>
                                <p className="text-xs font-semibold text-[#81798F]">{release.date}</p>
                                <div>
                                    <span className={`inline-flex rounded-full px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider ${release.status === 'Beta' ? 'bg-[#FFF4DF] text-[#B17B25]' : 'bg-[#F1EDFF] text-[#7955D9]'}`}>
                                        {release.status}
                                    </span>
                                </div>
                                <div>
                                    <h3 className="text-sm font-black text-[#39304F]">{release.title}</h3>
                                    <p className="mt-1 text-xs leading-6 text-[#898397]">{release.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-6 rounded-2xl border border-[#E8E0F6] bg-[#F7F3FF] p-6">
                        <div className="flex items-start gap-4">
                            <FaLightbulb className="mt-1 shrink-0 text-xl text-[#7955D9]" />
                            <div>
                                <h3 className="font-black text-[#45365F]">CoconutDB Web Alpha</h3>
                                <p className="mt-2 text-sm leading-7 text-[#81798F]">
                                    A browser-based interface was briefly available to early adopters, providing real-time interaction with CoconutDB. Although discontinued, the experience directly influenced architectural decisions in v3.0.0-beta.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="border-y border-[#EEEAF5] bg-white px-6 py-24 sm:px-10 lg:px-16">
                <div className="mx-auto max-w-7xl">
                    <div className="mb-14">
                        <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#8B70D1]">
                            <FaClockRotateLeft className="mr-2 inline" />
                            System Evolution
                        </p>
                        <h2 className="mt-4 text-4xl font-black tracking-tight text-[#292044] sm:text-5xl">
                            Development Timeline
                        </h2>
                        <p className="mt-5 max-w-3xl text-base leading-8 text-[#81798F]">
                            CoconutDB evolves through structured releases and experimental phases, balancing research-driven development with practical system design.
                        </p>
                    </div>

                    <div className="relative">
                        <div className="absolute bottom-0 left-[15px] top-0 w-px bg-[#E5DDF3] sm:left-[23px]" />

                        <div className="space-y-5">
                            {timeline.map((item, index) => (
                                <div key={item.version} className="relative grid grid-cols-[32px_1fr] gap-5 sm:grid-cols-[48px_1fr] sm:gap-8">
                                    <div className="relative z-10 flex justify-center pt-7">
                                        <div className={`h-3 w-3 rounded-full border-[3px] border-white ${index === timeline.length - 1 ? 'bg-[#7955D9] ring-4 ring-[#E8DFFF]' : 'bg-[#B9A6DF]'}`} />
                                    </div>

                                    <div className={`rounded-2xl border p-6 transition sm:p-8 ${index === timeline.length - 1 ? 'border-[#DCCEF8] bg-[#F7F3FF]' : 'border-[#EEEAF5] bg-white hover:border-[#DCCEF8]'}`}>
                                        <div className="flex flex-wrap items-center justify-between gap-3">
                                            <span className="rounded-lg bg-[#F1EDFA] px-3 py-1.5 text-xs font-black text-[#7955D9]">
                                                {item.version}
                                            </span>
                                            <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#928A9F]">
                                                <FaCalendarDays />
                                                {item.date}
                                            </span>
                                        </div>
                                        <p className="mt-5 text-[10px] font-black uppercase tracking-[0.2em] text-[#A18BCF]">
                                            Development Phase
                                        </p>
                                        <h3 className="mt-2 text-lg font-black text-[#39304F] sm:text-xl">
                                            {item.phase}
                                        </h3>
                                        <p className="mt-3 text-sm leading-7 text-[#81798F]">
                                            {item.description}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section className="px-6 py-24 sm:px-10 lg:px-16">
                <div className="mx-auto max-w-7xl">
                    <div className="rounded-3xl border border-[#E8E0F6] bg-white p-8 text-center sm:p-14">
                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F0EAFF] text-2xl text-[#7955D9]">
                            <FaDatabase />
                        </div>

                        <p className="mt-7 text-xs font-bold uppercase tracking-[0.25em] text-[#8B70D1]">
                            Continuous Evolution
                        </p>

                        <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-black leading-tight tracking-tight text-[#292044] sm:text-4xl">
                            Engineering an Independent Database Ecosystem
                        </h2>

                        <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-[#81798F]">
                            These development stages reinforce CoconutDB as a continuously evolving, regionally driven NoSQL system. Each phase moves closer to practical application requirements through improvements in architecture, usability, and integration.
                        </p>

                        <div className="mt-9 flex flex-wrap justify-center gap-3">
                            <span className="rounded-full bg-[#F1EDFF] px-4 py-2 text-xs font-bold text-[#7955D9]">
                                Version v3.0.0
                            </span>
                            <span className="rounded-full bg-[#EAF8F6] px-4 py-2 text-xs font-bold text-[#258D83]">
                                Centralized Workspace
                            </span>
                            <span className="rounded-full bg-[#F7F1E6] px-4 py-2 text-xs font-bold text-[#A17A37]">
                                MIT License
                            </span>
                        </div>

                        <div className="mt-9 flex items-center justify-center gap-3 text-sm font-bold text-[#7955D9]">
                            <FaFlag />
                            Built in Sri Lanka. Contributing to South Asia. 🇱🇰
                        </div>
                    </div>
                </div>
            </section>

            <footer className="border-t border-[#EEEAF5] bg-white px-6 py-8 sm:px-10 lg:px-16">
                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
                    <div>
                        <p className="text-sm font-black tracking-wide text-[#39304F]">
                            CoconutDB <span className="font-medium text-[#A49AAF]">by BlackAlphaLabs</span>
                        </p>
                        <p className="mt-1 text-xs text-[#A49AAF]">
                            An independent NoSQL database initiative from Sri Lanka 🇱🇰
                        </p>
                    </div>

                    <div className="flex items-center gap-2 text-xs font-bold text-[#7955D9]">
                        <FaDatabase />
                        Centralized Local Database Architecture
                    </div>
                </div>
            </footer>
        </div>
    )
}

export default CoconutDB