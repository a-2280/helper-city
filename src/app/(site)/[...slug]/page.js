import BlockContent from '@/components/blockContent'
import ContactCta from '@/components/contactCta'
import LinkListSection from '@/components/linkListSection'
import Reveal from '@/components/reveal'
import SplitHero from '@/components/splitHero'
import { sanityFetch } from '@/sanity/lib/fetch'
import { seoMetadata } from '@/sanity/lib/metadata'
import { DETAIL_PATHS_QUERY, DETAIL_QUERY } from '@/sanity/lib/queries'
import { LINKABLE_TYPES } from '@/sanity/schemaTypes/constants'

import NotFound, { metadata as notFoundMetadata } from '../not-found'

const tags = ['siteSettings', ...LINKABLE_TYPES]

export const instant = false

export async function generateStaticParams() {
    return sanityFetch(DETAIL_PATHS_QUERY, ['page', 'service'])
}

export async function generateMetadata({ params }) {
    const { slug } = await params
    const page = await sanityFetch(DETAIL_QUERY, tags, { path: slug.join('/') })
    return page ? seoMetadata(page.seo) : notFoundMetadata
}

export default async function DetailPage({ params }) {
    const { slug } = await params
    const page = await sanityFetch(DETAIL_QUERY, tags, { path: slug.join('/') })
    if (!page) return <NotFound />
    return (
        <>
            <SplitHero title={page.heroTitle} text={page.heroText} image={page.image} actions={page.actions} section={page.section} current={page.title} />
            <BlockContent value={page.body} />
            <LinkListSection {...page.links} />
            <ContactCta {...page.contactCta} />
            <Reveal />
        </>
    )
}
