import { card, external, keyed, link, ref } from './helpers'

export default async function eventsPage(img) {
    return [
        {
            _id: 'eventsPage',
            _type: 'eventsPage',
            title: 'Community events',
            description: 'Find programs, performances, and gatherings around Helper.',
            heroTitle: 'Find what’s on',
            heroText: 'Check the city calendar and organizers for current dates, places, and any registration details.',
            heroImage: await img('events-hero.jpg', 'Brick buildings along Helper’s Main Street in evening light, with cliffs rising behind the town.'),
            actions: keyed([external('Official community calendar'), link('page-helper-city-library', 'Library programs')]),
            featured: {
                heading: 'Through the year',
                items: keyed([ref('event-helper-arts-festival'), ref('event-christmas-town')]),
            },
            links: {
                heading: 'Safety and assistance',
                items: keyed([
                    card('page-venues-and-reservations', { title: 'Planning a gathering?', text: 'Find city spaces and ask what your event will need.' }),
                    card('page-meetings-agendas-and-minutes', {
                        title: 'Looking for a public meeting?',
                        text: 'Council and board meetings have their own agendas and official notices.',
                    }),
                ]),
            },
        },
    ]
}
