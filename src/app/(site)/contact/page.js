import Callout from '@/components/callout'
import CityHallCard from '@/components/cityHallCard'
import ContactCta from '@/components/contactCta'
import LinkListSection from '@/components/linkListSection'
import PageHero from '@/components/pageHero'
import Reveal from '@/components/reveal'
import { sanityFetch } from '@/sanity/lib/fetch'
import { seoMetadata } from '@/sanity/lib/metadata'
import { CONTACT_PAGE_QUERY } from '@/sanity/lib/queries'

import NotFound from '../not-found'

const tags = ['contactPage', 'siteSettings', 'page', 'service']

export async function generateMetadata() {
    const page = await sanityFetch(CONTACT_PAGE_QUERY, tags)
    return seoMetadata(page?.seo)
}

export default async function ContactPage() {
    const page = await sanityFetch(CONTACT_PAGE_QUERY, tags)
    if (!page) return <NotFound />
    return (
        <>
            <PageHero title={page.title} intro={page.description} current='Contact' />
            <CityHallCard {...page.cityHall} />
            <LinkListSection {...page.startHere} />
            <Callout {...page.meeting} layout='plain' />
            <Callout {...page.emergency} layout='split' />
            <div className='my-n90'>
                <ContactCta {...page.contactCta} />
            </div>
            <Reveal />
        </>
    )
}
