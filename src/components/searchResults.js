import { SECTION_OPTIONS, titleForValue } from '@/sanity/schemaTypes/constants'

import LinkCard from './linkCard'

const plural = (count, word) => `${count} ${word}${count === 1 ? '' : 's'}`

export default function SearchResults({ results = [], q, section }) {
    const query = String(q).trim()
    const matches = results.filter((result) => (!section || result.section === section) && `${result.title} ${result.description ?? ''}`.toLowerCase().includes(query.toLowerCase()))
    return (
        <section className='search-results hc-focused flex flex-col gap-30'>
            <h2 className='hc-lead'>{query ? `${plural(matches.length, 'result')} for “${query}”.` : `Browse ${plural(matches.length, 'page')}.`}</h2>
            {!matches.length && <p>Nothing matched. Try a shorter or different word.</p>}
            {matches.length > 0 && (
                <ul className='flex flex-col gap-30'>
                    {matches.map((result) => (
                        <li key={result._id} className='flex flex-col gap-12'>
                            <p className='hc-eyebrow'>{titleForValue(SECTION_OPTIONS, result.section)}</p>
                            <LinkCard card={{ title: result.title, text: result.description, link: { linkType: 'internal', internal: result } }} className='link-card--row' arrow />
                        </li>
                    ))}
                </ul>
            )}
        </section>
    )
}
