import React from 'react'
import {
    FaCode,
    FaMicrochip,
    FaBrain,
    FaArrowUpRightFromSquare,
    FaArrowDown,
    FaCheck
} from 'react-icons/fa6'

const releases = [
    {
        version: 'v1.1.0-GGUF',
        title: 'BAL Coder 7B',
        description: 'Merged standalone GGUF distribution of the v1.1.0 fine-tuned model.',
        status: 'CURRENT RELEASE',
        link: 'https://huggingface.co/BlackAlphaLabs/bal-coder-7b-v1.1.0',
        latest: true
    },
    {
        version: 'v1.1.0-LoRA',
        title: 'BAL Coder 7B',
        description: 'Expanded multi-language fine-tuned adapter covering additional programming technologies.',
        status: 'RELEASED',
        link: 'https://huggingface.co/BlackAlphaLabs/bal-coder-7b-v1.1.0',
        latest: false
    },
    {
        version: 'v1.0.0-GGUF',
        title: 'BAL Coder 7B',
        description: 'Initial merged standalone model with GGUF quantization.',
        status: 'RELEASED',
        link: 'https://huggingface.co/BlackAlphaLabs/bal-coder-7b-v1.0.0',
        latest: false
    }
]

const technologies = [
    'JavaScript',
    'TypeScript',
    'NestJS',
    'MERN Stack',
    'Python',
    'PHP',
    'C',
    'C++',
    'Arduino',
    'Kotlin',
    'MongoDB',
    'SQL Concepts'
]

const AboutModel = () => {
    return (
        <>
            <div className="grid gap-12 border-b border-gray-200 pb-24 lg:grid-cols-12 lg:gap-20">
                <div className="lg:col-span-5">
                    <span className="text-sm font-bold tracking-[0.2em] text-[#7955D9]">
                        01 / ABOUT BAL CODER
                    </span>

                    <h2 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-gray-900 md:text-5xl">
                        Engineering Intelligence for
                        <span className="text-[#7955D9]"> Real Development.</span>
                    </h2>
                </div>

                <div className="space-y-6 lg:col-span-7">
                    <p className="text-xl leading-9 text-gray-700">
                        BAL Coder is a multi-language software engineering AI
                        tutor and full-stack coding assistant developed by
                        BlackAlphaLabs.
                    </p>

                    <p className="leading-8 text-gray-600">
                        Designed around practical software development,
                        architectural thinking, multi-language programming,
                        and adaptive software engineering education, BAL Coder
                        explores how specialized AI models can assist developers
                        throughout the engineering process.
                    </p>

                    <p className="leading-8 text-gray-600">
                        The model originates from a QLoRA fine-tuned adapter
                        developed on top of Qwen/Qwen2.5-Coder-7B-Instruct
                        using Unsloth. The v1.1.0 adapter was merged with its
                        compatible base model and converted into a standalone
                        GGUF distribution.
                    </p>

                    <p className="leading-8 text-gray-600">
                        BAL Coder is developed with a practical engineering
                        perspective, informed by the software development
                        experience and independent research behind BlackAlphaLabs.
                    </p>

                    <a
                        href="https://huggingface.co/BlackAlphaLabs/bal-coder-7b-v1.1.0"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-3 pt-2 font-semibold text-[#7955D9] transition hover:gap-5"
                    >
                        Explore BAL Coder <FaArrowUpRightFromSquare />
                    </a>
                </div>
            </div>

            <div>
                <div className="mb-12 max-w-3xl">
                    <span className="text-sm font-bold tracking-[0.2em] text-[#7955D9]">
                        02 / MODEL ARCHITECTURE
                    </span>

                    <h2 className="mt-5 text-3xl font-bold text-gray-900 md:text-4xl">
                        A Standalone AI Model. Ready for Local Inference.
                    </h2>

                    <p className="mt-5 leading-8 text-gray-600">
                        BAL Coder v1.1.0 GGUF is distributed as a merged
                        model rather than a standalone LoRA adapter. Its
                        fine-tuned adapter and compatible Qwen base model
                        are combined before GGUF conversion.
                    </p>
                </div>

                <div className="grid gap-8 lg:grid-cols-2">
                    <div className="rounded-3xl border border-gray-100 bg-white p-7 md:p-9">
                        <h3 className="text-xl font-bold text-gray-900">
                            Model Composition
                        </h3>

                        <p className="mt-2 text-sm text-gray-500">
                            From fine-tuning to standalone distribution.
                        </p>

                        <div className="mt-8 space-y-3">
                            {[
                                'Qwen/Qwen2.5-Coder-7B-Instruct',
                                'BAL Coder 7B v1.1.0 LoRA Adapter',
                                'Merged BAL Coder 7B Model',
                                'GGUF Conversion',
                                'Quantized GGUF Model'
                            ].map((item, index) => (
                                <React.Fragment key={item}>
                                    <div className="rounded-xl border border-gray-100 bg-[#F8F7FC] p-4 text-center">
                                        <p className="text-sm font-semibold text-gray-800">
                                            {item}
                                        </p>
                                    </div>

                                    {index !== 4 && (
                                        <div className="flex justify-center">
                                            <FaArrowDown className="text-[#7955D9]" />
                                        </div>
                                    )}
                                </React.Fragment>
                            ))}
                        </div>
                    </div>

                    <div className="rounded-3xl border border-gray-100 bg-white p-7 md:p-9">
                        <h3 className="text-xl font-bold text-gray-900">
                            Model Specifications
                        </h3>

                        <div className="mt-7 divide-y divide-gray-100">
                            {[
                                ['Organization', 'BlackAlphaLabs'],
                                ['Model', 'BAL Coder 7B'],
                                ['Version', 'v1.1.0'],
                                ['Base Model', 'Qwen2.5-Coder-7B-Instruct'],
                                ['Parameters', '7 Billion'],
                                ['Fine-tuning', 'QLoRA'],
                                ['Framework', 'Unsloth'],
                                ['Distribution', 'Merged Standalone GGUF'],
                                ['Quantization', 'Q4_K_M / Q5_K_M'],
                                ['Inference', 'Ollama / llama.cpp'],
                                ['License', 'Apache License 2.0']
                            ].map(([label, value]) => (
                                <div
                                    key={label}
                                    className="flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-center"
                                >
                                    <span className="text-sm text-gray-500">{label}</span>
                                    <span className="text-sm font-semibold text-gray-900 sm:text-right">{value}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="mt-8 grid gap-5 md:grid-cols-2">
                    <div className="rounded-2xl border border-gray-100 bg-white p-6">
                        <div className="flex items-center gap-3">
                            <FaMicrochip className="text-2xl text-[#7955D9]" />
                            <h3 className="font-bold text-gray-900">Q4_K_M Quantization</h3>
                        </div>

                        <p className="mt-4 text-sm leading-7 text-gray-600">
                            A quantization option intended to reduce storage
                            and memory requirements for local inference.
                        </p>
                    </div>

                    <div className="rounded-2xl border border-gray-100 bg-white p-6">
                        <div className="flex items-center gap-3">
                            <FaBrain className="text-2xl text-[#2497A6]" />
                            <h3 className="font-bold text-gray-900">Q5_K_M Quantization</h3>
                        </div>

                        <p className="mt-4 text-sm leading-7 text-gray-600">
                            A higher-precision quantization option relative
                            to Q4_K_M, with different resource requirements.
                        </p>
                    </div>
                </div>

                <div className="mt-6 rounded-2xl bg-[#F1EDFF] p-6">
                    <div className="flex items-start gap-3">
                        <FaCheck className="mt-1 text-[#7955D9]" />
                        <p className="text-sm leading-7 text-gray-700">
                            The merged GGUF distribution contains its model
                            weights. You do not need to separately download
                            the original Qwen base model or load the original
                            LoRA adapter during inference.
                        </p>
                    </div>
                </div>
            </div>

            <div>
                <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
                    <div>
                        <span className="text-sm font-bold tracking-[0.2em] text-[#7955D9]">
                            03 / MODEL RELEASES
                        </span>

                        <h2 className="mt-5 text-3xl font-bold text-gray-900 md:text-4xl">
                            The Evolution of BAL Coder.
                        </h2>

                        <p className="mt-4 max-w-2xl leading-7 text-gray-600">
                            Explore the published BAL Coder model family
                            and its development across multiple releases.
                        </p>
                    </div>

                    <a
                        href="https://huggingface.co/BlackAlphaLabs"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 font-semibold text-[#7955D9] hover:underline"
                    >
                        All Models <FaArrowUpRightFromSquare />
                    </a>
                </div>

                <div className="grid gap-6 md:grid-cols-3">
                    {releases.map((release) => (
                        <a
                            key={release.version}
                            href={release.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group rounded-2xl border border-gray-200 bg-white p-7 transition hover:-translate-y-1 hover:border-[#7955D9]/40 hover:shadow-xl hover:shadow-[#7955D9]/5"
                        >
                            <div className="flex items-center justify-between">
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F1EDFF] text-xl text-[#7955D9]">
                                    <FaCode />
                                </div>

                                {release.latest && (
                                    <span className="rounded-full bg-[#EAF9F0] px-3 py-1.5 text-xs font-semibold text-green-700">
                                        {release.status}
                                    </span>
                                )}
                            </div>

                            <p className="mt-7 text-xs font-bold tracking-widest text-[#7955D9]">
                                {release.version}
                            </p>

                            <h3 className="mt-2 text-2xl font-bold text-gray-900">
                                {release.title}
                            </h3>

                            <p className="mt-3 text-sm leading-7 text-gray-600">
                                {release.description}
                            </p>

                            <div className="mt-7 flex items-center justify-between border-t border-gray-100 pt-5">
                                <span className="text-sm font-semibold text-gray-700">
                                    View Model
                                </span>
                                <FaArrowUpRightFromSquare className="text-[#7955D9] transition group-hover:translate-x-1" />
                            </div>
                        </a>
                    ))}
                </div>
            </div>

            <div className="grid gap-12 border-y border-gray-200 py-24 lg:grid-cols-12">
                <div className="lg:col-span-4">
                    <span className="text-sm font-bold tracking-[0.2em] text-[#2497A6]">
                        04 / TECHNOLOGY COVERAGE
                    </span>

                    <h2 className="mt-5 text-3xl font-bold leading-tight text-gray-900 md:text-4xl">
                        One Model.
                        <span className="text-[#7955D9]"> Multiple Engineering Stacks.</span>
                    </h2>

                    <p className="mt-5 leading-8 text-gray-600">
                        BAL Coder expands beyond a single programming
                        language, exploring assistance across multiple
                        development environments and technologies.
                    </p>
                </div>

                <div className="lg:col-span-8">
                    <div className="flex flex-wrap gap-3">
                        {technologies.map((technology) => (
                            <span
                                key={technology}
                                className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-700 transition hover:border-[#7955D9] hover:text-[#7955D9]"
                            >
                                {technology}
                            </span>
                        ))}
                    </div>

                    <div className="mt-8 rounded-2xl bg-[#E0F7FA] p-6">
                        <p className="text-sm leading-7 text-gray-700">
                            Technology coverage describes the intended
                            assistance and development scope. It does not
                            guarantee equal specialization or correctness
                            across every framework, library, API, or
                            hardware configuration.
                        </p>
                    </div>
                </div>
            </div>
        </>
    )
}

export default AboutModel