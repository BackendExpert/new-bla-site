import React, { useEffect, useState } from 'react'
import {
    FaChevronDown,
    FaBars,
    FaXmark,
    FaArrowUpRightFromSquare,
    FaCode,
    FaMicrochip,
    FaBookOpen,
    FaLayerGroup
} from 'react-icons/fa6'
import siteLogo from '../../assets/SiteLogo.png'

const Nav = () => {
    const [isProjectsOpen, setIsProjectsOpen] = useState(false)
    const [isMobileOpen, setIsMobileOpen] = useState(false)
    const [isMobileProjectsOpen, setIsMobileProjectsOpen] = useState(false)

    useEffect(() => {
        document.body.style.overflow = isMobileOpen ? 'hidden' : ''

        return () => {
            document.body.style.overflow = ''
        }
    }, [isMobileOpen])

    const closeMobileMenu = () => {
        setIsMobileOpen(false)
        setIsMobileProjectsOpen(false)
    }

    const isActive = (path) => {
        const currentPath = window.location.pathname

        if (path === '/') {
            return currentPath === '/'
        }

        return currentPath === path || currentPath.startsWith(`${path}/`)
    }

    const menus = [
        {
            id: 1,
            name: "Home",
            link: "/"
        },
        {
            id: 2,
            name: "About",
            link: "/about"
        },
        {
            id: 3,
            name: "Projects",
            submenu: [
                {
                    id: 1,
                    name: "Software Projects",
                    description: "Engineering solutions and applications",
                    link: "/software",
                    icon: FaCode
                },
                {
                    id: 2,
                    name: "Research & Publications",
                    description: "Research, papers and publications",
                    link: "/research",
                    icon: FaBookOpen
                },
                {
                    id: 3,
                    name: "Open Source",
                    description: "Community-driven technologies",
                    link: "/open-source",
                    icon: FaLayerGroup
                }
            ]
        },
        {
            id: 4,
            name: "BAL Academy",
            link: "/bal-academy",
            tag: "EDU"
        },
        {
            id: 5,
            name: "BAL AI",
            link: "/bal-ai",
            tag: "AI"
        }
    ]

    return (
        <div className="w-full bg-[#FFFEFC]/95 backdrop-blur-xl border-b border-[#EDE7FF] sticky top-0 z-50 shadow-[0_4px_25px_rgba(104,80,180,0.04)]">
            <div className="max-w-7xl mx-auto px-6">
                <div className="h-20 flex items-center justify-between">
                    <a href="/" onClick={closeMobileMenu} className="flex items-center gap-3 group">
                        <div className="relative">
                            <div className="absolute inset-0 bg-violet-400/20 blur-xl rounded-full group-hover:bg-violet-400/40 transition-all"></div>
                            <img
                                src={siteLogo}
                                alt="BlackAlphaLabs"
                                className="relative w-12 h-12 object-contain"
                            />
                        </div>

                        <div>
                            <h1 className="text-[19px] font-extrabold text-[#292044] tracking-tight">
                                BlackAlpha<span className="text-[#7955D9]">Labs</span>
                            </h1>
                            <p className="text-[9px] text-[#9A8EAF] font-bold tracking-[0.23em] uppercase">
                                Research & Technology
                            </p>
                        </div>
                    </a>

                    <div className="hidden lg:flex items-center gap-8">
                        {menus.map((data) => {
                            return (
                                <div
                                    className="relative"
                                    key={data.id}
                                    onMouseEnter={() => data.submenu && setIsProjectsOpen(true)}
                                    onMouseLeave={() => data.submenu && setIsProjectsOpen(false)}
                                >
                                    <div className="flex items-center gap-1">
                                        <a
                                            href={data.link}
                                            className={`relative py-3 text-[13px] font-bold transition-all duration-300 ${isActive(data.link)
                                                ? 'text-[#7955D9]'
                                                : 'text-[#746B85] hover:text-[#7955D9]'
                                                }`}
                                        >
                                            {data.name}
                                            {isActive(data.link) && (
                                                <span className="absolute bottom-0 left-0 w-full h-[2px] rounded-full bg-gradient-to-r from-[#7955D9] to-[#A78BFA]"></span>
                                            )}
                                        </a>

                                        {data.submenu && (
                                            <button
                                                onClick={() => setIsProjectsOpen(!isProjectsOpen)}
                                                className="p-1 text-[#988BAE] hover:text-[#7955D9] transition-colors"
                                            >
                                                <FaChevronDown
                                                    size={13}
                                                    className={`transition-transform duration-300 ${isProjectsOpen ? 'rotate-180' : ''}`}
                                                />
                                            </button>
                                        )}

                                        {data.tag && (
                                            <span className={`text-[9px] font-extrabold px-2 py-1 rounded-md ml-1 ${data.tag === 'AI'
                                                ? 'bg-gradient-to-r from-[#EDE7FF] to-[#E0F7FA] text-[#7955D9]'
                                                : 'bg-gradient-to-r from-[#E0F7FA] to-[#EAF8FC] text-[#2497A6]'
                                                }`}>
                                                {data.tag}
                                            </span>
                                        )}
                                    </div>

                                    {data.submenu && isProjectsOpen && (
                                        <div className="absolute top-full left-1/2 -translate-x-1/2 pt-5 w-[340px]">
                                            <div className="bg-white rounded-2xl border border-[#EEE8FF] shadow-[0_20px_60px_rgba(91,65,155,0.13)] p-3">
                                                <div className="px-3 py-3 mb-2">
                                                    <p className="text-[10px] uppercase tracking-[0.2em] font-extrabold text-[#A396B9]">
                                                        Explore our work
                                                    </p>
                                                    <h3 className="text-lg font-extrabold text-[#292044] mt-1">
                                                        Projects & Innovation
                                                    </h3>
                                                </div>

                                                {data.submenu.map((sub) => {
                                                    return (
                                                        <a
                                                            key={sub.id}
                                                            href={sub.link}
                                                            className={`flex items-center gap-3 p-3 rounded-xl transition-all duration-200 group ${isActive(sub.link)
                                                                ? 'bg-[#F1EDFF]'
                                                                : 'hover:bg-[#F8F6FF]'
                                                                }`}
                                                            onClick={() => setIsProjectsOpen(false)}
                                                        >
                                                            <div className="w-10 h-10 rounded-xl bg-[#F0ECFF] text-[#7955D9] flex items-center justify-center group-hover:bg-[#7955D9] group-hover:text-white transition-all">
                                                                <sub.icon size={19} />
                                                            </div>

                                                            <div className="flex-1">
                                                                <h4 className="text-[13px] font-bold text-[#39304E] group-hover:text-[#7955D9]">
                                                                    {sub.name}
                                                                </h4>
                                                                <p className="text-[10px] text-[#A096AF] mt-1">
                                                                    {sub.description}
                                                                </p>
                                                            </div>

                                                            <FaArrowUpRightFromSquare className="text-[#B5A9C9] group-hover:text-[#7955D9] transition-all" />
                                                        </a>
                                                    )
                                                })}

                                                <div className="mt-2 p-3 rounded-xl bg-gradient-to-r from-[#F1EDFF] to-[#EAF8FC]">
                                                    <p className="text-[11px] font-semibold text-[#78699C]">
                                                        Engineering ideas into real-world solutions.
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )
                        })}

                        <a
                            href="/contact"
                            className="group flex items-center gap-2 bg-gradient-to-r from-[#7955D9] to-[#9270EA] hover:from-[#6842C5] hover:to-[#7955D9] text-white px-6 py-3 rounded-xl text-[13px] font-bold shadow-[0_6px_18px_rgba(121,85,217,0.22)] hover:shadow-[0_8px_25px_rgba(121,85,217,0.35)] transition-all duration-300 hover:-translate-y-0.5"
                        >
                            Contact Us
                            <FaArrowUpRightFromSquare size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </a>
                    </div>

                    <button
                        onClick={() => setIsMobileOpen(true)}
                        className="lg:hidden w-11 h-11 rounded-xl bg-[#F2EEFF] text-[#7955D9] flex items-center justify-center text-xl hover:bg-[#E9E1FF] transition-all"
                        aria-label="Open navigation"
                    >
                        <FaBars />
                    </button>
                </div>
            </div>

            <div
                onClick={closeMobileMenu}
                className={`fixed inset-0 z-[60] bg-[#292044]/30 backdrop-blur-sm lg:hidden transition-opacity duration-500 ${isMobileOpen
                    ? 'opacity-100 visible'
                    : 'opacity-0 invisible pointer-events-none'
                    }`}
            />

            <div
                className={`fixed top-0 left-0 z-[70] h-[100dvh] w-[85%] max-w-[360px] bg-[#FFFEFC] shadow-[15px_0_60px_rgba(91,65,155,0.15)] lg:hidden flex flex-col transition-transform duration-500 ease-in-out ${isMobileOpen
                    ? 'translate-x-0'
                    : '-translate-x-full'
                    }`}
            >
                <div className="flex items-center justify-between px-6 h-20 border-b border-[#EEE8FF] shrink-0">
                    <a href="/" onClick={closeMobileMenu} className="flex items-center gap-3">
                        <img
                            src={siteLogo}
                            alt="BlackAlphaLabs"
                            className="w-11 h-11 object-contain"
                        />

                        <div>
                            <h1 className="text-[17px] font-extrabold text-[#292044]">
                                BlackAlpha<span className="text-[#7955D9]">Labs</span>
                            </h1>
                            <p className="text-[9px] text-[#9A8EAF] font-bold tracking-[0.2em] uppercase">
                                Research & Technology
                            </p>
                        </div>
                    </a>

                    <button
                        onClick={closeMobileMenu}
                        className="w-10 h-10 rounded-xl bg-[#F2EEFF] text-[#7955D9] flex items-center justify-center text-lg hover:bg-[#E9E1FF] transition-all"
                        aria-label="Close navigation"
                    >
                        <FaXmark />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto px-5 py-7">
                    <div className="mb-6 px-3">
                        <p className="text-[10px] uppercase tracking-[0.22em] font-extrabold text-[#A396B9]">
                            Navigation
                        </p>
                        <h2 className="text-xl font-extrabold text-[#292044] mt-2">
                            Explore <span className="text-[#7955D9]">BAL.</span>
                        </h2>
                    </div>

                    <div className="flex flex-col gap-2">
                        {menus.map((data) => {
                            return (
                                <div key={data.id}>
                                    <div className="flex items-center gap-2">
                                        <a
                                            href={data.link}
                                            onClick={closeMobileMenu}
                                            className={`flex-1 flex items-center justify-between px-4 py-4 rounded-xl text-[14px] font-bold transition-all duration-300 ${isActive(data.link)
                                                ? 'bg-[#F1EDFF] text-[#7955D9] shadow-sm'
                                                : 'text-[#746B85] hover:bg-[#F8F6FF] hover:text-[#7955D9]'
                                                }`}
                                        >
                                            {data.name}

                                            {data.tag && (
                                                <span className={`text-[9px] font-extrabold px-2 py-1 rounded-md ${data.tag === 'AI'
                                                    ? 'bg-[#EDE7FF] text-[#7955D9]'
                                                    : 'bg-[#E0F7FA] text-[#2497A6]'
                                                    }`}>
                                                    {data.tag}
                                                </span>
                                            )}
                                        </a>

                                        {data.submenu && (
                                            <button
                                                onClick={() => setIsMobileProjectsOpen(!isMobileProjectsOpen)}
                                                className="w-12 h-12 rounded-xl bg-[#F2EEFF] text-[#7955D9] flex items-center justify-center"
                                                aria-label="Toggle projects submenu"
                                            >
                                                <FaChevronDown
                                                    className={`transition-transform duration-300 ${isMobileProjectsOpen ? 'rotate-180' : ''}`}
                                                />
                                            </button>
                                        )}
                                    </div>

                                    {data.submenu && (
                                        <div
                                            className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${isMobileProjectsOpen
                                                ? 'grid-rows-[1fr] opacity-100'
                                                : 'grid-rows-[0fr] opacity-0'
                                                }`}
                                        >
                                            <div className="overflow-hidden">
                                                <div className="ml-5 mt-3 mb-2 border-l-2 border-[#E5DBFF] pl-3 flex flex-col gap-1">
                                                    {data.submenu.map((sub) => {
                                                        return (
                                                            <a
                                                                key={sub.id}
                                                                href={sub.link}
                                                                onClick={closeMobileMenu}
                                                                className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 ${isActive(sub.link)
                                                                    ? 'bg-[#F1EDFF] text-[#7955D9]'
                                                                    : 'text-[#9489A5] hover:text-[#7955D9] hover:bg-[#FAF8FF]'
                                                                    }`}
                                                            >
                                                                <div className="w-9 h-9 rounded-lg bg-[#F0ECFF] text-[#7955D9] flex items-center justify-center shrink-0">
                                                                    <sub.icon size={17} />
                                                                </div>

                                                                <div>
                                                                    <p className="text-[12px] font-bold">
                                                                        {sub.name}
                                                                    </p>
                                                                    <p className="text-[10px] text-[#A096AF] mt-1">
                                                                        {sub.description}
                                                                    </p>
                                                                </div>
                                                            </a>
                                                        )
                                                    })}
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )
                        })}
                    </div>

                    <a
                        href="/contact"
                        onClick={closeMobileMenu}
                        className="mt-7 flex items-center justify-center gap-3 bg-gradient-to-r from-[#7955D9] to-[#9270EA] text-white px-5 py-4 rounded-xl text-[14px] font-bold shadow-[0_8px_25px_rgba(121,85,217,0.2)]"
                    >
                        Contact Us
                        <FaArrowUpRightFromSquare size={17} />
                    </a>

                    <div className="mt-10 p-5 rounded-2xl bg-gradient-to-br from-[#F1EDFF] to-[#EAF8FC] border border-[#EDE7FF]">
                        <p className="text-[10px] font-extrabold tracking-[0.2em] uppercase text-[#9A8EAF]">
                            BlackAlphaLabs
                        </p>
                        <h3 className="text-[15px] font-extrabold text-[#39304E] mt-2">
                            Innovation through Engineering.
                        </h3>
                        <p className="text-[11px] text-[#897E9E] mt-2 leading-relaxed">
                            Building intelligent solutions, advancing research and developing technology.
                        </p>
                    </div>
                </div>

                <div className="px-6 py-4 border-t border-[#EEE8FF] shrink-0">
                    <p className="text-[10px] text-center text-[#A396B9] font-semibold">
                        © {new Date().getFullYear()} BlackAlphaLabs. All rights reserved.
                    </p>
                </div>
            </div>
        </div>
    )
}

export default Nav