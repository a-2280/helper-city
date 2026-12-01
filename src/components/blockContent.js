import { PortableText } from 'next-sanity'

import CmsLink, { ExternalMark, isWebLink } from './cmsLink'
import SanityImage from './sanityImage'

const components = {
    block: {
        h2: ({ children }) => <h2 className='hc-section fade--in' data-sal>{children}</h2>,
        h3: ({ children }) => <h3 className='hc-title'>{children}</h3>,
        blockquote: ({ children }) => <blockquote className='hc-lead'>{children}</blockquote>,
    },
    marks: {
        textLink: ({ value, children }) => (
            <CmsLink link={value}>
                {children}
                {isWebLink(value) && <ExternalMark />}
            </CmsLink>
        ),
    },
    types: {
        imageWithAlt: ({ value }) => (
            <div className='fade--in' data-sal>
                <SanityImage image={value} sizes='(max-width: 768px) calc(100vw - 40px), 1108px' className='ratio-16-9' />
            </div>
        ),
    },
}

export default function BlockContent({ value, className = 'hc-focused flex flex-col gap-20' }) {
    if (!value?.length) return null
    return (
        <div className={`block-content ${className}`}>
            <PortableText value={value} components={components} />
        </div>
    )
}
