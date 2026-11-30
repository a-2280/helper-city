import { card, keyed } from './helpers'

export default async function servicesPage(img) {
    return [
        {
            _id: 'servicesPage',
            _type: 'servicesPage',
            title: 'City services',
            description: 'Start with what you need to do.',
            heroImage: await img('services-hero.jpg', 'A man working at a cluttered workbench in a brick workshop full of tools and parts.'),
            everyday: {
                heading: 'Bills and everyday services',
                items: keyed([
                    card('paymentsPage', { text: 'Utility bills and court payments.', icon: 'receipt' }),
                    card('service-utilities', { text: 'Start, stop, or ask about service.', icon: 'utilities' }),
                    card('service-garbage-collection', { text: 'Collection information and cart problems.', icon: 'trash' }),
                    card('service-streets-and-snow', { text: 'Street work, winter information, and reporting.', icon: 'snow' }),
                ]),
            },
            property: {
                heading: 'Homes, property, and business',
                image: await img('services-property.jpg', 'A row of historic roadside storefronts and a garage below desert hills.'),
                items: keyed([
                    card('service-building-and-zoning', { text: 'City approval and county permits.' }),
                    card('service-business-licenses', { text: 'Opening or renewing a business.' }),
                    card('service-short-term-rentals', { text: 'Start with the property and city requirements.' }),
                ]),
            },
            assistance: {
                heading: 'Safety and assistance',
                items: keyed([
                    card('service-report-a-problem', { text: 'Find the correct response channel.' }),
                    card('service-public-safety', { text: 'Police, fire, and emergency contacts.' }),
                    card('service-court-information', { text: 'Use the court named on your notice.' }),
                    card('service-animal-services', { text: 'Licensing, lost animals, and local rules.' }),
                    card('service-cemetery-information', { text: 'Visiting, records, and arrangements.' }),
                ]),
            },
        },
    ]
}
