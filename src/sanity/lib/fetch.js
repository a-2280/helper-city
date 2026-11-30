import { cacheLife, cacheTag } from 'next/cache'

import { client } from './client'

export async function sanityFetch(query, tags, params = {}) {
    'use cache'
    cacheLife('max')
    cacheTag(...tags)
    return client.fetch(query, params)
}
