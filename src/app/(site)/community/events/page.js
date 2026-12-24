import ContactCta from '@/components/contactCta'
import FeaturedEvents from '@/components/featuredEvents'
import LinkListSection from '@/components/linkListSection'
import Reveal from '@/components/reveal'
import SplitHero from '@/components/splitHero'
import { sanityFetch } from '@/sanity/lib/fetch'
import { seoMetadata } from '@/sanity/lib/metadata'
import { EVENTS_PAGE_QUERY } from '@/sanity/lib/queries'

import NotFound from '../../not-found'

const tags = ['eventsPage', 'siteSettings', 'event', 'page']

export async function generateMetadata() {
    const page = await sanityFetch(EVENTS_PAGE_QUERY, tags)
    return seoMetadata(page?.seo)
}

export default async function EventsPage() {
    const page = await sanityFetch(EVENTS_PAGE_QUERY, tags)
    if (!page) return <NotFound />
    return (
        <>
            <SplitHero title={page.heroTitle} text={page.heroText} image={page.heroImage} actions={page.actions} section='community' current={page.title} />
            <FeaturedEvents {...page.featured} />
            <LinkListSection {...page.links} layout='stack' />
            <ContactCta {...page.contactCta} />
            <Reveal />
        </>
    )
}
