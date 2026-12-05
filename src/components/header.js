import Link from 'next/link'

import NavMenu from './navMenu'

export default function Header({ siteTitle, mainNav, utilityNav, navButton }) {
    return (
        <header className='header'>
            <div className='header-bar'>
                <Link href='/' className='header-wordmark hc-body-30 hit-area underline-hover'>{siteTitle}</Link>
                <NavMenu mainNav={mainNav} utilityNav={utilityNav} navButton={navButton} />
            </div>
        </header>
    )
}
