import Link from 'next/link'

import { resolveHref } from '@/sanity/lib/resolveHref'

import Icon from './icon'

export const isWebLink = (link) => link?.linkType === 'external' && /^https?:/.test(link.external ?? '')

export const linkHref = (link) => (link?.linkType === 'external' ? link.external : resolveHref(link?.internal))

export function ExternalMark() {
    return (
        <>
            <span aria-hidden='true'> ↗</span>
            <span className='visually-hidden'> (external site)</span>
        </>
    )
}

export default function CmsLink({ link, children, ...props }) {
    const href = linkHref(link)
    if (!href) return null
    const content = children ?? (
        <>
            <Icon name={link.icon} size={20} />
            {link.label}
            {isWebLink(link) && <ExternalMark />}
        </>
    )
    if (link.linkType === 'external') return <a href={href} {...props}>{content}</a>
    return <Link href={href} {...props}>{content}</Link>
}
