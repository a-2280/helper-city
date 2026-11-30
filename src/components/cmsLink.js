import Link from 'next/link'

import { resolveHref } from '@/sanity/lib/resolveHref'

import Icon from './icon'

export const isWebLink = (link) => link?.linkType === 'external' && /^https?:/.test(link.external ?? '')

export function ExternalMark() {
    return (
        <>
            <span aria-hidden='true'> ↗</span>
            <span className='visually-hidden'> (external site)</span>
        </>
    )
}

export default function CmsLink({ link, children, ...props }) {
    const external = link?.linkType === 'external'
    const href = external ? link.external : resolveHref(link?.internal)
    if (!href) return null
    const content = children ?? (
        <>
            <Icon name={link.icon} size={20} />
            {link.label}
            {isWebLink(link) && <ExternalMark />}
        </>
    )
    if (external) return <a href={href} {...props}>{content}</a>
    return <Link href={href} {...props}>{content}</Link>
}
