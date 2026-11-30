import { card, gettingToKnow, keyed, townCards } from './helpers'

export default async function communityPage(img) {
    return [
        {
            _id: 'communityPage',
            _type: 'communityPage',
            title: 'Life in Helper',
            description: 'Find a place to go, something to do, and useful information for everyday life.',
            aroundTown: {
                heading: 'Around town',
                image: await img('card-parks.jpg', 'Red and tan sandstone boulders dotted with juniper on a hillside under a deep blue sky.'),
                items: await townCards(img),
            },
            highlights: {
                heading: 'Getting to know Helper',
                items: keyed([
                    card('eventsPage', { text: 'Programs, performances, and local gatherings.' }),
                    card('page-venues-and-reservations', { text: 'Find a city space for your event.' }),
                ]),
            },
            gettingToKnow,
        },
    ]
}
