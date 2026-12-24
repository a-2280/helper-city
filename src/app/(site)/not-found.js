import Link from 'next/link'

import ContactCta from '@/components/contactCta'
import Reveal from '@/components/reveal'
import { sanityFetch } from '@/sanity/lib/fetch'
import { SITE_SETTINGS_QUERY } from '@/sanity/lib/queries'
import { LINKABLE_TYPES } from '@/sanity/schemaTypes/constants'

export const metadata = { title: 'Page not found', robots: { index: false } }

export default async function NotFound() {
    const settings = await sanityFetch(SITE_SETTINGS_QUERY, ['siteSettings', ...LINKABLE_TYPES])
    return (
        <>
            <section className='pt-header'>
                <div className='hc-focused flex flex-col align-center gap-30 py-60 text-center'>
                    <h1 className='hc-display'>Page not found</h1>
                    <Link href='/' className='button button--primary hc-button'>Go to the home page</Link>
                </div>
            </section>
            <ContactCta {...settings?.contactCta} phone={settings?.contact?.phone} />
            <Reveal />
        </>
    )
}
