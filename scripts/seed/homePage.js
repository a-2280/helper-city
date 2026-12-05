import { card, external, keyed, link, townCards } from './helpers'

const gallery = [
    ['gallery-01-miner-statue.jpg', 'Bronze coal-miner statue holding a pickaxe against a blue sky beside a brick building.'],
    ['gallery-02-main-street.jpg', 'Historic Main Street storefronts and signs below the mountainside.'],
    ['gallery-03-caboose.jpg', 'Red caboose lettered “Utah Railway Company No. 55”.'],
    ['gallery-04-coal-train.jpg', 'Long coal train crossing the valley below grey badland mountains.'],
    ['gallery-05-tow-truck.jpg', 'Vintage orange tow truck under a Phillips 66 sign, with cliffs behind.'],
    ['gallery-06-railway-tracks.jpg', 'Railway tracks stretching toward the hills at dusk.'],
    ['gallery-07-water-tower.jpg', 'Old water tower below a rocky cliff.'],
    ['gallery-08-workshop.jpg', 'Two older men looking over tools and parts in a brick workshop.'],
    ['gallery-09-hotel-corner.jpg', 'Historic three-storey brick hotel on a corner, with a “La Salle’s” fine food sign.'],
    ['gallery-10-town-and-cliffs.jpg', 'Brick buildings, an American flag and a Hotel sign below a sunlit cliff.'],
    ['gallery-11-fine-arts.jpg', 'The J.C. Penney Co. building, now a fine arts gallery, with a vintage sports car out front.'],
    ['gallery-12-carbon-hotel-sign.jpg', 'Vintage blue “Carbon Hotel” neon sign on a brick wall.'],
    ['gallery-13-gas-station.jpg', 'Restored Conoco gas station under a flat-topped butte.'],
    ['gallery-14-canyon.jpg', 'Pointed rocky peak with pine trees in the foreground.'],
    ['gallery-15-neon-corner.jpg', 'Neon-lit corner at dusk with a Texaco Motor Oil sign, a Coca-Cola mural, an ice-cream stand and string lights.'],
    ['gallery-16-museum.jpg', 'Brick museum building with red awnings and “Museum” signs.'],
    ['gallery-17-main-street-dusk.jpg', 'Modern brick-and-glass building at dusk with curved landscaped walkways.'],
    ['gallery-18-sunset-cliffs.jpg', 'Layered cliffs lit at sunset.'],
    ['gallery-19-mural.jpg', 'Mural reading “Follow your Heart to Helper” with a flower-painted VW bus.'],
]

const whyHelper = [
    ['why-helper-1-crayon-mural.jpg', 'Giant mural of a crayon box reading “Helper Since 1881” painted on a green brick wall.'],
    ['why-helper-2-easel-painting.jpg', 'An oil painting of Helper’s cliffs, ballfield and coal train on an easel, held up in front of the real view.'],
    ['why-helper-3-entrance-sign.jpg', 'The tall “Helper Est. 1915” entrance monument beside the highway, with autumn trees and a hillside behind.'],
]

export default async function homePage(img) {
    return [
        {
            _id: 'homePage',
            _type: 'homePage',
            title: 'Welcome to Helper.',
            description: 'A small city along the river in Carbon County, Utah.',
            heroSlides: keyed([await img('home-hero.jpg', 'A small town of brick buildings beside a winding river with golden autumn trees, below layered red-rock mesas.')]),
            welcome: {
                image: await img('welcome-wildflower.svg', 'Block-print illustration of a flowering wildflower stalk.'),
                actions: keyed([link('visitPage', 'Explore Helper'), link('page-about-helper', 'About our city')]),
            },
            alert: {
                title: 'Volunteer Firefighters',
                text: 'A small city along the river in Carbon County, Utah.',
                tone: 'red',
                actions: keyed([link('page-jobs-and-volunteering', 'Read More'), external('Apply')]),
            },
            statement: 'Explore historic Main Street, local art, and the outdoors. There’s a lot to love about life here.',
            gallery: keyed(await Promise.all(gallery.map(([file, alt]) => img(file, alt)))),
            galleryCredit: 'Steve Maxfield',
            news: {
                heading: 'News & happenings.',
                description: 'Around town and at City Hall.',
                actions: keyed([link('eventsPage')]),
            },
            whyHelper: {
                eyebrow: 'Why Helper?',
                slides: keyed(
                    await Promise.all(
                        whyHelper.map(async ([file, alt]) => ({
                            _type: 'slide',
                            title: 'Artist community',
                            text: 'The artists of Helper, Utah, have spent the last three decades honing strategies to strengthen their rural community—and make the regional market work for them.',
                            image: await img(file, alt),
                        })),
                    ),
                ),
            },
            services: {
                heading: 'City services.',
                description: 'A few things we can help you with.',
                items: keyed([
                    card('paymentsPage', { title: 'Pay a utility bill', text: 'Continue to the city’s payment service.', icon: 'receipt' }),
                    card('service-utilities', { title: 'Start or stop utilities', text: 'Arrange services when you move.', icon: 'user' }),
                    card('service-garbage-collection', { text: 'Collection days and missed pickups.', icon: 'trash' }),
                    card('service-report-a-problem', { text: 'Find the right person to contact.', icon: 'report' }),
                    card('service-building-and-zoning', { text: 'Start a property project.', icon: 'building' }),
                    card('page-meetings-agendas-and-minutes', { title: 'Meetings and agendas', text: 'See what the city is considering.', icon: 'document' }),
                ]),
                allLink: link('servicesPage', 'All city services'),
            },
            explore: {
                heading: 'Make yourself at home.',
                description: 'Find a book, walk by the river, or spend an afternoon exploring the city’s history.',
                image: await img('card-parks.jpg', 'Red and tan sandstone boulders dotted with juniper on a hillside under a deep blue sky.'),
                items: await townCards(img),
            },
        },
    ]
}
