import { notFound } from 'next/navigation'

import CardImageSection from '@/components/cardImageSection'
import ContactCta from '@/components/contactCta'
import LinkListSection from '@/components/linkListSection'
import PageHero from '@/components/pageHero'
import TileSection from '@/components/tileSection'
import { sanityFetch } from '@/sanity/lib/fetch'
import { seoMetadata } from '@/sanity/lib/metadata'
import { GOVERNMENT_PAGE_QUERY } from '@/sanity/lib/queries'

const tags = ['governmentPage', 'siteSettings', 'page']

export async function generateMetadata() {
    const page = await sanityFetch(GOVERNMENT_PAGE_QUERY, tags)
    return seoMetadata(page?.seo)
}

export default async function GovernmentPage() {
    const page = await sanityFetch(GOVERNMENT_PAGE_QUERY, tags)
    if (!page) notFound()
    return (
        <>
            <PageHero title={page.title} intro={page.description} image={page.heroImage} section='government' />
            <TileSection {...page.meetings} />
            <CardImageSection {...page.people} />
            <LinkListSection {...page.records} />
            <ContactCta {...page.contactCta} />
        </>
    )
}
