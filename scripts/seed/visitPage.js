import { card, external, gettingToKnow, keyed, textBlock } from './helpers'

export default async function visitPage(img) {
    return [
        {
            _id: 'visitPage',
            _type: 'visitPage',
            title: 'Spend some time in Helper.',
            description: 'Start on Main Street, explore the museum, or follow the Price River through town.',
            dayOut: {
                heading: 'Make a day of it',
                image: await img(
                    'visit-day-out.jpg',
                    'Historic brick storefronts on Helper’s Main Street, including the Avalon Theatre sign, with parked cars and a rocky mountainside behind.',
                ),
                items: keyed([
                    card('page-the-helper-museum', { title: 'Main Street and the museum', text: 'Get to know the work and people behind the city.' }),
                    card('page-parks-and-the-river', { text: 'Pause by the water or find a place to walk.' }),
                    card('eventsPage', { text: 'See what local organizers have planned.' }),
                ]),
            },
            planVisit: {
                heading: 'Plan your visit',
                text: textBlock('Find road and train information, check opening hours, and contact the places you want to visit.'),
                actions: keyed([external('Find places to eat', 'eat'), external('Find somewhere to stay', 'stay'), external('Explore Carbon County', 'search')]),
                footnoteLink: external('Visitor information'),
            },
            gettingToKnow,
            contactCta: { text: 'Need a hand finding the right person?' },
        },
    ]
}
