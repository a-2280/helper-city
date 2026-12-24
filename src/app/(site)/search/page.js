import ContactCta from '@/components/contactCta'
import PageHero from '@/components/pageHero'
import Reveal from '@/components/reveal'
import SearchForm from '@/components/searchForm'
import SearchResults from '@/components/searchResults'
import { sanityFetch } from '@/sanity/lib/fetch'
import { seoMetadata } from '@/sanity/lib/metadata'
import { SEARCH_PAGE_QUERY } from '@/sanity/lib/queries'
import { LINKABLE_TYPES } from '@/sanity/schemaTypes/constants'

import NotFound from '../not-found'

const tags = ['siteSettings', ...LINKABLE_TYPES]

export const instant = false

export async function generateMetadata() {
    const page = await sanityFetch(SEARCH_PAGE_QUERY, tags)
    return seoMetadata(page?.seo)
}

export default async function SearchPage({ searchParams }) {
    const page = await sanityFetch(SEARCH_PAGE_QUERY, tags)
    if (!page) return <NotFound />
    const { q = '', section = '' } = await searchParams
    return (
        <>
            <div className='flex flex-col gap-60 m-gap-30'>
                <PageHero title={page.title} intro={page.description} current='Search' compact />
                <SearchForm q={q} section={section} placeholder={page.searchPlaceholder} />
            </div>
            <SearchResults results={page.results} q={q} section={section} />
            <ContactCta {...page.contactCta} />
            <Reveal />
        </>
    )
}
