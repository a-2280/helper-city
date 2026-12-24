import ContactCta from '@/components/contactCta'
import PageHero from '@/components/pageHero'
import PaymentOptions from '@/components/paymentOptions'
import Reveal from '@/components/reveal'
import { sanityFetch } from '@/sanity/lib/fetch'
import { seoMetadata } from '@/sanity/lib/metadata'
import { PAYMENTS_PAGE_QUERY } from '@/sanity/lib/queries'

import NotFound from '../../not-found'

const tags = ['paymentsPage', 'siteSettings', 'service', 'page']

export async function generateMetadata() {
    const page = await sanityFetch(PAYMENTS_PAGE_QUERY, tags)
    return seoMetadata(page?.seo)
}

export default async function PaymentsPage() {
    const page = await sanityFetch(PAYMENTS_PAGE_QUERY, tags)
    if (!page) return <NotFound />
    return (
        <>
            <PageHero title={page.title} intro={page.description} section='services' current={page.title} />
            <PaymentOptions heading={page.heading} options={page.options} />
            <div className='my-n90'>
                <ContactCta {...page.contactCta} />
            </div>
            <Reveal />
        </>
    )
}
