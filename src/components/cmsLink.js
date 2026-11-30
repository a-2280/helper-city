import Link from 'next/link'

import { resolveHref } from '@/sanity/lib/resolveHref'

export default function CmsLink({ link, children, ...props }) {
    const label = children ?? link?.label
    if (link?.linkType === 'external') {
        if (!link.external) return null
        const isWeb = link.external.startsWith('http')
        return (
            <a href={link.external} {...props}>
                {label}
                {isWeb && <span aria-hidden='true'> ↗</span>}
                {isWeb && <span className='visually-hidden'> (external site)</span>}
            </a>
        )
    }
    const href = resolveHref(link?.internal)
    if (!href) return null
    return <Link href={href} {...props}>{label}</Link>
}
