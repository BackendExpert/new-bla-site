import React from 'react'
import {
    FaLinkedin,
    FaArrowUpRightFromSquare,
    FaLocationDot,
    FaPhone,
    FaEnvelope,
    FaGlobe
} from 'react-icons/fa6'

const Contact = () => {
    return (
        <section className="bg-[#FFFEFC] px-6 py-24">
            <div className="mx-auto max-w-6xl">
                <div className="mb-12 max-w-2xl">
                    <span className="mb-4 inline-block rounded-full bg-[#F1EDFF] px-4 py-2 text-sm font-semibold text-[#7955D9]">
                        Get in Touch
                    </span>

                    <h2 className="mb-5 text-4xl font-bold tracking-tight text-gray-900 md:text-5xl">
                        Let's Connect and
                        <span className="text-[#7955D9]"> Collaborate.</span>
                    </h2>

                    <p className="text-lg leading-8 text-gray-600">
                        Have a question about my research, open-source projects, or software engineering work?
                        Feel free to reach out through any of the channels below.
                    </p>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                    <div className="rounded-3xl border border-gray-200 bg-white p-8">
                        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F1EDFF] text-2xl text-[#7955D9]">
                            <FaLinkedin />
                        </div>

                        <h3 className="mb-3 text-2xl font-bold text-gray-900">
                            LinkedIn
                        </h3>

                        <p className="mb-7 leading-7 text-gray-600">
                            Connect with me to discuss software engineering, research,
                            open-source development, and technology.
                        </p>

                        <a
                            href="https://www.linkedin.com/in/jehanweerasuriya/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-3 rounded-xl bg-[#7955D9] px-6 py-3 font-semibold text-white transition hover:bg-[#6542C0]"
                        >
                            Visit LinkedIn
                            <FaArrowUpRightFromSquare />
                        </a>
                    </div>

                    <div className="rounded-3xl border border-gray-200 bg-white p-8">
                        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E0F7FA] text-2xl text-[#2497A6]">
                            <FaGlobe />
                        </div>

                        <h3 className="mb-3 text-2xl font-bold text-gray-900">
                            Online Collaboration
                        </h3>

                        <p className="mb-7 leading-7 text-gray-600">
                            Open to connecting, sharing ideas, and collaborating with
                            developers and technology enthusiasts worldwide.
                        </p>

                        <span className="inline-flex items-center gap-3 rounded-xl bg-[#E0F7FA] px-5 py-3 font-semibold text-[#2497A6]">
                            <FaGlobe />
                            Available Online
                        </span>
                    </div>
                </div>

                <div className="mt-6 grid gap-6 md:grid-cols-2">
                    <a
                        href="tel:+94711758851"
                        className="flex items-center gap-5 rounded-3xl border border-gray-200 bg-white p-6 transition hover:border-[#7955D9]"
                    >
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F1EDFF] text-xl text-[#7955D9]">
                            <FaPhone />
                        </div>

                        <div>
                            <h4 className="font-semibold text-gray-900">Phone</h4>
                            <p className="text-gray-600">+94 711 758 851</p>
                        </div>
                    </a>

                    <a
                        href="mailto:jehankandy@gmail.com"
                        className="flex items-center gap-5 rounded-3xl border border-gray-200 bg-white p-6 transition hover:border-[#2497A6]"
                    >
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E0F7FA] text-xl text-[#2497A6]">
                            <FaEnvelope />
                        </div>

                        <div>
                            <h4 className="font-semibold text-gray-900">Email</h4>
                            <p className="text-gray-600">jehankandy@gmail.com</p>
                        </div>
                    </a>
                </div>

                <div className="mt-6 overflow-hidden rounded-3xl border border-gray-200 bg-white">
                    <div className="flex items-center gap-4 p-6 sm:p-8">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F1EDFF] text-xl text-[#7955D9]">
                            <FaLocationDot />
                        </div>

                        <div>
                            <h3 className="font-bold text-gray-900">Location</h3>
                            <p className="text-gray-600">Kandy, Sri Lanka</p>
                        </div>

                        <a
                            href="https://www.google.com/maps/search/?api=1&query=Kandy%2C%20Sri%20Lanka"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="ml-auto hidden items-center gap-2 text-sm font-semibold text-[#7955D9] hover:text-[#6542C0] sm:inline-flex"
                        >
                            Open in Google Maps
                            <FaArrowUpRightFromSquare />
                        </a>
                    </div>

                    <iframe
                        title="Kandy Sri Lanka Google Maps"
                        src="https://maps.google.com/maps?q=Kandy%2C%20Sri%20Lanka&t=&z=13&ie=UTF8&iwloc=&output=embed"
                        className="h-[350px] w-full border-0"
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    />
                </div>
            </div>
        </section>
    )
}

export default Contact