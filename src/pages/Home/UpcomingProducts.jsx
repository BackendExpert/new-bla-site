import React from 'react'
import {
    FaCashRegister,
    FaLayerGroup,
    FaArrowRight,
    FaClock,
    FaStore,
    FaBuilding,
    FaLaptop
} from 'react-icons/fa6'

const products = [
    {
        number: '01',
        category: 'BUSINESS MANAGEMENT',
        name: 'Agri POS',
        subtitle: 'Point of Sale & Retail Management',
        description: 'An offline-first point-of-sale solution designed to simplify daily retail operations, product management, sales processing and business records.',
        features: ['Offline Operation', 'Sales Management', 'Inventory Management'],
        icon: FaCashRegister,
        accent: '#7955D9',
        background: 'bg-[#F1EDFF]',
        iconColor: 'text-[#7955D9]',
        audience: 'Retail Businesses'
    },
    {
        number: '02',
        category: 'CLOUD SOFTWARE',
        name: 'Tenant-Level SaaS Systems',
        subtitle: 'Multi-Tenant Business Software',
        description: 'A collection of SaaS solutions built around tenant-level architecture, providing businesses with structured, scalable and independently managed software environments.',
        features: ['Multi-Tenant Architecture', 'Centralized Management', 'Scalable Infrastructure'],
        icon: FaLayerGroup,
        accent: '#269BA8',
        background: 'bg-[#E0F7FA]',
        iconColor: 'text-[#269BA8]',
        audience: 'Growing Businesses'
    }
]

const UpcomingProducts = () => {
    return (
        <section className="relative overflow-hidden bg-[#FFFEFC] px-6 py-24 md:px-12 lg:px-20">
            <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#F1EDFF] opacity-70 blur-[110px]" />
            <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#E0F7FA] opacity-60 blur-[110px]" />

            <div className="relative mx-auto max-w-7xl">
                <div className="mb-16 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
                    <div>
                        <div className="mb-5 flex items-center gap-3">
                            <span className="h-px w-9 bg-[#7955D9]" />
                            <span className="text-xs font-bold uppercase tracking-[0.24em] text-[#7955D9]">
                                Upcoming Products
                            </span>
                        </div>

                        <h2 className="max-w-3xl text-4xl font-bold leading-[1.12] tracking-tight text-[#292044] md:text-5xl lg:text-6xl">
                            Software built for
                            <span className="text-[#7955D9]"> real businesses.</span>
                        </h2>
                    </div>

                    <p className="max-w-lg text-base leading-8 text-[#756C86]">
                        We are developing practical software products to help businesses manage operations, improve workflows and grow through technology.
                    </p>
                </div>

                <div className="grid gap-6 lg:grid-cols-2">
                    {products.map((product) => {
                        const Icon = product.icon

                        return (
                            <article
                                key={product.number}
                                className="group relative overflow-hidden rounded-[30px] border border-[#EEEAF5] bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#D8CCF7] hover:shadow-[0_24px_60px_rgba(75,53,125,0.08)] md:p-9"
                            >
                                <div className="mb-10 flex items-center justify-between">
                                    <span className="text-xs font-bold tracking-[0.2em] text-[#A69CB7]">
                                        / {product.number}
                                    </span>

                                    <span className="inline-flex items-center gap-2 rounded-full border border-[#E9E2F5] bg-[#FBF9FF] px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-[#7955D9]">
                                        <FaClock />
                                        Coming Soon
                                    </span>
                                </div>

                                <div className="mb-8 flex items-center gap-5">
                                    <div className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-[22px] ${product.background}`}>
                                        <Icon className={`text-2xl ${product.iconColor}`} />
                                    </div>

                                    <div>
                                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#9270EA]">
                                            {product.category}
                                        </span>
                                        <h3 className="mt-2 text-2xl font-bold tracking-tight text-[#292044] md:text-3xl">
                                            {product.name}
                                        </h3>
                                    </div>
                                </div>

                                <p className="mb-3 text-sm font-semibold text-[#7955D9]">
                                    {product.subtitle}
                                </p>

                                <p className="mb-8 text-sm leading-8 text-[#756C86]">
                                    {product.description}
                                </p>

                                <div className="mb-8 flex flex-wrap gap-2">
                                    {product.features.map((feature) => (
                                        <span
                                            key={feature}
                                            className="rounded-full border border-[#EEEAF5] px-3 py-2 text-[11px] font-semibold text-[#756C86]"
                                        >
                                            {feature}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex items-center justify-between border-t border-[#F0EDF5] pt-6">
                                    <div className="flex items-center gap-3">
                                        {product.number === '01' ? (
                                            <FaStore className="text-sm text-[#9489A5]" />
                                        ) : (
                                            <FaBuilding className="text-sm text-[#9489A5]" />
                                        )}
                                        <span className="text-xs font-semibold text-[#9489A5]">
                                            {product.audience}
                                        </span>
                                    </div>

                                    <span className="inline-flex items-center gap-2 text-xs font-bold text-[#7955D9]">
                                        In Development
                                        <FaArrowRight className="transition-transform group-hover:translate-x-1" />
                                    </span>
                                </div>
                            </article>
                        )
                    })}
                </div>

                <div className="mt-8 flex flex-col gap-5 rounded-[28px] bg-[#292044] p-8 md:flex-row md:items-center md:justify-between md:p-10">
                    <div className="flex items-center gap-5">
                        <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/10 sm:flex">
                            <FaLaptop className="text-2xl text-[#C6B5FF]" />
                        </div>

                        <div>
                            <h3 className="mb-2 text-xl font-bold text-white md:text-2xl">
                                The next generation of business software.
                            </h3>
                            <p className="text-sm leading-7 text-[#C5BDD4]">
                                Our products are currently under development at BlackAlphaLabs.
                            </p>
                        </div>
                    </div>

                    <span className="w-fit rounded-full border border-white/20 px-5 py-3 text-xs font-bold uppercase tracking-widest text-[#C6B5FF]">
                        Two Products in Development
                    </span>
                </div>
            </div>
        </section>
    )
}

export default UpcomingProducts