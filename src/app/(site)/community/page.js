import CardImageSection from '@/components/cardImageSection'
import ContactCta from '@/components/contactCta'
import LinkListSection from '@/components/linkListSection'
import PageHero from '@/components/pageHero'
import Reveal from '@/components/reveal'
import { sanityFetch } from '@/sanity/lib/fetch'
import { seoMetadata } from '@/sanity/lib/metadata'
import { COMMUNITY_PAGE_QUERY } from '@/sanity/lib/queries'

import NotFound from '../not-found'

const tags = ['communityPage', 'siteSettings', 'page', 'eventsPage']

export async function generateMetadata() {
    const page = await sanityFetch(COMMUNITY_PAGE_QUERY, tags)
    return seoMetadata(page?.seo)
}

export default async function CommunityPage() {
    const page = await sanityFetch(COMMUNITY_PAGE_QUERY, tags)
    if (!page) return <NotFound />
    return (
        <>
            <PageHero title={page.title} intro={page.description} section='community' />
            <CardImageSection {...page.aroundTown} small />
            <div className='flex flex-col gap-60 m-gap-120'>
                <LinkListSection {...page.highlights} layout='panels' />
                <LinkListSection {...page.gettingToKnow} />
            </div>
            <ContactCta {...page.contactCta} />
            <Reveal />
        </>
    )
}
