'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

import { resolveHref } from '@/sanity/lib/resolveHref'

import CmsLink from './cmsLink'

export default function NavMenu({ mainNav = [], utilityNav = [], navButton }) {
    const [open, setOpen] = useState(false)
    const toggle = useRef(null)
    const pathname = usePathname()

    const current = (link) => {
        const href = resolveHref(link.internal)
        if (href === pathname) return 'page'
        if (href && href !== '/' && pathname.startsWith(`${href}/`)) return 'true'
    }

    useEffect(() => {
        if (!open) return
        const onKeyDown = (event) => {
            if (event.key !== 'Escape') return
            setOpen(false)
            toggle.current.focus()
        }
        document.addEventListener('keydown', onKeyDown)
        return () => document.removeEventListener('keydown', onKeyDown)
    }, [open])

    const links = (items) => items.map((link) => <li key={link._key}><CmsLink link={link} className='header-link hit-area underline-hover' aria-current={current(link)} /></li>)

    return (
        <>
            <button ref={toggle} type='button' className='header-toggle hc-small hit-area' aria-expanded={open} aria-controls='site-menu' onClick={() => setOpen(!open)}>
                {open ? 'Close' : 'Menu'}
            </button>
            <nav id='site-menu' aria-label='Main' className={`header-menu ${open ? 'open' : ''}`} onClickCapture={(event) => event.target.closest('a') && setOpen(false)}>
                <ul className='header-links'>{links(mainNav)}</ul>
                <ul className='header-links'>
                    {links(utilityNav)}
                    <li><CmsLink link={navButton} className='header-pay hc-utility hit-area fade' /></li>
                </ul>
            </nav>
        </>
    )
}
