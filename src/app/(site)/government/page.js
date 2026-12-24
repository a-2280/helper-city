import CardImageSection from '@/components/cardImageSection'
import ContactCta from '@/components/contactCta'
import LinkListSection from '@/components/linkListSection'
import PageHero from '@/components/pageHero'
import Reveal from '@/components/reveal'
import TileSection from '@/components/tileSection'
import { sanityFetch } from '@/sanity/lib/fetch'
import { seoMetadata } from '@/sanity/lib/metadata'
import { GOVERNMENT_PAGE_QUERY } from '@/sanity/lib/queries'

import NotFound from '../not-found'

const tags = ['governmentPage', 'siteSettings', 'page']

export async function generateMetadata() {
    const page = await sanityFetch(GOVERNMENT_PAGE_QUERY, tags)
    return seoMetadata(page?.seo)
}

export default async function GovernmentPage() {
    const page = await sanityFetch(GOVERNMENT_PAGE_QUERY, tags)
    if (!page) return <NotFound />
    return (
        <>
            <PageHero title={page.title} intro={page.description} image={page.heroImage} section='government' looseTitle />
            <TileSection {...page.meetings} />
            <CardImageSection {...page.people} small top looseHeading />
            <LinkListSection {...page.records} />
            <ContactCta {...page.contactCta} />
            <Reveal />
        </>
    )
}
