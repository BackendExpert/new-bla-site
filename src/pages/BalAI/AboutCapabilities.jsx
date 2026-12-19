import React from 'react'
import {
    FaLaptopCode,
    FaGraduationCap,
    FaNetworkWired,
    FaBrain,
    FaLightbulb,
    FaTerminal,
    FaCheck
} from 'react-icons/fa6'

const capabilities = [
    {
        icon: <FaLaptopCode />,
        title: 'Multi-Stack Software Engineering',
        description: 'Assistance with backend development, full-stack applications, programming patterns, modular architecture, and framework-oriented implementations.',
        items: [
            'TypeScript and NestJS backend development',
            'JavaScript and MERN full-stack applications',
            'Python programming and services',
            'PHP application development',
            'C, C++, Arduino, and Kotlin programming',
            'Debugging and code walkthroughs'
        ]
    },
    {
        icon: <FaGraduationCap />,
        title: 'Adaptive AI Tutoring',
        description: 'Different response styles designed for developers and learners with different programming and learning requirements.',
        items: [
            'Full Mode: implementation and architecture guidance',
            'Conceptual Mode: explanations without code dumps',
            'Syntax Mode: focused code generation',
            'Step-by-step technical explanations',
            'Practical software engineering guidance'
        ]
    },
    {
        icon: <FaNetworkWired />,
        title: 'Agent and Tool-Calling Ready',
        description: 'Designed for integration into AI-assisted engineering workflows using compatible inference runtimes and external orchestration.',
        items: [
            'ChatML-compatible interaction workflows',
            'Qwen tool-calling workflow compatibility',
            'Repository-context integration possibilities',
            'Retrieval-augmented development workflows',
            'External tool orchestration support'
        ]
    }
]

const modes = [
    {
        name: 'Full Mode',
        identifier: 'default',
        description: 'Implementation guidance with architectural explanations.',
        features: [
            'Complete implementation guidance',
            'Architectural explanations',
            'Structured development approaches',
            'Step-by-step explanations'
        ],
        icon: <FaBrain />,
        color: 'bg-[#F1EDFF] text-[#7955D9]'
    },
    {
        name: 'Conceptual Mode',
        identifier: 'no_code',
        description: 'Understand programming concepts without raw code dumps.',
        features: [
            'Plain-language explanations',
            'Real-world analogies',
            'System flow descriptions',
            'Conceptual architecture guidance'
        ],
        icon: <FaLightbulb />,
        color: 'bg-[#E0F7FA] text-[#2497A6]'
    },
    {
        name: 'Syntax Mode',
        identifier: 'code_only',
        description: 'Focused programming assistance and code generation.',
        features: [
            'Code-focused responses',
            'Relevant syntax and patterns',
            'Concise implementations',
            'Minimal explanations when requested'
        ],
        icon: <FaTerminal />,
        color: 'bg-[#F1EDFF] text-[#7955D9]'
    }
]

const AboutCapabilities = () => {
    return (
        <>
            <div>
                <div className="max-w-3xl">
                    <span className="text-sm font-bold tracking-[0.2em] text-[#7955D9]">
                        05 / AI CAPABILITIES
                    </span>

                    <h2 className="mt-5 text-3xl font-bold text-gray-900 md:text-4xl">
                        More Than Code Generation.
                    </h2>

                    <p className="mt-5 leading-8 text-gray-600">
                        BAL Coder is designed to assist with practical
                        programming tasks, framework-oriented development,
                        debugging, architectural thinking, and software
                        engineering education.
                    </p>
                </div>

                <div className="mt-12 space-y-6">
                    {capabilities.map((capability, index) => (
                        <div
                            key={capability.title}
                            className="grid gap-7 rounded-3xl border border-gray-100 bg-white p-7 md:grid-cols-12 md:p-9"
                        >
                            <div className="md:col-span-5">
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F1EDFF] text-xl text-[#7955D9]">
                                    {capability.icon}
                                </div>

                                <p className="mt-6 text-xs font-bold tracking-widest text-gray-400">
                                    CAPABILITY 0{index + 1}
                                </p>

                                <h3 className="mt-3 text-2xl font-bold text-gray-900">
                                    {capability.title}
                                </h3>

                                <p className="mt-4 text-sm leading-7 text-gray-600">
                                    {capability.description}
                                </p>
                            </div>

                            <div className="space-y-4 md:col-span-7 md:pl-8">
                                {capability.items.map((item) => (
                                    <div key={item} className="flex items-start gap-3">
                                        <FaCheck className="mt-1 shrink-0 text-[#2497A6]" />
                                        <p className="text-sm leading-7 text-gray-600">
                                            {item}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div>
                <div className="max-w-3xl">
                    <span className="text-sm font-bold tracking-[0.2em] text-[#2497A6]">
                        06 / ADAPTIVE TUTORING
                    </span>

                    <h2 className="mt-5 text-3xl font-bold text-gray-900 md:text-4xl">
                        Three Ways to Work with BAL Coder.
                    </h2>

                    <p className="mt-5 leading-8 text-gray-600">
                        Through system prompt instructions, BAL Coder
                        supports different response styles for implementation,
                        conceptual learning, and focused code generation.
                    </p>
                </div>

                <div className="mt-10 grid gap-6 lg:grid-cols-3">
                    {modes.map((mode) => (
                        <div
                            key={mode.identifier}
                            className="rounded-2xl border border-gray-100 bg-white p-7"
                        >
                            <div className={`flex h-12 w-12 items-center justify-center rounded-xl text-xl ${mode.color}`}>
                                {mode.icon}
                            </div>

                            <h3 className="mt-6 text-xl font-bold text-gray-900">
                                {mode.name}
                            </h3>

                            <p className="mt-2 font-mono text-xs text-[#7955D9]">
                                {mode.identifier}
                            </p>

                            <p className="mt-4 text-sm leading-7 text-gray-600">
                                {mode.description}
                            </p>

                            <div className="mt-6 space-y-3">
                                {mode.features.map((feature) => (
                                    <div key={feature} className="flex items-start gap-2">
                                        <FaCheck className="mt-1 shrink-0 text-[#2497A6]" />
                                        <span className="text-sm text-gray-600">{feature}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}

export default AboutCapabilities