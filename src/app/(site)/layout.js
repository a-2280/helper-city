import { Inter, Montagu_Slab } from 'next/font/google'
import localFont from 'next/font/local'

import Footer from '@/components/footer'
import Header from '@/components/header'
import SmoothScroll from '@/components/smoothScroll'
import { sanityFetch } from '@/sanity/lib/fetch'
import { SITE_SETTINGS_QUERY } from '@/sanity/lib/queries'
import { LINKABLE_TYPES } from '@/sanity/schemaTypes/constants'
import '@/styles/site.scss'

const montagu = Montagu_Slab({ subsets: ['latin'], axes: ['opsz'], variable: '--font-montagu-slab' })
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const fossModern = localFont({
    src: '../../fonts/FOSS MODERN/FOSS-Modern-Bold.woff2',
    weight: '700',
    style: 'normal',
    variable: '--font-foss-modern',
    declarations: [
        { prop: 'ascent-override', value: '101%' },
        { prop: 'descent-override', value: '19%' },
        { prop: 'line-gap-override', value: '0%' },
    ],
})
const settingsTags = ['siteSettings', ...LINKABLE_TYPES]

export async function generateMetadata() {
    const settings = await sanityFetch(SITE_SETTINGS_QUERY, settingsTags)
    const siteTitle = settings?.seo?.title ?? settings?.siteTitle
    return { title: { template: `%s | ${siteTitle}`, default: siteTitle }, description: settings?.seo?.description }
}

export default async function SiteLayout({ children }) {
    const settings = await sanityFetch(SITE_SETTINGS_QUERY, settingsTags)
    return (
        <html lang='en' className={`${montagu.variable} ${inter.variable} ${fossModern.variable}`}>
            <body>
                <SmoothScroll />
                <a href='#main' className='skip-link hc-button'>Skip to content</a>
                <Header {...settings} />
                <main id='main' className='pb-180 m-pb-120'>{children}</main>
                <Footer footer={settings?.footer} contact={settings?.contact} />
            </body>
        </html>
    )
}
