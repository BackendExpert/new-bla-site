
import React from 'react'
import {
    FaCode,
    FaBoxOpen,
    FaDatabase,
    FaServer,
    FaBookOpen,
    FaMicrochip,
    FaGlobe,
    FaLayerGroup,
    FaArrowUpRightFromSquare,
    FaWandMagicSparkles,
    FaUserTie,
    FaQuoteLeft
} from 'react-icons/fa6'
import CEO from '../../assets/OKCEO.png'

const About = () => {

    const milestones = [
        {
            date: 'MAY 2023',
            title: 'JKCSS Launch',
            description: 'The journey began with the first production release of JKCSS, a modern utility-first CSS framework designed to simplify and accelerate front-end development.',
            icon: FaCode,
            color: 'text-[#7955D9]',
            background: 'bg-[#F1EDFF]'
        },
        {
            date: 'APRIL 2024',
            title: 'NPM Ecosystem Expansion',
            description: 'Released the first collection of NPM packages, helping developers build applications faster with reusable tools, libraries, and engineering utilities.',
            icon: FaBoxOpen,
            color: 'text-[#2497A6]',
            background: 'bg-[#E0F7FA]'
        },
        {
            date: 'NOVEMBER 2024',
            title: 'CoconutDB',
            description: 'Introduced CoconutDB, an independently developed NoSQL document-oriented database initiative focused on lightweight data storage and modern application development.',
            icon: FaDatabase,
            color: 'text-[#7955D9]',
            background: 'bg-[#F1EDFF]'
        },
        {
            date: 'SEPTEMBER 2025',
            title: 'CoconutServeJS',
            description: 'Expanded the ecosystem with CoconutServeJS, a research-focused backend runtime designed to explore secure, scalable, and efficient application development.',
            icon: FaServer,
            color: 'text-[#2497A6]',
            background: 'bg-[#E0F7FA]'
        },
        {
            date: 'JANUARY 2026',
            title: 'Research-Based Innovation',
            description: 'Began dedicated research into next-generation software engineering, AI-assisted development, and modern infrastructure technologies.',
            icon: FaBookOpen,
            color: 'text-[#7955D9]',
            background: 'bg-[#F1EDFF]'
        },
        {
            date: 'MARCH 2026',
            title: 'JKCSS AI Runtime',
            description: 'Introduced AI-powered styling capabilities that enable developers to create interfaces through natural language and intelligent development workflows.',
            icon: FaMicrochip,
            color: 'text-[#2497A6]',
            background: 'bg-[#E0F7FA]'
        },
        {
            date: 'NOVEMBER 2026',
            title: 'Sri Lanka Travel & Information API',
            description: 'Introduced a dedicated travel and information API, expanding the ecosystem into travel technology and developer-accessible data services.',
            icon: FaGlobe,
            color: 'text-[#7955D9]',
            background: 'bg-[#F1EDFF]'
        },
        {
            date: 'DECEMBER 2026',
            title: 'BAL Coder',
            description: 'Introduced BAL Coder 7B, a specialized software engineering language model developed by BlackAlphaLabs to support AI-assisted coding and developer workflows.',
            icon: FaMicrochip,
            color: 'text-[#2497A6]',
            background: 'bg-[#E0F7FA]'
        },
        {
            date: 'FUTURE',
            title: 'AI CSS Framework',
            description: 'Developing a fully AI-native CSS framework that reimagines how interfaces are designed, generated, and optimized through intelligent workflows.',
            icon: FaWandMagicSparkles,
            color: 'text-[#7955D9]',
            background: 'bg-[#F1EDFF]'
        }
    ]

    return (
        <div className="bg-[#FFFEFC] overflow-hidden">
            <section className="relative pt-28 pb-24 px-6">
                <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-[#EDE7FF] blur-[120px] opacity-70 pointer-events-none"></div>
                <div className="absolute bottom-0 -left-32 w-80 h-80 rounded-full bg-[#E0F7FA] blur-[120px] opacity-60 pointer-events-none"></div>

                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="max-w-4xl">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F1EDFF] text-[#7955D9] text-[11px] font-extrabold uppercase tracking-[0.18em] mb-8">
                            <FaLayerGroup />
                            About BlackAlphaLabs
                        </div>

                        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-[#292044] tracking-tight leading-[1.08]">
                            Building the
                            <span className="block text-[#7955D9]">Future</span>
                            of Software Innovation
                        </h1>

                        <p className="text-base sm:text-lg text-[#756C86] leading-8 mt-8 max-w-3xl">
                            BlackAlphaLabs is a software innovation company focused on developing an independent ecosystem of developer-first technologies and software products. Our ecosystem spans South Asia's first utility-first CSS framework, NoSQL database technologies, backend runtimes, APIs, NPM packages, Visual Studio Code extensions, and AI-powered development tools.
                        </p>

                        <p className="text-sm sm:text-base text-[#9489A5] leading-8 mt-5 max-w-3xl">
                            Every product is independently researched, designed, architected, and maintained with a long-term commitment to performance, scalability, reliability, and exceptional developer experience. We transform original engineering ideas and research into practical technologies that developers and businesses can use.
                        </p>
                    </div>
                </div>
            </section>

            <section className="py-20 px-6 border-y border-[#EEE8FF] bg-[#FAF8FF]">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="relative bg-white border border-[#EEE8FF] rounded-3xl p-8 sm:p-10">
                        <div className="w-14 h-14 rounded-2xl bg-[#F1EDFF] text-[#7955D9] flex items-center justify-center mb-7">
                            <FaGlobe size={25} />
                        </div>

                        <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#9270EA] mb-3">
                            Our Vision
                        </p>

                        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#292044]">
                            Developer-First Innovation
                        </h2>

                        <p className="text-sm text-[#9489A5] leading-7 mt-5">
                            BlackAlphaLabs exists to create an independent ecosystem of software technologies that empowers developers through modern engineering, experimentation, and continuous research.
                        </p>
                    </div>

                    <div className="relative bg-white border border-[#EEE8FF] rounded-3xl p-8 sm:p-10">
                        <div className="w-14 h-14 rounded-2xl bg-[#E0F7FA] text-[#2497A6] flex items-center justify-center mb-7">
                            <FaLayerGroup size={25} />
                        </div>

                        <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#2497A6] mb-3">
                            Our Philosophy
                        </p>

                        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#292044]">
                            Products Before Everything
                        </h2>

                        <p className="text-sm text-[#9489A5] leading-7 mt-5">
                            We believe meaningful innovation comes from building original technologies that solve real problems. Our focus is on developing, improving, and delivering software products that create lasting value for developers and businesses.
                        </p>
                    </div>
                </div>
            </section>

            <section className="py-24 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">
                        <div className="relative max-w-md mx-auto w-full">
                            <div className="absolute -top-5 -left-5 w-32 h-32 rounded-3xl border-2 border-[#DCD0FF]"></div>
                            <div className="absolute -bottom-5 -right-5 w-32 h-32 rounded-3xl bg-[#E0F7FA]"></div>

                            <div className="relative z-10 overflow-hidden rounded-3xl border border-[#EEE8FF] bg-[#F1EDFF]">
                                <img
                                    src={CEO}
                                    alt="Jehan Weerasuriya - Founder and CEO of BlackAlphaLabs"
                                    className="w-full aspect-[4/5] object-cover object-center"
                                />
                            </div>

                            <div className="absolute z-20 -bottom-7 left-5 right-5 sm:left-8 sm:right-8 bg-white border border-[#EEE8FF] rounded-2xl p-5 shadow-[0_12px_35px_rgba(41,32,68,0.08)]">
                                <div className="flex items-center gap-3">
                                    <div className="w-11 h-11 rounded-xl bg-[#F1EDFF] text-[#7955D9] flex items-center justify-center shrink-0">
                                        <FaUserTie size={20} />
                                    </div>

                                    <div>
                                        <p className="text-sm font-extrabold text-[#292044]">
                                            Jehan Weerasuriya
                                        </p>
                                        <p className="text-[10px] font-bold text-[#9489A5] uppercase tracking-[0.12em] mt-1">
                                            Founder & CEO
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="pt-8 lg:pt-0">
                            <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#7955D9]">
                                <FaUserTie />
                                Founder & CEO
                            </span>

                            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#292044] tracking-tight leading-[1.1] mt-5">
                                Jehan
                                <span className="block text-[#7955D9]">Weerasuriya</span>
                            </h2>

                            <p className="text-xs sm:text-sm font-bold text-[#9270EA] tracking-wide mt-5">
                                Founder • CEO • Systems Architect • Independent Researcher
                            </p>

                            <div className="w-16 h-1 rounded-full bg-[#7955D9] mt-8 mb-7"></div>

                            <p className="text-sm sm:text-base text-[#756C86] leading-8">
                                Jehan Weerasuriya is the Founder and Chief Executive Officer of BlackAlphaLabs. His work focuses on software architecture, secure backend engineering, developer platforms, artificial intelligence, database technologies, and research-driven software innovation. He founded BlackAlphaLabs with a vision of building an independent ecosystem of technologies rather than operating as a traditional software services company.
                            </p>

                            <p className="text-sm sm:text-base text-[#9489A5] leading-8 mt-5">
                                His research explores secure government digital infrastructure, developer tooling, backend security, AI-assisted software engineering, software education, and modern programming ecosystems. Alongside product development, he actively publishes technical reports and research papers covering software engineering, digital governance, and applied computing.
                            </p>

                            <div className="flex items-start gap-4 p-5 mt-8 rounded-2xl bg-[#F8F5FF] border border-[#EEE8FF]">
                                <FaQuoteLeft className="text-[#9270EA] text-xl shrink-0 mt-1" />
                                <p className="text-sm font-semibold text-[#756C86] leading-7">
                                    Building original technologies through independent research, engineering, and continuous innovation.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-24 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="max-w-2xl mb-20">
                        <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#7955D9]">
                            Our History
                        </span>

                        <h2 className="text-4xl sm:text-5xl font-extrabold text-[#292044] mt-4 tracking-tight">
                            The Journey
                            <span className="text-[#7955D9]"> So Far.</span>
                        </h2>

                        <p className="text-sm sm:text-base text-[#9489A5] leading-7 mt-5">
                            From our first developer tool to an expanding technology ecosystem, every milestone represents another step in our engineering journey.
                        </p>
                    </div>

                    <div className="relative max-w-4xl mx-auto">
                        <div className="absolute left-[23px] sm:left-[31px] top-8 bottom-8 w-px bg-gradient-to-b from-[#9270EA] via-[#DCD0FF] to-[#E0F7FA]"></div>

                        <div className="space-y-12">
                            {milestones.map((item, index) => {
                                const Icon = item.icon

                                return (
                                    <div key={index} className="relative flex gap-6 sm:gap-10">
                                        <div className="relative z-10 shrink-0">
                                            <div className={`w-12 h-12 sm:w-16 sm:h-16 rounded-2xl ${item.background} ${item.color} flex items-center justify-center border-4 border-[#FFFEFC] shadow-sm`}>
                                                <Icon size={22} />
                                            </div>
                                        </div>

                                        <div className="flex-1 pb-2">
                                            <span className="inline-block text-[10px] sm:text-[11px] font-extrabold tracking-[0.18em] text-[#9270EA] mb-3">
                                                {item.date}
                                            </span>

                                            <div className="bg-white border border-[#EEE8FF] rounded-2xl p-6 sm:p-8 hover:border-[#DCD0FF] hover:shadow-[0_12px_35px_rgba(121,85,217,0.07)] transition-all duration-300">
                                                <h3 className="text-lg sm:text-xl font-extrabold text-[#292044]">
                                                    {item.title}
                                                </h3>

                                                <p className="text-sm text-[#9489A5] leading-7 mt-3">
                                                    {item.description}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                </div>
            </section>

            <section className="px-6 pb-24">
                <div className="max-w-7xl mx-auto">
                    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#F1EDFF] via-[#F8F5FF] to-[#EAF8FC] border border-[#EDE7FF] p-8 sm:p-12">
                        <div className="absolute -right-20 -top-24 w-72 h-72 rounded-full border-[35px] border-white/40"></div>

                        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                            <div className="text-center md:text-left">
                                <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#7955D9]">
                                    The journey continues
                                </span>

                                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#292044] mt-4">
                                    Engineering what comes next.
                                </h2>

                                <p className="text-sm text-[#9489A5] leading-7 mt-4 max-w-xl">
                                    Explore the technologies, products, and research emerging from the BlackAlphaLabs ecosystem.
                                </p>
                            </div>

                            <a
                                href="/projects"
                                className="shrink-0 inline-flex items-center gap-3 px-7 py-4 rounded-xl bg-gradient-to-r from-[#7955D9] to-[#9270EA] text-white text-sm font-bold shadow-[0_8px_25px_rgba(121,85,217,0.22)] hover:-translate-y-1 transition-all duration-300"
                            >
                                Explore Our Work
                                <FaArrowUpRightFromSquare size={16} />
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default About
