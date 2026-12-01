import Image from 'next/image'

import { telHref } from '@/sanity/lib/resolveHref'

import CmsLink, { linkHref } from './cmsLink'

const linkList = (links = []) => (
    <ul className='footer-group'>
        {links.filter(linkHref).map((link) => <li key={link._key}><CmsLink link={link} className='underline-hover' /></li>)}
    </ul>
)

export default function Footer({ footer, contact }) {
    return (
        <footer className='footer'>
            <Image src='/helper-logo.svg' alt='' width={257} height={257} className='footer-logo' />
            <div className='footer-info'>
                <div className='footer-group'><h2 className='hc-subhead'>{footer?.heading}</h2></div>
                <div className='footer-group footer-contact hc-button uppercase'>
                    <address>{[contact?.officeName, contact?.address].filter(Boolean).join('\n')}</address>
                    {contact?.phone && <a href={telHref(contact.phone)} className='underline-hover'>{contact.phone}</a>}
                </div>
                <nav aria-label='Footer' className='footer-nav'>
                    {linkList(footer?.primaryLinks)}
                    {linkList(footer?.secondaryLinks)}
                </nav>
            </div>
        </footer>
    )
}
