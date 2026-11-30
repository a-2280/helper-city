import { external, slugify } from './helpers'

const item = (title, category, description, image, link) => ({ _id: `news-${slugify(title)}`, _type: 'news', title, category, description, image, link })

export default async function news(img) {
    return [
        item(
            'Help shape your community.',
            'getInvolved',
            'The city is accepting applications for the Library Board, Museum Board, and Historic Preservation Committee.',
            await img('news-community.svg', 'Illustration of houses gathered around a tree, with small figures.'),
            external('See the city announcement'),
        ),
        item(
            'More to explore with your library card.',
            'library',
            'Read newspapers, explore archives, and find research resources through the library’s online collection.',
            await img('news-library.svg', 'Illustration of an open book with newspapers and a laptop rising from its pages.'),
            external('Read the library update'),
        ),
        item(
            'Helper’s holiday tradition.',
            'community',
            'Lights, a craft fair, and parades bring people to Main Street each holiday season. Find details from Christmas Town.',
            await img('christmas-truck.svg', 'Illustration of a vintage pickup truck carrying a Christmas tree.'),
            external('See the event schedule'),
        ),
    ]
}
