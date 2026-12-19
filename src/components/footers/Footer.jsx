import React from 'react'
import {
    FaArrowUpRightFromSquare,
    FaEnvelope,
    FaLocationDot,
    FaPhone,
    FaGithub,
    FaLinkedin,
    FaFacebook,
    FaInstagram,
    FaCode,
    FaMicrochip,
    FaBookOpen,
    FaLayerGroup
} from 'react-icons/fa6'
import siteLogo from '../../assets/SiteLogo.png'

const Footer = () => {

    const quickLinks = [
        { id: 1, name: "Home", link: "/" },
        { id: 2, name: "About Us", link: "/about" },
        { id: 3, name: "BAL AI", link: "/bal-ai" },
        { id: 4, name: "Contact Us", link: "/contact" }
    ]

    const projectLinks = [
        {
            id: 1,
            name: "Software Projects",
            link: "/software",
            icon: FaCode
        },
        {
            id: 2,
            name: "AI & Machine Learning",
            link: "/bal-ai",
            icon: FaMicrochip
        },
        {
            id: 3,
            name: "Research & Publications",
            link: "/research",
            icon: FaBookOpen
        },
        {
            id: 4,
            name: "Open Source",
            link: "/open-source",
            icon: FaLayerGroup
        }
    ]

    const socialLinks = [
        {
            id: 1,
            name: "GitHub",
            link: "https://github.com/BlackAlphaLabs",
            icon: FaGithub
        },
        {
            id: 2,
            name: "LinkedIn",
            link: "https://www.linkedin.com/in/jehanweerasuriya/",
            icon: FaLinkedin
        },
        {
            id: 3,
            name: "Facebook",
            link: "https://www.facebook.com/",
            icon: FaFacebook
        },
        {
            id: 4,
            name: "Instagram",
            link: "https://www.instagram.com/",
            icon: FaInstagram
        }
    ]

    return (
        <footer className="relative bg-[#FFFEFC] border-t border-[#EEE8FF] overflow-hidden">
            <div className="absolute -top-32 -left-32 w-80 h-80 bg-[#EDE7FF] rounded-full blur-[100px] opacity-60 pointer-events-none"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#E0F7FA] rounded-full blur-[120px] opacity-50 pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="pt-14 pb-12">
                    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#F1EDFF] via-[#F8F5FF] to-[#EAF8FC] border border-[#EDE7FF] p-7 sm:p-10">
                        <div className="absolute -right-10 -top-20 w-64 h-64 rounded-full border-[35px] border-white/50"></div>
                        <div className="absolute right-24 -bottom-24 w-48 h-48 rounded-full bg-[#DCD0FF]/30 blur-2xl"></div>

                        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-7">
                            <div className="text-center lg:text-left">
                                <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/80 rounded-full text-[10px] font-extrabold text-[#7955D9] uppercase tracking-[0.15em] mb-4">
                                    <span className="w-2 h-2 rounded-full bg-[#9270EA]"></span>
                                    Let's build something
                                </span>

                                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#292044] tracking-tight">
                                    Have an idea?
                                    <span className="text-[#7955D9]"> Let's make it real.</span>
                                </h2>

                                <p className="text-sm text-[#9489A5] mt-3 max-w-lg leading-6">
                                    Explore technology, collaborate on research and turn innovative ideas into meaningful solutions.
                                </p>
                            </div>

                            <a
                                href="/contact"
                                className="shrink-0 flex items-center gap-3 px-7 py-4 rounded-xl bg-gradient-to-r from-[#7955D9] to-[#9270EA] text-white text-sm font-bold shadow-[0_8px_25px_rgba(121,85,217,0.22)] hover:shadow-[0_10px_30px_rgba(121,85,217,0.35)] hover:-translate-y-1 transition-all duration-300"
                            >
                                Get in Touch
                                <FaArrowUpRightFromSquare size={18} />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-10 py-12 border-b border-[#EEE8FF]">
                    <div className="lg:col-span-1">
                        <a href="/" className="flex items-center gap-3 w-fit">
                            <img
                                src={siteLogo}
                                alt="BlackAlphaLabs"
                                className="w-12 h-12 object-contain"
                            />

                            <div>
                                <h2 className="text-xl font-extrabold text-[#292044]">
                                    BlackAlpha<span className="text-[#7955D9]">Labs</span>
                                </h2>
                                <p className="text-[9px] text-[#9A8EAF] font-bold tracking-[0.2em] uppercase">
                                    Research & Technology
                                </p>
                            </div>
                        </a>

                        <p className="text-[13px] text-[#9489A5] leading-7 mt-6 max-w-xs">
                            An independent research and technology initiative focused on software engineering, artificial intelligence, open-source technologies, and developer-focused innovation.
                        </p>

                        <div className="flex items-center gap-3 mt-7">
                            {socialLinks.map((data) => {
                                return (
                                    <a
                                        key={data.id}
                                        href={data.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={data.name}
                                        className="w-10 h-10 flex items-center justify-center rounded-xl bg-[#F2EEFF] text-[#7955D9] hover:bg-[#7955D9] hover:text-white hover:-translate-y-1 transition-all duration-300"
                                    >
                                        <data.icon size={17} />
                                    </a>
                                )
                            })}
                        </div>
                    </div>

                    <div>
                        <h3 className="text-sm font-extrabold text-[#292044] mb-7">
                            Quick Links
                        </h3>

                        <div className="flex flex-col gap-4">
                            {quickLinks.map((data) => {
                                return (
                                    <a
                                        key={data.id}
                                        href={data.link}
                                        className="flex items-center gap-2 text-[13px] text-[#9489A5] hover:text-[#7955D9] transition-colors duration-200 group w-fit"
                                    >
                                        <span className="w-1.5 h-1.5 rounded-full bg-[#C9B8F5] group-hover:bg-[#7955D9] transition-colors"></span>
                                        {data.name}
                                    </a>
                                )
                            })}
                        </div>
                    </div>

                    <div>
                        <h3 className="text-sm font-extrabold text-[#292044] mb-7">
                            Explore Projects
                        </h3>

                        <div className="flex flex-col gap-4">
                            {projectLinks.map((data) => {
                                return (
                                    <a
                                        key={data.id}
                                        href={data.link}
                                        className="flex items-center gap-3 text-[13px] text-[#9489A5] hover:text-[#7955D9] transition-colors duration-200 group w-fit"
                                    >
                                        <data.icon className="text-[#A78BFA] group-hover:text-[#7955D9] transition-colors" size={16} />
                                        {data.name}
                                    </a>
                                )
                            })}
                        </div>
                    </div>

                    <div>
                        <h3 className="text-sm font-extrabold text-[#292044] mb-7">
                            Get in Touch
                        </h3>

                        <div className="flex flex-col gap-5">
                            <a
                                href="mailto:jehankandy@gmail.com"
                                className="flex items-start gap-3 group"
                            >
                                <div className="w-9 h-9 shrink-0 rounded-xl bg-[#F1EDFF] text-[#7955D9] flex items-center justify-center">
                                    <FaEnvelope size={16} />
                                </div>

                                <div>
                                    <p className="text-[11px] text-[#A396B9] font-semibold mb-1">
                                        Email
                                    </p>
                                    <p className="text-[12px] font-semibold text-[#746B85] group-hover:text-[#7955D9] transition-colors break-all">
                                        jehankandy@gmail.com
                                    </p>
                                </div>
                            </a>

                            <a
                                href="tel:+94711758851"
                                className="flex items-start gap-3 group"
                            >
                                <div className="w-9 h-9 shrink-0 rounded-xl bg-[#E0F7FA] text-[#2497A6] flex items-center justify-center">
                                    <FaPhone size={16} />
                                </div>

                                <div>
                                    <p className="text-[11px] text-[#A396B9] font-semibold mb-1">
                                        Phone
                                    </p>
                                    <p className="text-[12px] font-semibold text-[#746B85] group-hover:text-[#2497A6] transition-colors">
                                        +94 711 758 851
                                    </p>
                                </div>
                            </a>

                            <a
                                href="https://www.google.com/maps/search/?api=1&query=Kandy%2C%20Sri%20Lanka"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-start gap-3 group"
                            >
                                <div className="w-9 h-9 shrink-0 rounded-xl bg-[#F1EDFF] text-[#7955D9] flex items-center justify-center">
                                    <FaLocationDot size={16} />
                                </div>

                                <div>
                                    <p className="text-[11px] text-[#A396B9] font-semibold mb-1">
                                        Location
                                    </p>
                                    <p className="text-[12px] font-semibold text-[#746B85] group-hover:text-[#7955D9] transition-colors">
                                        Kandy, Sri Lanka
                                    </p>
                                </div>
                            </a>
                        </div>

                        <a
                            href="/contact"
                            className="inline-flex items-center gap-2 mt-7 text-[12px] font-extrabold text-[#7955D9] hover:gap-3 transition-all"
                        >
                            Contact
                            <FaArrowUpRightFromSquare />
                        </a>
                    </div>
                </div>

                <div className="py-6 flex flex-col md:flex-row items-center justify-between gap-5">
                    <p className="text-[11px] text-[#A396B9] font-medium text-center md:text-left">
                        © {new Date().getFullYear()} BlackAlphaLabs. All rights reserved.
                    </p>

                    <div className="flex items-center gap-6">
                        <a
                            href="/privacy-policy"
                            className="text-[11px] text-[#A396B9] hover:text-[#7955D9] transition-colors"
                        >
                            Privacy Policy
                        </a>

                        <a
                            href="/terms"
                            className="text-[11px] text-[#A396B9] hover:text-[#7955D9] transition-colors"
                        >
                            Terms & Conditions
                        </a>
                    </div>

                    <p className="text-[10px] text-[#B5A9C9] font-bold tracking-[0.15em] uppercase">
                        Built with Innovation
                    </p>
                </div>
            </div>
        </footer>
    )
}

export default Footer