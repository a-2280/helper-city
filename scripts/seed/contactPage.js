import { card, external, keyed, link, textBlock } from './helpers'

const priceDispatch = { text: '435-637-0890', href: 'tel:4356370890' }

export default async function contactPage(img) {
    return [
        {
            _id: 'contactPage',
            _type: 'contactPage',
            title: 'Contact the city',
            description: 'Start with City Hall, or find the contact for a particular service.',
            cityHall: {
                image: await img(
                    'contact-city-hall.jpg',
                    'Helper’s Main Street looking north toward the sandstone cliffs, with the historic Hotel sign, a Phillips 66 sign and street lamps along the road.',
                ),
                link: external('Official contact information'),
            },
            startHere: {
                heading: 'Find the right place to start',
                items: keyed([
                    card('service-utilities', { title: 'Utility bill or account', text: 'Billing questions and service changes.' }),
                    card('service-building-and-zoning', { title: 'Property or business project', text: 'City requirements and county services.' }),
                    card('page-public-records', { title: 'Meetings or public records', text: 'Find a record or ask the Recorder.' }),
                    card('page-venues-and-reservations', { title: 'A room or outdoor space', text: 'Find reservation information.' }),
                    card('page-helper-city-library', { title: 'Library or museum', text: 'Hours, programs, and visitor information.' }),
                    card('service-report-a-problem', { text: 'Street, garbage, or utility problem? Find the reporting contact.' }),
                ]),
            },
            meeting: {
                heading: 'Coming to a meeting?',
                text: textBlock('Check that meeting’s notice for the venue. The meeting space and City Hall may have different addresses.'),
                actions: keyed([link('page-meetings-agendas-and-minutes', 'Find your meeting')]),
            },
            emergency: {
                heading: 'For an emergency, call 911',
                text: textBlock('Public safety. For an emergency, call 911. For non-emergency police response, call Price Dispatch at 435-637-0890.', priceDispatch),
                actions: keyed([link('service-public-safety', 'Public safety contacts')]),
            },
            contactCta: { text: 'Need a hand finding the right person?' },
        },
    ]
}
