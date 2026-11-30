import { notFound } from 'next/navigation'

import Gallery from '@/components/gallery'
import HomeHero from '@/components/homeHero'
import Statement from '@/components/statement'
import { sanityFetch } from '@/sanity/lib/fetch'
import { seoMetadata } from '@/sanity/lib/metadata'
import { HOME_PAGE_QUERY } from '@/sanity/lib/queries'
import { LINKABLE_TYPES } from '@/sanity/schemaTypes/constants'

const tags = ['siteSettings', 'news', ...LINKABLE_TYPES]

export async function generateMetadata() {
    const page = await sanityFetch(HOME_PAGE_QUERY, tags)
    return seoMetadata(page?.seo)
}

export default async function HomePage() {
    const page = await sanityFetch(HOME_PAGE_QUERY, tags)
    if (!page) notFound()
    return (
        <>
            <HomeHero title={page.title} description={page.description} slides={page.heroSlides} alert={page.alert} welcome={page.welcome} />
            <Statement text={page.statement} />
            <Gallery images={page.gallery} />
        </>
    )
}
