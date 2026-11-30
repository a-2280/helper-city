export const slugify = (text) =>
    text
        .toLowerCase()
        .replace(/[’']/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '')

export const ref = (id) => ({ _type: 'reference', _ref: id })

export const keyed = (items) => items.map((item, index) => ({ _key: `k${index}`, ...item }))

export const link = (id, label, icon) => ({ _type: 'link', linkType: 'internal', internal: ref(id), label, icon })

export const external = (label, icon) => ({ _type: 'link', linkType: 'external', label, icon })

export const card = (id, fields) => ({ _type: 'linkCard', ...fields, link: link(id) })

export const routable = (type, title, fields) => ({
    _id: `${type}-${slugify(title)}`,
    _type: type,
    title,
    slug: { _type: 'slug', current: slugify(title) },
    ...fields,
})

export const townCards = async (img) =>
    keyed([
        card('page-parks-and-the-river', {
            text: 'A walk, a place to play, or time outside.',
            image: await img('card-parks.jpg', 'Red and tan sandstone boulders dotted with juniper on a hillside under a deep blue sky.'),
        }),
        card('page-helper-city-library', {
            title: 'Library',
            text: 'Books, programs, and everyday help.',
            image: await img('card-library.jpg', 'Bronze coal-miner statue holding a pickaxe in front of a tan brick building.'),
        }),
        card('page-the-helper-museum', {
            title: 'Helper Museum',
            text: 'Railroads, mining, and the people.',
            image: await img('card-museum.jpg', 'Outdoor display of white mining machinery among autumn-yellow trees.'),
        }),
        card('page-swimming-pool', {
            text: 'Seasonal swimming and group visits.',
            image: await img('card-pool.jpg', 'Helper’s outdoor public pool with water slides and a splash structure below a striped desert cliff.'),
        }),
    ])

export const gettingToKnow = {
    heading: 'Getting to know Helper',
    items: keyed([
        card('page-new-to-helper', { text: 'Utilities, collection, and useful first steps.' }),
        card('page-about-helper', { text: 'The river, railroads, and life in the city today.' }),
    ]),
}

export const textBlock = (text, link) => {
    const index = link ? text.indexOf(link.text) : -1
    const linked = index >= 0
    const spans = linked ? [{ text: text.slice(0, index) }, { text: link.text, marks: ['link'] }, { text: text.slice(index + link.text.length) }] : [{ text }]
    const markDefs = linked ? [{ _key: 'link', _type: 'textLink', linkType: 'external', external: link.href }] : []
    return keyed([{ _type: 'block', style: 'normal', markDefs, children: keyed(spans.map((span) => ({ _type: 'span', marks: [], ...span }))) }])
}
