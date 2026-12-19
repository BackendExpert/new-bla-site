import React from 'react'
import { FaArrowRight, FaGraduationCap, FaCode, FaLightbulb } from 'react-icons/fa6'

const Hero = () => {
    return (
        <section className="relative overflow-hidden bg-[#FFFEFC] px-6 py-24 md:px-12 lg:px-20">
            <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#F1EDFF] blur-3xl opacity-80"></div>
            <div className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-[#E0F7FA] blur-3xl opacity-70"></div>

            <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
                <div>
                    <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#7955D9]/20 bg-[#F1EDFF] px-4 py-2 text-sm font-semibold text-[#7955D9]">
                        <FaGraduationCap />
                        BLACKALPHALABS EDUCATION
                    </div>

                    <h1 className="max-w-2xl text-5xl font-bold leading-tight tracking-tight text-gray-900 md:text-6xl lg:text-7xl">
                        Learn.
                        <span className="text-[#7955D9]"> Build.</span>
                        <br />
                        Innovate.
                    </h1>

                    <p className="mt-7 max-w-xl text-lg leading-8 text-gray-600">
                        Develop real-world technology skills through practical learning,
                        structured education, and hands-on software engineering experiences.
                        Turn your curiosity into knowledge and your ideas into reality.
                    </p>


                    <div className="mt-12 flex flex-wrap gap-8 border-t border-gray-200 pt-8">
                        <div className="flex items-center gap-3">
                            <FaCode className="text-xl text-[#7955D9]" />
                            <span className="text-sm font-medium text-gray-600">Practical Learning</span>
                        </div>

                        <div className="flex items-center gap-3">
                            <FaLightbulb className="text-xl text-[#2497A6]" />
                            <span className="text-sm font-medium text-gray-600">Innovation Driven</span>
                        </div>
                    </div>
                </div>

                <div className="relative">
                    <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-[#F1EDFF] to-[#E0F7FA] blur-2xl opacity-80"></div>

                    <div className="relative overflow-hidden rounded-[2rem] border border-white bg-white p-5 shadow-2xl shadow-[#7955D9]/10">
                        <div className="flex items-center justify-between border-b border-gray-100 pb-5">
                            <div>
                                <p className="text-sm font-semibold text-gray-900">BAL Academy</p>
                                <p className="mt-1 text-xs text-gray-500">Learning beyond boundaries</p>
                            </div>
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F1EDFF] text-xl text-[#7955D9]">
                                <FaGraduationCap />
                            </div>
                        </div>

                        <div className="space-y-4 py-6">
                            <div className="rounded-2xl bg-[#F8F6FF] p-5">
                                <span className="text-xs font-semibold uppercase tracking-wider text-[#7955D9]">
                                    Learning Path
                                </span>
                                <h3 className="mt-2 text-xl font-bold text-gray-900">
                                    Software Development
                                </h3>
                                <p className="mt-2 text-sm leading-6 text-gray-600">
                                    Explore programming, modern frameworks, and software engineering.
                                </p>
                                <div className="mt-5 h-2 overflow-hidden rounded-full bg-[#E5DDFB]">
                                    <div className="h-full w-2/3 rounded-full bg-[#7955D9]"></div>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="rounded-2xl bg-[#EAF9FA] p-5">
                                    <FaCode className="text-2xl text-[#2497A6]" />
                                    <p className="mt-3 font-semibold text-gray-900">Build Skills</p>
                                    <p className="mt-1 text-xs text-gray-600">Learn by doing</p>
                                </div>

                                <div className="rounded-2xl bg-[#F1EDFF] p-5">
                                    <FaLightbulb className="text-2xl text-[#7955D9]" />
                                    <p className="mt-3 font-semibold text-gray-900">Create Ideas</p>
                                    <p className="mt-1 text-xs text-gray-600">Think differently</p>
                                </div>
                            </div>
                        </div>

                        <div className="border-t border-gray-100 pt-5 text-center">
                            <p className="text-xs font-medium tracking-wide text-gray-500">
                                POWERED BY BLACKALPHALABS
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Hero