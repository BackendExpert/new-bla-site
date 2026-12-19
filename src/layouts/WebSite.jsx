import React, { useEffect, useState } from 'react'
import Nav from '../components/navs/Nav'
import Footer from '../components/footers/Footer'
import { Outlet } from 'react-router-dom'

const Website = () => {
    const [showNav, setShowNav] = useState(true)

    useEffect(() => {
        let lastScrollY = window.scrollY

        const handleScroll = () => {
            const currentScrollY = window.scrollY

            if (currentScrollY < 80) {
                setShowNav(true)
            } else if (currentScrollY < lastScrollY) {
                setShowNav(true)
            } else {
                setShowNav(false)
            }

            lastScrollY = currentScrollY
        }

        window.addEventListener('scroll', handleScroll, { passive: true })

        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return (
        <div>
            <div
                className={`fixed left-0 top-0 z-50 w-full transition-transform duration-300 ${showNav ? 'translate-y-0' : '-translate-y-full'
                    }`}
            >
                <Nav />
            </div>

            <main className="pt-16">
                <Outlet />
            </main>

            <Footer />
        </div>
    )
}

export default Website