
import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FiArrowLeft, FiArrowUpRight, FiHome, FiCompass } from 'react-icons/fi'

const PageNotFoud = () => {
    const navigate = useNavigate()

    return (
        <div className="min-h-[85vh] bg-[#FFFEFC] flex items-center justify-center px-6 py-16 relative overflow-hidden">

            {/* Background Decorations */}

            <div className="absolute top-10 left-10 w-64 h-64 bg-[#EDE7FF] rounded-full blur-[100px] opacity-70"></div>
            <div className="absolute bottom-10 right-10 w-72 h-72 bg-[#E0F7FA] rounded-full blur-[110px] opacity-70"></div>

            <div className="max-w-3xl w-full relative z-10 text-center">

                {/* Brand */}

                <div className="flex items-center justify-center gap-3 mb-12">
                    <div className="w-11 h-11 rounded-xl bg-[#F1EDFF] flex items-center justify-center">
                        <span className="text-[#7955D9] font-black text-lg">BAL</span>
                    </div>
                    <div className="text-left">
                        <h2 className="text-lg font-extrabold text-[#292044]">
                            BlackAlpha<span className="text-[#7955D9]">Labs</span>
                        </h2>
                        <p className="text-[9px] text-[#9A8EAF] font-bold tracking-[0.2em] uppercase">
                            Research & Technology
                        </p>
                    </div>
                </div>

                {/* 404 Illustration */}

                <div className="relative inline-block mb-8">

                    <div className="absolute inset-0 bg-[#EDE7FF] blur-3xl opacity-60 rounded-full"></div>

                    <h1 className="relative text-[120px] sm:text-[180px] leading-none font-black tracking-tighter bg-gradient-to-br from-[#7955D9] via-[#9270EA] to-[#43BDD0] bg-clip-text text-transparent select-none">
                        404
                    </h1>

                    <div className="absolute -top-3 -right-5 sm:-right-10 w-12 h-12 sm:w-16 sm:h-16 bg-[#E0F7FA] rounded-2xl flex items-center justify-center rotate-12 shadow-lg shadow-cyan-100">
                        <FiCompass className="text-[#2497A6] text-2xl sm:text-3xl" />
                    </div>

                    <div className="absolute bottom-3 -left-5 sm:-left-10 w-10 h-10 sm:w-14 sm:h-14 bg-[#F1EDFF] rounded-2xl flex items-center justify-center -rotate-12 shadow-lg shadow-violet-100">
                        <FiArrowUpRight className="text-[#7955D9] text-xl sm:text-2xl" />
                    </div>

                </div>

                {/* Content */}

                <div className="max-w-xl mx-auto">

                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#F1EDFF] rounded-full mb-6">
                        <span className="w-2 h-2 rounded-full bg-[#9270EA]"></span>
                        <span className="text-[10px] font-extrabold text-[#7955D9] tracking-[0.15em] uppercase">
                            Page Not Found
                        </span>
                    </div>

                    <h2 className="text-3xl sm:text-4xl font-extrabold text-[#292044] tracking-tight leading-tight">
                        Looks like you've entered
                        <span className="block text-[#7955D9] mt-2">
                            uncharted territory.
                        </span>
                    </h2>

                    <p className="text-sm sm:text-base text-[#9489A5] leading-7 mt-5">
                        The page you're looking for doesn't exist, may have been moved,
                        or is temporarily unavailable. Let's get you back on track.
                    </p>

                    {/* Actions */}

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-9">

                        <Link
                            to="/"
                            className="w-full sm:w-auto flex items-center justify-center gap-3 px-7 py-4 rounded-xl bg-gradient-to-r from-[#7955D9] to-[#9270EA] text-white text-sm font-bold shadow-[0_8px_25px_rgba(121,85,217,0.22)] hover:shadow-[0_10px_30px_rgba(121,85,217,0.35)] hover:-translate-y-1 transition-all duration-300"
                        >
                            <FiHome size={17} />
                            Back to Home
                            <FiArrowUpRight size={16} />
                        </Link>

                        <button
                            onClick={() => navigate(-1)}
                            className="w-full sm:w-auto flex items-center justify-center gap-3 px-7 py-4 rounded-xl border border-[#E7DFFF] bg-white text-[#7955D9] text-sm font-bold hover:bg-[#F7F4FF] hover:border-[#CBB9FF] transition-all duration-300"
                        >
                            <FiArrowLeft size={17} />
                            Go Back
                        </button>

                    </div>

                </div>

                {/* Footer */}

                <div className="mt-20 pt-7 border-t border-[#EEE8FF]">
                    <p className="text-[11px] text-[#A396B9] font-medium">
                        © {new Date().getFullYear()} BlackAlphaLabs. All rights reserved.
                    </p>
                    <p className="text-[10px] text-[#B5A9C9] mt-2 tracking-wider">
                        INNOVATION THROUGH ENGINEERING
                    </p>
                </div>

            </div>
        </div>
    )
}

export default PageNotFoud
