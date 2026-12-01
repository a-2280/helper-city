'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

const show = (element) => element.classList.add('sal-animate')

export default function Reveal() {
    const pathname = usePathname()

    useEffect(() => {
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
        const observer = new IntersectionObserver((entries) => entries.filter((entry) => entry.isIntersecting).forEach(({ target }) => {
            show(target)
            observer.unobserve(target)
        }), { threshold: 0.2 })
        document.querySelectorAll('[data-sal]').forEach((element) => (element.getBoundingClientRect().top < innerHeight ? show(element) : observer.observe(element)))
        document.documentElement.classList.add('sal-ready')
        return () => observer.disconnect()
    }, [pathname])

    return null
}
