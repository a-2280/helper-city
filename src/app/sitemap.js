import { siteUrl } from '@/sanity/env'
import { sanityFetch } from '@/sanity/lib/fetch'
import { SITEMAP_QUERY } from '@/sanity/lib/queries'
import { resolveHref } from '@/sanity/lib/resolveHref'
import { LINKABLE_TYPES } from '@/sanity/schemaTypes/constants'

export default async function sitemap() {
    const docs = await sanityFetch(SITEMAP_QUERY, LINKABLE_TYPES)
    return docs.map((doc) => ({ url: `${siteUrl}${resolveHref(doc)}`, lastModified: doc._updatedAt }))
}
