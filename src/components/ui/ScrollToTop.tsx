'use client'

import { useEffect, useState } from 'react'
import { TbArrowUp } from 'react-icons/tb'

const ScrollToTop = () => {
    const [scrollProgress, setScrollProgress] = useState(0)
    const [isVisible, setIsVisible] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            const scrollTop = window.scrollY
            const documentHeight =
                document.documentElement.scrollHeight - window.innerHeight

            const progress =
                documentHeight > 0
                    ? (scrollTop / documentHeight) * 100 
                    : 0

            setScrollProgress(progress)
            setIsVisible(scrollTop > 200)
        }

        window.addEventListener('scroll', handleScroll, { passive: true })

        handleScroll()

        return () => {
            window.removeEventListener('scroll', handleScroll)
        }
    }, [])

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        })
    }

    const circumference = 2 * Math.PI * 21
    const offset =
        circumference - (scrollProgress / 100) * circumference

    return (
        <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className={`fixed bottom-5 right-5 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-lg transition-all duration-300 sm:bottom-6 sm:right-6 ${
                isVisible
                    ? 'translate-y-0 opacity-100'
                    : 'pointer-events-none translate-y-4 opacity-0'
            }`}
        >
            {/* Progress ring */}
            <svg
                className="absolute inset-0 h-full w-full -rotate-90"
                viewBox="0 0 48 48"
                fill="none"
            >
                {/* Background ring */}
                <circle
                    cx="24"
                    cy="24"
                    r="21"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="text-gray-200"
                />

                {/* Progress ring */}
                <circle
                    cx="24"
                    cy="24"
                    r="21"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    className="text-primary"
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                />
            </svg>

            {/* Arrow */}
            <TbArrowUp
                size={21}
                strokeWidth={2}
                className="relative z-10 text-gray-700"
            />
        </button>
    )
}

export default ScrollToTop