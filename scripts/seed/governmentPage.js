import { card, keyed } from './helpers'

export default async function governmentPage(img) {
    return [
        {
            _id: 'governmentPage',
            _type: 'governmentPage',
            title: 'City government',
            description: 'Follow city decisions, find a record, and see how to take part.',
            heroImage: await img('government-hero.jpg', 'Bronze statue of a coal miner holding a pickaxe, seen from below against a blue sky beside a tan brick building.'),
            meetings: {
                heading: 'Meetings and decisions',
                items: keyed([
                    card('page-meetings-agendas-and-minutes', { text: 'Find attendance details and the records of a decision.', icon: 'calendar' }),
                    card('page-notices-and-updates', { title: 'Notices & updates', text: 'Read public notices, service changes, and bids.', icon: 'news' }),
                    card('page-plans-and-projects', { title: 'Plans & projects', text: 'Understand the work and its status.', icon: 'plans' }),
                ]),
            },
            people: {
                heading: 'People and participation',
                description: 'Meet your representatives, explore ways to get involved, and find voting information.',
                image: await img('government-people.jpg', 'Red-brick buildings on Helper’s Main Street with a Hotel sign and an American flag, below a tall sandstone cliff at dusk.'),
                items: keyed([
                    card('page-mayor-and-city-council', { title: 'Mayor & City Council', text: 'A walk, a place to play, or time outside.' }),
                    card('page-boards-and-commissions', { title: 'Boards & commissions', text: 'Books, programs, and everyday help.' }),
                    card('page-jobs-and-volunteering', { title: 'Jobs & volunteering', text: 'Railroads, mining, and the people.' }),
                    card('page-elections-and-voting', { title: 'Elections & voting', text: 'Seasonal swimming and group visits.' }),
                ]),
            },
            records: {
                heading: 'Records, spending, and rules',
                items: keyed([
                    card('page-public-records', { text: 'Find a document or ask how to request one.' }),
                    card('page-budget-and-fees', { text: 'Financial records and current charges.' }),
                    card('page-codes-and-policies', { text: 'Adopted rules and proposed changes.' }),
                ]),
            },
        },
    ]
}
