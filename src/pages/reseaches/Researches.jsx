import React from 'react'
import {
    FaArrowUpRightFromSquare,
    FaBookOpen,
    FaGraduationCap,
    FaCar,
    FaCode,
    FaBolt,
    FaDatabase,
    FaShieldHalved,
    FaRoad,
    FaLaptopCode,
    FaUsers,
    FaBrain,
    FaNetworkWired,
    FaServer,
    FaMicroscope,
    FaFlask,
    FaLightbulb,
    FaGlobe,
    FaFileLines,
    FaBullseye,
    FaCircleCheck
} from 'react-icons/fa6'


 
const researches = [
    {
        title: 'National IT Education and Software Engineering Competency Reform Proposal',
        subtitle: 'A Strategic Framework for Addressing the Education–Industry Skills Gap in Sri Lanka',
        category: 'National Education Reform',
        date: 'November 2026',
        icon: FaGraduationCap,
        description: 'This research proposes a strategic national framework to address the growing disconnect between formal IT education and the practical competencies expected by the software engineering industry in Sri Lanka. It examines how existing educational pathways can be strengthened to produce graduates with stronger technical knowledge, practical engineering experience, and professional readiness.',
        details: [
            'Examines the structural gap between academic qualifications and industry-required software engineering competencies.',
            'Proposes stronger alignment between school-level ICT education, higher education, technical and vocational education, and industry expectations.',
            'Emphasizes practical software development, engineering problem-solving, system architecture, and professional technical capabilities.',
            'Explores competency-oriented education pathways that move beyond examination-focused academic progression.',
            'Presents a strategic direction for strengthening the long-term national software engineering workforce.'
        ],
        contribution: 'A strategic framework for connecting IT education, practical engineering competencies, and national software industry requirements.',
        link: 'https://www.researchgate.net/publication/417751042_National_IT_Education_and_Software_Engineering_Competency_Reform_Proposal_A_Strategic_Framework_for_Addressing_the_Education-Industry_Skills_Gap_in_Sri_Lanka'
    },
    {
        title: 'Supplementary Technical Proposal to the National Driver Point Accountability System',
        subtitle: 'A Phased Digital Evidence and Intelligent Traffic Enforcement Framework for Sri Lanka',
        category: 'Digital Governance & Transportation',
        date: 'November 2026',
        icon: FaCar,
        description: 'This supplementary technical proposal explores how the National Driver Point Accountability System (NDPAS) can be supported through a modern digital evidence and intelligent traffic enforcement infrastructure. It focuses on connecting technology-driven traffic monitoring, digital evidence collection, and administrative enforcement processes within a phased national implementation strategy.',
        details: [
            'Explores intelligent CCTV integration and digital evidence collection for traffic enforcement.',
            'Proposes technology-supported identification and documentation of traffic violations.',
            'Examines mobile CCTV capabilities and their potential role in extending enforcement coverage.',
            'Considers digital evidence management, verification, and administrative processing workflows.',
            'Introduces a phased technical implementation approach to support operational readiness and national scalability.'
        ],
        contribution: 'A supplementary technical architecture for strengthening digital evidence, intelligent enforcement, and the proposed NDPAS implementation.',
        link: 'https://www.researchgate.net/publication/417378470_Supplementary_Technical_Proposal_to_the_National_Driver_Point_Accountability_System_NDPAS_A_Phased_Digital_Evidence_and_Intelligent_Traffic_Enforcement_Framework_for_Sri_Lanka_Point_Accountability_Sys'
    },
    {
        title: 'Interactive Software Engineering Competency Assessment (ISECA)',
        subtitle: 'A Scenario-Driven Assessment Framework for Addressing Graduate Skill Mismatch in Sri Lanka',
        category: 'Software Engineering & Assessment',
        date: 'September 2026',
        icon: FaLaptopCode,
        description: 'ISECA introduces a scenario-driven software engineering competency assessment model designed to evaluate what candidates can actually do rather than relying exclusively on traditional examinations or theoretical knowledge. The framework explores realistic engineering scenarios where candidates demonstrate their technical decisions, problem-solving abilities, and practical software development competencies.',
        details: [
            'Uses realistic software engineering scenarios to assess practical technical capabilities.',
            'Explores competency-specific assessment pathways across frontend, backend, full-stack, AI, DevOps, cloud, cybersecurity, and database engineering.',
            'Focuses on technical decision-making, debugging, implementation, and problem-solving.',
            'Aims to identify differences between academic qualifications and demonstrated engineering ability.',
            'Provides a proposed assessment direction for improving graduate employability and industry readiness.'
        ],
        contribution: 'A scenario-driven assessment framework for evaluating practical software engineering competencies and identifying graduate skill gaps.',
        link: 'https://www.researchgate.net/publication/414988457_Interactive_Software_Engineering_Competency_Assessment_ISECA_A_Scenario-Driven_Assessment_Framework_for_Addressing_Graduate_Skill_Mismatch_in_Sri_Lanka'
    },
    {
        title: 'National Driver Point Accountability System (NDPAS)',
        subtitle: 'A Behavioral Enforcement Model for Reckless Driving Reduction in Sri Lanka',
        category: 'Transportation & Public Policy',
        date: 'March 2026',
        icon: FaRoad,
        description: 'This research proposes a behavioral accountability model for addressing reckless driving and repeated traffic violations in Sri Lanka. Rather than depending entirely on conventional fines and isolated enforcement actions, the proposed system introduces a driver accountability mechanism that considers accumulated driving behavior and encourages safer road practices.',
        details: [
            'Introduces a Dynamic Behavioral Score concept for representing driver behavior over time.',
            'Explores a driver point accountability mechanism for repeated traffic violations.',
            'Considers zone-sensitive enforcement and different road safety contexts.',
            'Examines the use of behavioral economics and incentive-based mechanisms to encourage responsible driving.',
            'Proposes an accountability-oriented approach intended to support long-term improvements in road safety.'
        ],
        contribution: 'A behavioral enforcement model that connects driving history, accountability, and incentives to encourage safer driving practices.',
        link: 'https://www.researchgate.net/publication/402651494_National_Driver_Point_Accountability_System_NDPAS_A_Behavioral_Enforcement_Model_for_Reckless_Driving_Reduction_in_Sri_Lanka'
    },
    {
        title: 'IT Higher Education Reform in Sri Lanka',
        subtitle: 'A Practice-Oriented Bachelor of Technology (Honours) in Applied Software Engineering',
        category: 'Higher Education Reform',
        date: 'March 2026',
        icon: FaGraduationCap,
        description: 'This proposal explores a practice-oriented undergraduate degree model designed to strengthen the connection between higher education and professional software engineering. It focuses on developing graduates through applied technical learning, engineering projects, system development, and practical exposure to the challenges encountered in real software development environments.',
        details: [
            'Proposes a Bachelor of Technology (Honours) pathway focused on Applied Software Engineering.',
            'Emphasizes practical software development alongside the theoretical foundations of computing.',
            'Explores engineering-focused learning through projects, implementation, and technical problem-solving.',
            'Aims to improve graduate readiness for professional software engineering roles.',
            'Considers stronger alignment between university curricula and the evolving requirements of the software industry.'
        ],
        contribution: 'A proposed practice-oriented higher education pathway focused on applied software engineering competencies and professional readiness.',
        link: 'https://www.researchgate.net/publication/401923274_IT_Higher_Education_Reform_in_Sri_Lanka_A_Practice-Oriented_Bachelor_of_Technology_Honours_in_Applied_Software_Engineering'
    },
    {
        title: 'Regional Administrative Citizen Data API Infrastructure (RACD API)',
        subtitle: 'A Pilot Implementation toward Secure National Government API Architecture',
        category: 'Government Technology & API Infrastructure',
        date: 'March 2026',
        icon: FaDatabase,
        description: 'This research presents a pilot API infrastructure concept for enabling structured and secure access to regional administrative and citizen data. It explores how government information systems can communicate through standardized APIs while maintaining controlled access, data consistency, and appropriate security boundaries. The proposal also considers how a regional implementation could contribute to a broader national government API architecture.',
        details: [
            'Explores API-based integration of regional administrative and citizen information systems.',
            'Considers structured data access and standardized API communication.',
            'Examines role-based access control and controlled information sharing.',
            'Focuses on secure API architecture and administrative data management.',
            'Positions the regional pilot as a potential foundation for wider national government API interoperability.'
        ],
        contribution: 'A regional pilot architecture exploring secure citizen data access and interoperability as part of a wider government API ecosystem.',
        link: 'https://www.researchgate.net/publication/401649104_Regional_Administrative_Citizen_Data_API_Infrastructure_RACD_API_A_Pilot_Implementation_toward_Secure_National_Government_API_SNGAPI_Architecture'
    },
    {
        title: 'Rotational Codebase Adoption Framework (RCAF)',
        subtitle: 'A Technical Pedagogical Model for Industry Stress Simulation and National Infrastructure Readiness',
        category: 'Software Engineering Education',
        date: 'February 2026',
        icon: FaCode,
        description: 'RCAF introduces a practical software engineering education model based on structured codebase adoption and rotational ownership. Instead of allowing students to work exclusively on isolated projects they create themselves, the framework explores how engineers can inherit existing repositories, understand unfamiliar architectures, and continue development under realistic engineering constraints.',
        details: [
            'Introduces rotational codebase ownership and structured repository handover.',
            'Emphasizes the ability to understand unfamiliar codebases and existing system architectures.',
            'Explores documentation, technical communication, and knowledge transfer as engineering competencies.',
            'Simulates industry-related constraints involving time, collaboration, and software continuity.',
            'Aims to improve readiness for real development teams where engineers frequently maintain and extend existing systems.'
        ],
        contribution: 'A technical and pedagogical framework for developing codebase adoption, repository understanding, and collaborative engineering readiness.',
        link: 'https://www.researchgate.net/publication/401131873_Rotational_Codebase_Adoption_Framework_RCAF_A_Technical_Pedagogical_Model_for_Industry_Stress_Simulation_and_National_Infrastructure_Readiness'
    },
    {
        title: 'Energy Transition Pathways for Cooking in Sri Lanka',
        subtitle: 'From LPG Dependence to Solar-Electric Ecosystems',
        category: 'Energy & Sustainability',
        date: 'February 2026',
        icon: FaBolt,
        description: 'This research examines potential pathways for transforming household cooking energy in Sri Lanka from dependence on imported liquefied petroleum gas toward renewable electricity-based alternatives. It explores the relationship between household energy consumption, solar power generation, electricity infrastructure, and the long-term development of more sustainable cooking ecosystems.',
        details: [
            'Examines household cooking energy dependence on imported LPG.',
            'Explores solar-electric cooking as a potential alternative energy pathway.',
            'Considers the relationship between renewable energy generation and household electricity demand.',
            'Discusses infrastructure and economic considerations associated with energy transition.',
            'Presents a phased transition concept for moving toward more sustainable household cooking systems.'
        ],
        contribution: 'A proposed energy transition pathway connecting renewable electricity, household cooking, and long-term energy sustainability in Sri Lanka.',
        link: 'https://www.researchgate.net/publication/401009820_Energy_Transition_Pathways_for_Cooking_in_Sri_Lanka_From_LPG_Dependence_to_Solar-Electric_Ecosystems'
    },
    {
        title: 'Designing a Secure National Government API Infrastructure (SNGAPI)',
        subtitle: 'For Digital Public Services in Sri Lanka',
        category: 'Digital Government & Cybersecurity',
        date: 'February 2026',
        icon: FaShieldHalved,
        description: 'This research proposes a secure national API infrastructure to improve interoperability between government digital services. It explores how independently operated government systems could exchange information through a governed API ecosystem while maintaining identity verification, authorization, security policies, and accountability across participating institutions.',
        details: [
            'Proposes a national API architecture for connecting government digital services.',
            'Explores federated identity management and standardized authentication approaches.',
            'Considers OAuth 2.0 and OpenID Connect for identity and authorization workflows.',
            'Examines policy-based access control, audit logging, and security governance.',
            'Explores Zero Trust-aligned principles for protecting information exchanged across public digital services.'
        ],
        contribution: 'A proposed national architecture for secure API interoperability, identity management, and governed digital public services.',
        link: 'https://www.researchgate.net/publication/400935716_Designing_a_Secure_National_Government_API_Infrastructure_SNGAPI_for_Digital_Public_Services_in_Sri_Lanka'
    },
    {
        title: 'Exam-Oriented Education and Graduate Skill Mismatch in Sri Lanka',
        subtitle: 'A Structural Analysis of the Secondary-to-IT Employment Pipeline',
        category: 'Education Policy & Workforce Development',
        date: 'February 2026',
        icon: FaUsers,
        description: 'This research examines how an education system heavily influenced by examination-based progression can contribute to a mismatch between academic achievement and practical workplace competencies. It explores the transition from secondary education into IT-related higher education and employment, highlighting the importance of practical capabilities, technical exposure, and industry-aligned learning.',
        details: [
            'Examines the relationship between examination-oriented education and practical IT competencies.',
            'Explores the transition from secondary education to higher education and IT employment.',
            'Considers how academic achievement and professional technical readiness can differ.',
            'Highlights the importance of practical learning, applied problem-solving, and industry exposure.',
            'Identifies opportunities for improving alignment between educational outcomes and workforce requirements.'
        ],
        contribution: 'A structural examination of the education-to-employment pipeline and the challenges associated with graduate skill mismatch in Sri Lanka.',
        link: 'https://www.researchgate.net/publication/400818609_Exam-Oriented_Education_and_Graduate_Skill_Mismatch_in_Sri_Lanka'
    }
]

const Researches = () => {
    return (
        <section className="bg-[#FFFEFC] px-5 py-20 sm:px-8 lg:px-16">
            <div className="mx-auto max-w-7xl">
                <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
                    <div className="max-w-3xl">
                        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#7955D9]/15 bg-[#F1EDFF] px-4 py-2">
                            <FaBookOpen className="text-sm text-[#7955D9]" />
                            <span className="text-xs font-semibold tracking-wide text-[#7955D9]">
                                Research Publications
                            </span>
                        </div>

                        <h2 className="text-4xl font-bold tracking-tight text-[#17151D] sm:text-5xl">
                            Research & <span className="text-[#7955D9]">Publications</span>
                        </h2>

                        <p className="mt-5 text-base leading-8 text-[#686570]">
                            Independent research, national technical proposals, and conceptual frameworks exploring software engineering, education reform, digital governance, public infrastructure, and sustainable technology.
                        </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-3 rounded-2xl border border-[#EAE7EE] bg-white px-5 py-4">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F1EDFF] text-[#7955D9]">
                            <FaFileLines className="text-lg" />
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-[#28252F]">
                                {researches.length}
                            </p>
                            <p className="text-xs text-[#898590]">
                                Research Publications
                            </p>
                        </div>
                    </div>
                </div>

                <div className="space-y-8">
                    {researches.map((research, index) => {
                        const Icon = research.icon
                        const reverse = index % 2 !== 0

                        return (
                            <article
                                key={research.title}
                                className={`group flex flex-col overflow-hidden rounded-3xl border border-[#EAE7EE] bg-white transition duration-300 hover:border-[#7955D9]/40 hover:shadow-[0_18px_50px_rgba(40,30,70,0.07)] lg:flex-row ${reverse ? 'lg:flex-row-reverse' : ''
                                    }`}
                            >
                                <div className="relative flex min-h-[260px] flex-col justify-between overflow-hidden bg-[#201B2B] p-7 sm:p-9 lg:w-[30%]">
                                    <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-[#B8A4F4]/10" />
                                    <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full border border-[#B8A4F4]/10" />

                                    <div className="relative flex items-center justify-between">
                                        <span className="text-xs font-bold tracking-[0.2em] text-white/40">
                                            RESEARCH / {String(index + 1).padStart(2, '0')}
                                        </span>
                                        <FaArrowUpRightFromSquare className="text-sm text-white/30 transition group-hover:text-[#B8A4F4]" />
                                    </div>

                                    <div className="relative my-10">
                                        <div className="flex h-20 w-20 items-center justify-center rounded-3xl border border-[#B8A4F4]/20 bg-[#7955D9]/15 text-[#B8A4F4] transition duration-300 group-hover:scale-105 group-hover:bg-[#7955D9]/25">
                                            <Icon className="text-4xl" />
                                        </div>

                                        <p className="mt-7 max-w-xs text-xl font-bold leading-8 text-white">
                                            {research.category}
                                        </p>

                                        <p className="mt-3 text-xs font-medium tracking-wide text-white/40">
                                            {research.date}
                                        </p>
                                    </div>

                                    <div className="relative flex items-center gap-2 border-t border-white/10 pt-5">
                                        <FaMicroscope className="text-sm text-[#65C5CE]" />
                                        <span className="text-[10px] font-semibold uppercase tracking-[0.15em] text-white/50">
                                            Independent Research
                                        </span>
                                    </div>
                                </div>

                                <div className="flex flex-1 flex-col p-7 sm:p-9 lg:w-[70%]">
                                    <div className="flex flex-wrap items-center gap-3">
                                        <span className="rounded-full bg-[#F1EDFF] px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#7955D9]">
                                            Research Publication
                                        </span>
                                        <span className="text-xs text-[#96919C]">
                                            {research.date}
                                        </span>
                                    </div>

                                    <h3 className="mt-5 text-2xl font-bold leading-tight text-[#28252F] transition group-hover:text-[#7955D9] sm:text-3xl">
                                        {research.title}
                                    </h3>

                                    <p className="mt-3 text-sm font-semibold leading-7 text-[#7955D9]">
                                        {research.subtitle}
                                    </p>

                                    <p className="mt-5 text-sm leading-8 text-[#77737E]">
                                        {research.description}
                                    </p>

                                    <div className="mt-7">
                                        <div className="mb-4 flex items-center gap-2">
                                            <FaBullseye className="text-sm text-[#2497A6]" />
                                            <h4 className="text-sm font-bold text-[#28252F]">
                                                Research Focus & Objectives
                                            </h4>
                                        </div>

                                        <ul className="space-y-3">
                                            {research.details.map((detail, detailIndex) => (
                                                <li
                                                    key={detailIndex}
                                                    className="flex items-start gap-3"
                                                >
                                                    <FaCircleCheck className="mt-1 shrink-0 text-xs text-[#2497A6]" />
                                                    <span className="text-sm leading-6 text-[#77737E]">
                                                        {detail}
                                                    </span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <div className="mt-7 rounded-2xl border border-[#EAE7EE] bg-[#F8F6FC] p-5">
                                        <div className="flex items-center gap-2">
                                            <FaLightbulb className="text-sm text-[#7955D9]" />
                                            <h4 className="text-xs font-bold uppercase tracking-wider text-[#7955D9]">
                                                Proposed Contribution
                                            </h4>
                                        </div>
                                        <p className="mt-3 text-sm leading-7 text-[#686570]">
                                            {research.contribution}
                                        </p>
                                    </div>

                                    <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#EEEAF2] pt-6">
                                        <div className="flex items-center gap-2 text-xs text-[#898590]">
                                            <FaGlobe className="text-[#2497A6]" />
                                            ResearchGate Publication
                                        </div>

                                        <a
                                            href={research.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-3 rounded-xl bg-[#7955D9] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#6542C2]"
                                        >
                                            Read Full Research
                                            <FaArrowUpRightFromSquare className="text-xs" />
                                        </a>
                                    </div>
                                </div>
                            </article>
                        )
                    })}
                </div>

                <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#EAE7EE] bg-[#F8F6FC] p-7 sm:p-10 md:flex-row md:items-center">
                    <div className="max-w-2xl">
                        <div className="flex items-center gap-2 text-[#7955D9]">
                            <FaBookOpen />
                            <span className="text-xs font-bold uppercase tracking-wider">
                                Research Collection
                            </span>
                        </div>

                        <h3 className="mt-4 text-2xl font-bold text-[#28252F]">
                            Explore the complete research portfolio
                        </h3>

                        <p className="mt-3 text-sm leading-7 text-[#77737E]">
                            Explore the full collection of research publications, technical proposals, and research activities through ResearchGate.
                        </p>
                    </div>

                    <a
                        href="https://www.researchgate.net/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center gap-3 rounded-xl bg-[#7955D9] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#6542C2]"
                    >
                        Visit ResearchGate
                        <FaArrowUpRightFromSquare />
                    </a>
                </div>
            </div>
        </section>
    )
}

export default Researches