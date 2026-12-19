import React from 'react'
import {
    FaCss3Alt,
    FaReact,
    FaDatabase,
    FaBrain,
    FaServer,
    FaCode,
    FaArrowUpRightFromSquare,
    FaNpm
} from 'react-icons/fa6'

const packages = [
    {
        name: '@jehankandy/jkcss',
        title: 'JKCSS',
        category: 'CSS Framework',
        description: 'A utility-first CSS framework developed to simplify modern web styling. JKCSS provides reusable utility classes and styling tools for building responsive user interfaces.',
        command: 'npm install @jehankandy/jkcss',
        url: 'https://www.npmjs.com/package/@jehankandy/jkcss',
        icon: FaCss3Alt,
        color: '#7955D9',
        features: ['Utility-first CSS', 'Responsive styling', 'Reusable UI styles']
    },
    {
        name: '@jehankandy/react-jkcss',
        title: 'React JKCSS',
        category: 'React Integration',
        description: 'A React-focused package built around the JKCSS ecosystem, bringing JKCSS styling capabilities into React application development.',
        command: 'npm install @jehankandy/react-jkcss',
        url: 'https://www.npmjs.com/package/@jehankandy/react-jkcss',
        icon: FaReact,
        color: '#2497A6',
        features: ['React integration', 'JKCSS ecosystem', 'Frontend development']
    },
    {
        name: 'jkmysql-easy',
        title: 'JK MySQL Easy',
        category: 'Database Utility',
        description: 'A lightweight Node.js package designed to make working with MySQL databases easier through a reusable developer-focused interface.',
        command: 'npm install jkmysql-easy',
        url: 'https://www.npmjs.com/package/jkmysql-easy',
        icon: FaDatabase,
        color: '#D99A36',
        features: ['MySQL support', 'Node.js package', 'Database utilities']
    },
    {
        name: 'jkcss-ai-runtime',
        title: 'JKCSS AI Runtime',
        category: 'AI Development',
        description: 'An AI-focused runtime package in the JKCSS ecosystem, extending the project into AI-assisted development and intelligent styling workflows.',
        command: 'npm install jkcss-ai-runtime',
        url: 'https://www.npmjs.com/package/jkcss-ai-runtime',
        icon: FaBrain,
        color: '#7955D9',
        features: ['AI development', 'JKCSS ecosystem', 'Runtime tooling']
    },
    {
        name: 'coconutdb-v3.0.0',
        title: 'CoconutDB v3',
        category: 'NoSQL Database Engine',
        description: 'A document-oriented NoSQL database engine developed as part of the CoconutDB project. It explores an alternative approach to storing and managing structured application data.',
        command: 'npm install coconutdb-v3.0.0',
        url: 'https://www.npmjs.com/package/coconutdb-v3.0.0',
        icon: FaDatabase,
        color: '#2497A6',
        features: ['NoSQL database', 'Document-oriented storage', 'Database engineering']
    },
    {
        name: '@blackalphalabs/create-nest-app',
        title: 'Create Nest App',
        category: 'Backend Development CLI',
        description: 'A NestJS project generator that applies the reusable BlackAlphaLabs backend architecture. It helps developers create backend foundations with authentication, user management, authorization, audit logging, email, and other common modules.',
        command: 'npx @blackalphalabs/create-nest-app my-project',
        url: 'https://www.npmjs.com/package/@blackalphalabs/create-nest-app',
        icon: FaServer,
        color: '#E45D65',
        features: ['NestJS scaffolding', 'Authentication foundation', 'Modular backend architecture']
    }
]

const Npms = () => {
    return (
        <section className="bg-[#FFFEFC] px-5 py-20 sm:px-8 lg:px-16">
            <div className="mx-auto max-w-7xl">
                <div className="mb-16 max-w-3xl">
                    <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#7955D9]/20 bg-[#F1EDFF] px-4 py-2 text-sm font-semibold text-[#7955D9]">
                        <FaNpm size={17} />
                        NPM Packages
                    </div>

                    <h2 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
                        Open-source tools for
                        <span className="text-[#7955D9]"> developers.</span>
                    </h2>

                    <p className="mt-6 text-base leading-8 text-gray-600 sm:text-lg">
                        A collection of developer tools, frameworks, database technologies,
                        AI runtimes, and backend utilities built through independent
                        software engineering and research.
                    </p>
                </div>

                <div className="space-y-8">
                    {packages.map((item, index) => {
                        const Icon = item.icon

                        return (
                            <article
                                key={item.name}
                                className={`group flex flex-col overflow-hidden rounded-3xl border border-gray-200 bg-white transition-all duration-300 hover:border-[#7955D9]/40 hover:shadow-xl lg:flex-row ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''
                                    }`}
                            >
                                <div className="flex min-h-[280px] items-center justify-center bg-[#F8F6FF] p-10 lg:w-[35%]">
                                    <div
                                        className="flex h-36 w-36 items-center justify-center rounded-[2rem] bg-white shadow-lg transition-transform duration-300 group-hover:scale-105"
                                        style={{ color: item.color }}
                                    >
                                        <Icon size={76} />
                                    </div>
                                </div>

                                <div className="flex flex-1 flex-col justify-center p-7 sm:p-10 lg:p-12">
                                    <div className="mb-4 flex flex-wrap items-center gap-3">
                                        <span
                                            className="rounded-full px-3 py-1.5 text-xs font-semibold"
                                            style={{
                                                backgroundColor: `${item.color}15`,
                                                color: item.color
                                            }}
                                        >
                                            {item.category}
                                        </span>

                                        <span className="text-xs font-medium text-gray-400">
                                            NPM PACKAGE
                                        </span>
                                    </div>

                                    <h3 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                                        {item.title}
                                    </h3>

                                    <p className="mt-2 break-all font-mono text-sm text-gray-400">
                                        {item.name}
                                    </p>

                                    <p className="mt-5 text-sm leading-7 text-gray-600 sm:text-base">
                                        {item.description}
                                    </p>

                                    <div className="mt-6 flex flex-wrap gap-2">
                                        {item.features.map(feature => (
                                            <span
                                                key={feature}
                                                className="rounded-lg bg-gray-100 px-3 py-2 text-xs font-medium text-gray-600"
                                            >
                                                {feature}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
                                        <a
                                            href={item.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#7955D9] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#6844C5]"
                                        >
                                            View on NPM
                                            <FaArrowUpRightFromSquare size={13} />
                                        </a>

                                        <button
                                            type="button"
                                            onClick={() => navigator.clipboard.writeText(item.command)}
                                            className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-700 transition hover:border-[#7955D9] hover:text-[#7955D9]"
                                        >
                                            <FaCode size={14} />
                                            Copy install command
                                        </button>
                                    </div>
                                </div>
                            </article>
                        )
                    })}
                </div>

                <div className="mt-14 flex flex-col items-center justify-between gap-6 rounded-3xl bg-[#F1EDFF] p-8 sm:flex-row sm:p-10">
                    <div>
                        <h3 className="text-xl font-bold text-gray-900">
                            Explore more packages
                        </h3>
                        <p className="mt-2 text-sm leading-6 text-gray-600">
                            Discover more developer tools and open-source packages.
                        </p>
                    </div>

                    <a
                        href="https://www.npmjs.com/~jehankandy?activeTab=packages"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#7955D9] px-6 py-3 font-semibold text-white transition hover:bg-[#6844C5]"
                    >
                        <FaNpm size={20} />
                        Explore NPM Profile
                        <FaArrowUpRightFromSquare size={13} />
                    </a>
                </div>
            </div>
        </section>
    )
}

export default Npms