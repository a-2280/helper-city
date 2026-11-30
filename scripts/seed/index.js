import { createReadStream } from 'node:fs'
import { join } from 'node:path'
import { getCliClient } from 'sanity/cli'

import { apiVersion } from '../../src/sanity/env'
import communityPage from './communityPage'
import contactPage from './contactPage'
import events from './events'
import eventsPage from './eventsPage'
import governmentPage from './governmentPage'
import homePage from './homePage'
import news from './news'
import pages from './pages'
import paymentsPage from './paymentsPage'
import searchPage from './searchPage'
import services from './services'
import servicesPage from './servicesPage'
import siteSettings from './siteSettings'
import visitPage from './visitPage'

const builders = [siteSettings, homePage, servicesPage, governmentPage, communityPage, eventsPage, visitPage, searchPage, contactPage, paymentsPage, services, pages, news, events]

const client = getCliClient({ apiVersion })
const uploads = new Map()

const upload = async (file) => {
    const stream = createReadStream(join(process.cwd(), 'scripts/seed/images', file))
    const asset = await client.assets.upload('image', stream, { filename: file })
    return asset._id
}

const img = async (file, alt) => {
    if (!uploads.has(file)) uploads.set(file, upload(file))
    return { _type: 'imageWithAlt', asset: { _type: 'reference', _ref: await uploads.get(file) }, alt }
}

const seed = async () => {
    const docs = (await Promise.all(builders.map((build) => build(img)))).flat()
    const transaction = client.transaction()
    docs.forEach((doc) => transaction.createOrReplace(doc))
    await transaction.commit()
    console.log(`Seeded ${docs.length} documents and ${uploads.size} images.`)
}

seed()
