import Callout from '@/components/callout'
import CardImageSection from '@/components/cardImageSection'
import ContactCta from '@/components/contactCta'
import LinkListSection from '@/components/linkListSection'
import PageHero from '@/components/pageHero'
import Reveal from '@/components/reveal'
import { sanityFetch } from '@/sanity/lib/fetch'
import { seoMetadata } from '@/sanity/lib/metadata'
import { VISIT_PAGE_QUERY } from '@/sanity/lib/queries'

import NotFound from '../not-found'

const tags = ['visitPage', 'siteSettings', 'page', 'eventsPage']

export async function generateMetadata() {
    const page = await sanityFetch(VISIT_PAGE_QUERY, tags)
    return seoMetadata(page?.seo)
}

export default async function VisitPage() {
    const page = await sanityFetch(VISIT_PAGE_QUERY, tags)
    if (!page) return <NotFound />
    return (
        <>
            <PageHero title={page.title} intro={page.description} section='visit' />
            <CardImageSection {...page.dayOut} looseHeading />
            <div className='flex flex-col gap-60 m-gap-120'>
                <Callout {...page.planVisit} />
                <LinkListSection {...page.gettingToKnow} />
            </div>
            <ContactCta {...page.contactCta} />
            <Reveal />
        </>
    )
}
