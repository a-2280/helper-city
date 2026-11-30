import Link from 'next/link'

import { resolveHref } from '@/sanity/lib/resolveHref'
import { SECTION_OPTIONS } from '@/sanity/schemaTypes/constants'

const chips = [{ title: 'All', value: '' }, ...SECTION_OPTIONS]

export default function SearchForm({ q, section, placeholder }) {
    return (
        <div className='hc-focused flex flex-col gap-24'>
            <form role='search' method='get' className='flex justify-center gap-6 m-flex-col m-gap-10'>
                <label htmlFor='search-query' className='visually-hidden'>Search</label>
                <input id='search-query' type='search' name='q' defaultValue={q} placeholder={placeholder} className='search-input hc-search-input' />
                {section && <input type='hidden' name='section' value={section} />}
                <button type='submit' className='button button--secondary search-submit hc-body'>Search</button>
            </form>
            <nav aria-label='Filter results by section'>
                <ul className='flex flex-wrap justify-center gap-6'>
                    {chips.map((chip) => (
                        <li key={chip.value}>
                            <Link href={{ pathname: resolveHref({ _type: 'searchPage' }), query: { ...(q && { q }), ...(chip.value && { section: chip.value }) } }} aria-current={chip.value === section ? 'page' : undefined} className='search-chip hc-small underline-hover'>{chip.title}</Link>
                        </li>
                    ))}
                </ul>
            </nav>
        </div>
    )
}
