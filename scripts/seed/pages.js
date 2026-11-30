import { card, external, keyed, link, routable } from './helpers'

const page = (title, section, description, fields) => routable('page', title, { section, description, ...fields })

export default async function pages(img) {
    return [
        page('About Helper', 'cityInfo', 'A city beside the Price River, shaped by work, people, and the places they share.'),
        page('Accessibility and assistance', 'cityInfo', 'Ask for help finding information or preparing for a city visit.'),
        page('Forms and documents', 'cityInfo', 'Find a document you know, or start with a service for help choosing the right form.'),
        page('Boards and commissions', 'government', 'Learn what city boards do and follow their work.'),
        page('Budget and fees', 'government', 'Find city financial records and ask about a charge for a service.'),
        page('Codes and policies', 'government', 'Find the city’s published rules and distinguish them from proposed changes.'),
        page('Elections and voting', 'government', 'Find current voting information from Carbon County and the State of Utah.'),
        page('Jobs and volunteering', 'government', 'Find ways to work for the city or contribute your time.'),
        page('Mayor and City Council', 'government', 'Find your representatives and follow council business.'),
        page('Meetings, agendas, and minutes', 'government', 'Find how to attend, what is being discussed, and what was decided.'),
        page('Municipal code update', 'government', 'Follow the review of Helper’s local rules and the proposals being considered.'),
        page('Notices and updates', 'government', 'Find service changes, public notices, city news, and bids.'),
        page('Plans and projects', 'government', 'Understand what the city is considering, what has been adopted, and where to follow the work.'),
        page('Public records', 'government', 'Start with published documents. If you cannot find a record, ask the City Recorder for the next step.'),
        page('Helper City Library', 'community', 'Books, information, and a place to learn in the Civic Center on Main Street.'),
        page('New to Helper', 'community', 'Welcome. Here are a few useful places to start.'),
        page('Parks and the river', 'community', 'Find a place to walk, play, gather, or spend time by the Price River.'),
        page('The Helper Museum', 'community', 'Explore the railroads, mines, and people that shaped Helper and Carbon County.'),
        page('Venues and reservations', 'community', 'Find a place for a meeting, performance, family occasion, or community gathering.'),
        page('Plan your visit', 'visit', 'Helper is in Carbon County, along U.S. 6/191. Check your route and the places you plan to visit before you leave.'),
        page('Swimming pool', 'community', 'A summer place to swim, play, and spend time together.', {
            heroText: 'Check with the city for the current season, swim sessions, and admission before you go.',
            image: await img('pool-hero.jpg', 'Helper’s outdoor public pool with lap lanes, water slides and a brick bathhouse below the cliffs.'),
            actions: keyed([link('contactPage', 'Ask about the pool'), external('Official recreation information')]),
            links: {
                heading: 'Plan your visit',
                items: keyed([
                    card('contactPage', { title: 'Before you arrive', text: 'Ask about pool rules and facilities.' }),
                    card('page-venues-and-reservations', { title: 'Groups & private bookings', text: 'Check group times and charges.' }),
                    card('page-venues-and-reservations', { title: 'Other city spaces', text: 'Explore venues for your gathering.' }),
                ]),
            },
        }),
    ]
}
