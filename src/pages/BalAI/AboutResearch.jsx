import React from 'react'
import {
    FaArrowUpRightFromSquare,
    FaArrowRight,
    FaArrowDown,
    FaTerminal,
    FaServer,
    FaRocket,
    FaCode,
    FaBrain,
    FaFlask,
    FaWandMagicSparkles,
    FaShieldHalved
} from 'react-icons/fa6'

const roadmap = [
    {
        version: 'v1.0.0-beta-lora',
        status: 'Released',
        description: 'Initial JavaScript, TypeScript, NestJS, MERN, and Python foundation.'
    },
    {
        version: 'v1.0.0-GGUF',
        status: 'Released',
        description: 'Merged standalone model distribution with GGUF quantization.'
    },
    {
        version: 'v1.1.0-lora',
        status: 'Released',
        description: 'Expanded programming coverage including PHP, C, C++, Arduino, Kotlin, and Python.'
    },
    {
        version: 'v1.1.0-GGUF',
        status: 'Current',
        description: 'Merged standalone GGUF distribution of the v1.1.0 adapter.'
    },
    {
        version: 'v1.2.0',
        status: 'Planned',
        description: 'Further training, evaluation, and expanded software engineering capabilities.'
    }
]

const researchAreas = [
    {
        icon: <FaCode />,
        title: 'Advanced Coding Models',
        description: 'Further research into code generation, debugging, code understanding, and software engineering assistance.'
    },
    {
        icon: <FaBrain />,
        title: 'Specialized Language Models',
        description: 'Exploring AI models designed for specific technical domains, programming tasks, and knowledge areas.'
    },
    {
        icon: <FaWandMagicSparkles />,
        title: 'AI Development Tools',
        description: 'Building intelligent tools and workflows that integrate AI into practical software development.'
    },
    {
        icon: <FaFlask />,
        title: 'Independent AI Research',
        description: 'Experimenting with model adaptation, evaluation, optimization, and applied AI technologies.'
    }
]

const futureDirections = [
    'Further GGUF optimization for local and VPS deployment',
    'Integration with autonomous tool-calling agents',
    'Live repository inspection',
    'Retrieval-augmented software engineering',
    'Expanded programming language coverage',
    'Improved code evaluation and testing workflows'
]

const responsibleAI = [
    'Review and test generated authentication, database, and security logic before production deployment.',
    'Evaluate generated code against the requirements and architecture of the target application.',
    'Verify library APIs, framework versions, dependencies, and hardware configurations independently.',
    'Generated responses may contain incomplete, incorrect, or unsupported code.',
    'Performance may vary across programming languages and task types.',
    'GGUF quantization can affect precision compared with original model weights.',
    'Inference performance depends on hardware resources and quantization selection.'
]

const AboutResearch = () => {
    return (
        <>
            <div className="grid gap-12 border-y border-gray-200 py-24 lg:grid-cols-2">
                <div>
                    <span className="text-sm font-bold tracking-[0.2em] text-[#7955D9]">
                        07 / LOCAL INFERENCE
                    </span>

                    <h2 className="mt-5 text-3xl font-bold text-gray-900 md:text-4xl">
                        Run AI on Your Own Infrastructure.
                    </h2>

                    <p className="mt-5 leading-8 text-gray-600">
                        BAL Coder GGUF is designed for compatible local
                        and server-side inference environments. Its
                        standalone model distribution removes the need
                        to separately load the original base model.
                    </p>

                    <div className="mt-8 space-y-4">
                        <div className="flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-5">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F1EDFF] text-xl text-[#7955D9]">
                                <FaTerminal />
                            </div>

                            <div>
                                <h3 className="font-bold text-gray-900">Ollama</h3>
                                <p className="mt-1 text-sm text-gray-500">
                                    Local model management and inference.
                                </p>
                            </div>

                            <a
                                href="https://ollama.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="ml-auto text-[#7955D9]"
                            >
                                <FaArrowUpRightFromSquare />
                            </a>
                        </div>

                        <div className="flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-5">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E0F7FA] text-xl text-[#2497A6]">
                                <FaServer />
                            </div>

                            <div>
                                <h3 className="font-bold text-gray-900">llama.cpp</h3>
                                <p className="mt-1 text-sm text-gray-500">
                                    Direct GGUF model inference.
                                </p>
                            </div>

                            <a
                                href="https://github.com/ggml-org/llama.cpp"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="ml-auto text-[#2497A6]"
                            >
                                <FaArrowUpRightFromSquare />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="overflow-hidden rounded-3xl bg-[#171522] p-7 md:p-9">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-xs font-bold tracking-widest text-[#B9A0FF]">
                                OLLAMA QUICKSTART
                            </p>
                            <h3 className="mt-2 text-xl font-bold text-white">
                                Run BAL Coder
                            </h3>
                        </div>

                        <FaTerminal className="text-2xl text-[#B9A0FF]" />
                    </div>

                    <div className="mt-8 space-y-6 font-mono text-sm">
                        <div>
                            <p className="mb-2 text-xs text-gray-500">1. Create Modelfile</p>
                            <div className="rounded-xl bg-white/5 p-4 leading-7 text-gray-300">
                                FROM ./bal-coder-7b-v1.1.0-Q4_K_M.gguf
                                <br />
                                <br />
                                PARAMETER temperature 0.3
                                <br />
                                PARAMETER num_ctx 4096
                            </div>
                        </div>

                        <div>
                            <p className="mb-2 text-xs text-gray-500">2. Create model</p>
                            <div className="rounded-xl bg-white/5 p-4 text-green-300">
                                ollama create bal-coder-7b -f Modelfile
                            </div>
                        </div>

                        <div>
                            <p className="mb-2 text-xs text-gray-500">3. Run model</p>
                            <div className="rounded-xl bg-white/5 p-4 text-green-300">
                                ollama run bal-coder-7b
                            </div>
                        </div>
                    </div>

                    <a
                        href="https://ollama.com/download"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#C5AEFF] hover:underline"
                    >
                        Install Ollama <FaArrowUpRightFromSquare />
                    </a>
                </div>
            </div>

            <div>
                <div className="max-w-3xl">
                    <span className="text-sm font-bold tracking-[0.2em] text-[#2497A6]">
                        08 / DEVELOPMENT ROADMAP
                    </span>

                    <h2 className="mt-5 text-3xl font-bold text-gray-900 md:text-4xl">
                        Continuous Model Development.
                    </h2>

                    <p className="mt-5 leading-8 text-gray-600">
                        The BAL Coder model family is intended to expand
                        through incremental adapter development, further
                        evaluation, and additional software engineering
                        specializations.
                    </p>
                </div>

                <div className="relative mt-12 space-y-5">
                    {roadmap.map((item) => (
                        <div
                            key={item.version}
                            className="grid gap-4 rounded-2xl border border-gray-100 bg-white p-6 md:grid-cols-12 md:items-center"
                        >
                            <div className="md:col-span-3">
                                <p className="font-bold text-gray-900">
                                    {item.version}
                                </p>
                            </div>

                            <div className="md:col-span-2">
                                <span className={`inline-flex rounded-full px-3 py-1.5 text-xs font-semibold ${item.status === 'Current'
                                        ? 'bg-[#EAF9F0] text-green-700'
                                        : item.status === 'Planned'
                                            ? 'bg-[#E0F7FA] text-[#2497A6]'
                                            : 'bg-[#F1EDFF] text-[#7955D9]'
                                    }`}>
                                    {item.status}
                                </span>
                            </div>

                            <div className="md:col-span-7">
                                <p className="text-sm leading-7 text-gray-600">
                                    {item.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                <p className="mt-5 text-sm leading-7 text-gray-500">
                    Planned roadmap items represent development direction
                    and should not be interpreted as released models until
                    the corresponding artifacts are published.
                </p>
            </div>

            <div>
                <div className="max-w-3xl">
                    <span className="text-sm font-bold tracking-[0.2em] text-[#7955D9]">
                        09 / FUTURE AI RESEARCH
                    </span>

                    <h2 className="mt-5 text-3xl font-bold text-gray-900 md:text-4xl">
                        Beyond Coding. Towards a Broader AI Ecosystem.
                    </h2>

                    <p className="mt-5 leading-8 text-gray-600">
                        BAL Coder is the foundation of our current
                        developer-focused AI initiative. Our broader
                        direction is to explore new model generations,
                        specialized language models, and intelligent
                        software development technologies.
                    </p>
                </div>

                <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {researchAreas.map((area, index) => (
                        <div
                            key={area.title}
                            className="rounded-2xl border border-gray-100 bg-white p-6 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-[#7955D9]/5"
                        >
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F1EDFF] text-xl text-[#7955D9]">
                                {area.icon}
                            </div>

                            <p className="mt-5 text-xs font-semibold tracking-widest text-gray-400">
                                0{index + 1}
                            </p>

                            <h3 className="mt-2 text-lg font-bold text-gray-900">
                                {area.title}
                            </h3>

                            <p className="mt-3 text-sm leading-7 text-gray-600">
                                {area.description}
                            </p>
                        </div>
                    ))}
                </div>

                <div className="mt-8 rounded-2xl border border-[#7955D9]/10 bg-[#F1EDFF] p-7">
                    <h3 className="text-xl font-bold text-gray-900">
                        Future Development Direction
                    </h3>

                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                        {futureDirections.map((item) => (
                            <div key={item} className="flex items-start gap-3">
                                <FaArrowRight className="mt-1 shrink-0 text-[#7955D9]" />
                                <p className="text-sm leading-7 text-gray-700">{item}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="grid gap-12 border-y border-gray-200 py-24 lg:grid-cols-2">
                <div>
                    <span className="text-sm font-bold tracking-[0.2em] text-[#2497A6]">
                        10 / RESPONSIBLE AI
                    </span>

                    <h2 className="mt-5 text-3xl font-bold text-gray-900">
                        Engineering Assistance. Human Judgment.
                    </h2>

                    <p className="mt-5 leading-8 text-gray-600">
                        BAL Coder is designed to support software
                        engineering education, code walkthroughs,
                        debugging, and architectural prototyping.
                        It is an engineering assistant, not a
                        replacement for professional engineering
                        judgment.
                    </p>
                </div>

                <div className="space-y-5">
                    {responsibleAI.map((item) => (
                        <div key={item} className="flex items-start gap-3">
                            <FaShieldHalved className="mt-1 shrink-0 text-[#2497A6]" />
                            <p className="text-sm leading-7 text-gray-600">{item}</p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="grid gap-12 lg:grid-cols-2">
                <div>
                    <span className="text-sm font-bold tracking-[0.2em] text-[#7955D9]">
                        11 / LICENSE & ATTRIBUTION
                    </span>

                    <h2 className="mt-5 text-3xl font-bold text-gray-900">
                        Open Model Distribution.
                    </h2>

                    <p className="mt-5 leading-8 text-gray-600">
                        The BAL Coder v1.1.0 GGUF distribution is
                        published under the Apache License 2.0.
                        Its development incorporates a fine-tuned
                        adapter created by BlackAlphaLabs and the
                        Qwen2.5-Coder-7B-Instruct base model.
                    </p>

                    <div className="mt-8 space-y-4">
                        <div className="rounded-2xl border border-gray-100 bg-white p-5">
                            <p className="text-xs font-bold tracking-widest text-gray-400">
                                MODEL DISTRIBUTION
                            </p>
                            <p className="mt-2 font-semibold text-gray-900">
                                Apache License 2.0
                            </p>
                        </div>

                        <div className="rounded-2xl border border-gray-100 bg-white p-5">
                            <p className="text-xs font-bold tracking-widest text-gray-400">
                                FINE-TUNED MODEL
                            </p>
                            <p className="mt-2 font-semibold text-gray-900">
                                BAL Coder 7B v1.1.0
                            </p>
                            <p className="mt-1 text-sm text-gray-500">
                                Developed by BlackAlphaLabs.
                            </p>
                        </div>

                        <div className="rounded-2xl border border-gray-100 bg-white p-5">
                            <p className="text-xs font-bold tracking-widest text-gray-400">
                                ORIGINAL BASE MODEL
                            </p>
                            <p className="mt-2 font-semibold text-gray-900">
                                Qwen/Qwen2.5-Coder-7B-Instruct
                            </p>
                            <a
                                href="https://huggingface.co/Qwen/Qwen2.5-Coder-7B-Instruct"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-[#7955D9]"
                            >
                                View Base Model <FaArrowUpRightFromSquare />
                            </a>
                        </div>
                    </div>
                </div>

                <div>
                    <span className="text-sm font-bold tracking-[0.2em] text-[#2497A6]">
                        12 / DEVELOPER & ORGANIZATION
                    </span>

                    <h2 className="mt-5 text-3xl font-bold text-gray-900">
                        Built Through Engineering Experience.
                    </h2>

                    <p className="mt-5 leading-8 text-gray-600">
                        BAL Coder is developed by Jehan Weerasuriya,
                        Founder of BlackAlphaLabs, bringing practical
                        software development experience and independent
                        research into the development of developer-focused AI.
                    </p>

                    <div className="mt-8 grid grid-cols-2 gap-4">
                        <div className="rounded-2xl bg-[#F1EDFF] p-6">
                            <p className="text-4xl font-bold text-[#7955D9]">6+</p>
                            <p className="mt-2 text-sm font-semibold text-gray-700">
                                Years of Coding Experience
                            </p>
                        </div>

                        <div className="rounded-2xl bg-[#E0F7FA] p-6">
                            <p className="text-4xl font-bold text-[#2497A6]">400+</p>
                            <p className="mt-2 text-sm font-semibold text-gray-700">
                                Repositories
                            </p>
                        </div>
                    </div>

                    <p className="mt-5 text-sm leading-7 text-gray-500">
                        Developer background reflects the experience
                        behind the project and does not represent
                        a claim about the model's training dataset.
                    </p>

                    <div className="mt-8 flex flex-wrap gap-4">
                        <a
                            href="https://huggingface.co/BlackAlphaLabs"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-xl border border-gray-200 px-5 py-3 font-semibold text-gray-800 transition hover:border-[#7955D9] hover:text-[#7955D9]"
                        >
                            <FaBrain /> BlackAlphaLabs
                        </a>

                        <a
                            href="https://huggingface.co/jehanweerasuriya"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-xl bg-[#7955D9] px-5 py-3 font-semibold text-white transition hover:bg-[#6843C5]"
                        >
                            <FaArrowUpRightFromSquare /> Researcher Profile
                        </a>
                    </div>
                </div>
            </div>

            <div className="relative overflow-hidden rounded-[2rem] bg-[#171522] px-7 py-16 md:px-14 md:py-20">
                <div className="pointer-events-none absolute -right-20 -top-40 h-96 w-96 rounded-full bg-[#7955D9] opacity-30 blur-3xl"></div>
                <div className="pointer-events-none absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-[#2497A6] opacity-20 blur-3xl"></div>

                <div className="relative max-w-3xl">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-2xl text-[#C5AEFF]">
                        <FaRocket />
                    </div>

                    <p className="mt-8 text-sm font-bold tracking-[0.2em] text-[#C5AEFF]">
                        THE FUTURE OF BLACKALPHALABS AI
                    </p>

                    <h2 className="mt-5 text-3xl font-bold leading-tight text-white md:text-5xl">
                        Research Today.
                        <span className="text-[#B9A0FF]"> Build What Comes Next.</span>
                    </h2>

                    <p className="mt-7 text-lg leading-8 text-gray-300">
                        BAL Coder is one step in a larger journey
                        towards building intelligent software
                        engineering technologies.
                    </p>

                    <p className="mt-5 leading-8 text-gray-400">
                        Through continued research, experimentation,
                        and engineering, BlackAlphaLabs aims to
                        explore new AI models, intelligent development
                        systems, and practical applications of
                        artificial intelligence.
                    </p>

                    <p className="mt-5 leading-8 text-gray-400">
                        From coding assistants to specialized AI
                        systems, our long-term direction is to
                        develop technologies that help developers
                        understand, create, and build more effectively.
                    </p>

                    <a
                        href="https://huggingface.co/BlackAlphaLabs"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-9 inline-flex items-center gap-3 rounded-xl bg-white px-6 py-4 font-semibold text-[#7955D9] transition hover:bg-[#F1EDFF]"
                    >
                        Explore BlackAlphaLabs AI
                        <FaArrowUpRightFromSquare />
                    </a>
                </div>
            </div>

            <div className="flex flex-col justify-between gap-8 border-t border-gray-200 pt-10 md:flex-row md:items-center">
                <div>
                    <p className="text-sm font-bold tracking-widest text-[#7955D9]">
                        BAL CODER 7B v1.1.0
                    </p>

                    <h2 className="mt-3 text-2xl font-bold text-gray-900">
                        Engineering Intelligence by BlackAlphaLabs.
                    </h2>

                    <p className="mt-3 max-w-2xl leading-7 text-gray-600">
                        Independent research. Practical engineering.
                        Developer-focused artificial intelligence.
                    </p>
                </div>

                <div className="flex flex-wrap gap-4">
                    <a
                        href="https://huggingface.co/BlackAlphaLabs"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl border border-gray-200 px-5 py-3 font-semibold text-gray-800 transition hover:border-[#7955D9] hover:text-[#7955D9]"
                    >
                        Models <FaArrowUpRightFromSquare />
                    </a>

                    <a
                        href="https://huggingface.co/jehanweerasuriya"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl bg-[#7955D9] px-5 py-3 font-semibold text-white transition hover:bg-[#6843C5]"
                    >
                        Researcher <FaArrowRight />
                    </a>
                </div>
            </div>
        </>
    )
}

export default AboutResearch