import CardImageSection from '@/components/cardImageSection'
import ContactCta from '@/components/contactCta'
import Gallery from '@/components/gallery'
import HomeHero from '@/components/homeHero'
import NewsSection from '@/components/newsSection'
import Reveal from '@/components/reveal'
import ServicesSection from '@/components/servicesSection'
import Statement from '@/components/statement'
import WhyHelper from '@/components/whyHelper'
import { sanityFetch } from '@/sanity/lib/fetch'
import { seoMetadata } from '@/sanity/lib/metadata'
import { HOME_PAGE_QUERY } from '@/sanity/lib/queries'
import { LINKABLE_TYPES } from '@/sanity/schemaTypes/constants'

import NotFound from './not-found'

const tags = ['siteSettings', 'news', ...LINKABLE_TYPES]

export async function generateMetadata() {
    const page = await sanityFetch(HOME_PAGE_QUERY, tags)
    return seoMetadata(page?.seo)
}

export default async function HomePage() {
    const page = await sanityFetch(HOME_PAGE_QUERY, tags)
    if (!page) return <NotFound />
    return (
        <>
            <HomeHero title={page.title} description={page.description} slides={page.heroSlides} alert={page.alert} welcome={page.welcome} />
            <Statement text={page.statement} />
            <Gallery images={page.gallery} />
            <NewsSection {...page.news} />
            <WhyHelper {...page.whyHelper} />
            <ServicesSection {...page.services} />
            <CardImageSection {...page.explore} small />
            <ContactCta {...page.contactCta} />
            <Reveal />
        </>
    )
}
