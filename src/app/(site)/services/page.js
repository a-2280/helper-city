import { notFound } from 'next/navigation'

import CardImageSection from '@/components/cardImageSection'
import ContactCta from '@/components/contactCta'
import LinkListSection from '@/components/linkListSection'
import PageHero from '@/components/pageHero'
import TileSection from '@/components/tileSection'
import { sanityFetch } from '@/sanity/lib/fetch'
import { SERVICES_PAGE_QUERY } from '@/sanity/lib/queries'

export default async function ServicesPage() {
    const page = await sanityFetch(SERVICES_PAGE_QUERY, ['servicesPage', 'siteSettings', 'service', 'paymentsPage'])
    if (!page) notFound()
    return (
        <>
            <PageHero title={page.title} intro={page.description} image={page.heroImage} section='services' />
            <TileSection {...page.everyday} />
            <CardImageSection {...page.property} />
            <LinkListSection {...page.assistance} />
            <ContactCta {...page.contactCta} />
        </>
    )
}
