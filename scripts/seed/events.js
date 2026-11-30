import { slugify } from './helpers'

const event = (title, description, image) => ({ _id: `event-${slugify(title)}`, _type: 'event', title, description, image })

export default async function events(img) {
    return [
        event(
            'Helper Arts Festival',
            'Explore festival dates and programs.',
            await img('arts-festival.svg', 'Illustration of an artist’s palette and a framed picture on an easel, with bunting and leaves.'),
        ),
        event('Christmas Town', 'Find dates and festive events.', await img('christmas-truck.svg', 'Illustration of a vintage pickup truck carrying a Christmas tree.')),
    ]
}
