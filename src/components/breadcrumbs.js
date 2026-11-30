import Link from 'next/link'

import { SECTION_PATHS } from '@/sanity/lib/resolveHref'
import { SECTION_OPTIONS, titleForValue } from '@/sanity/schemaTypes/constants'

export default function Breadcrumbs({ section, current, className = '' }) {
    const sectionLabel = titleForValue(SECTION_OPTIONS, section)
    const sectionHref = SECTION_PATHS[section]
    return (
        <nav aria-label='Breadcrumb' className={`breadcrumbs hc-small ${className}`}>
            <ol className='flex'>
                <li><Link href='/' className='hit-area underline-hover'>Home</Link></li>
                {current && sectionHref && <li><Link href={sectionHref} className='hit-area underline-hover'>{sectionLabel}</Link></li>}
                <li aria-current='page'>{current ?? sectionLabel}</li>
            </ol>
        </nav>
    )
}
