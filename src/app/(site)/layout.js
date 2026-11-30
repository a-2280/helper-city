import { Instrument_Sans, Montagu_Slab } from 'next/font/google'

import Footer from '@/components/footer'
import Header from '@/components/header'
import { sanityFetch } from '@/sanity/lib/fetch'
import { SITE_SETTINGS_QUERY } from '@/sanity/lib/queries'
import { LINKABLE_TYPES } from '@/sanity/schemaTypes/constants'
import '@/styles/site.scss'

const montagu = Montagu_Slab({ subsets: ['latin'], variable: '--font-montagu-slab' })
const instrument = Instrument_Sans({ subsets: ['latin'], variable: '--font-instrument-sans' })
const settingsTags = ['siteSettings', ...LINKABLE_TYPES]

export async function generateMetadata() {
    const settings = await sanityFetch(SITE_SETTINGS_QUERY, settingsTags)
    const siteTitle = settings?.seo?.title ?? settings?.siteTitle
    return { title: { template: `%s | ${siteTitle}`, default: siteTitle }, description: settings?.seo?.description }
}

export default async function SiteLayout({ children }) {
    const settings = await sanityFetch(SITE_SETTINGS_QUERY, settingsTags)
    return (
        <html lang='en' className={`${montagu.variable} ${instrument.variable}`}>
            <body>
                <a href='#main' className='skip-link hc-button'>Skip to content</a>
                <Header {...settings} />
                <main id='main' className='flex flex-col gap-180 pb-180 m-gap-120 m-pb-120'>{children}</main>
                <Footer footer={settings?.footer} contact={settings?.contact} />
            </body>
        </html>
    )
}
