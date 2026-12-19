import React from 'react'
import AboutModel from './AboutModel'
import AboutCapabilities from './AboutCapabilities'
import AboutResearch from './AboutResearch'

const About = () => {
    return (
        <section className="relative overflow-hidden bg-[#FFFEFC] px-6 py-24 md:px-12 lg:px-20">
            <div className="pointer-events-none absolute -left-40 top-96 h-96 w-96 rounded-full bg-[#F1EDFF] opacity-60 blur-3xl"></div>
            <div className="pointer-events-none absolute -right-40 top-[55%] h-96 w-96 rounded-full bg-[#E0F7FA] opacity-60 blur-3xl"></div>

            <div className="relative mx-auto max-w-7xl space-y-28">
                <AboutModel />
                <AboutCapabilities />
                <AboutResearch />
            </div>
        </section>
    )
}

export default About