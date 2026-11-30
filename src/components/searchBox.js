import { resolveHref } from '@/sanity/lib/resolveHref'

export default function SearchBox({ q, section, placeholder }) {
    return (
        <form role='search' method='get' action={resolveHref({ _type: 'searchPage' })} className='flex justify-center gap-6 m-flex-col m-gap-10'>
            <label htmlFor='search-query' className='visually-hidden'>Search</label>
            <input id='search-query' type='search' name='q' defaultValue={q} placeholder={placeholder} className='search-input hc-search-input' />
            {section && <input type='hidden' name='section' value={section} />}
            <button type='submit' className='button button--secondary search-submit hc-body'>Search</button>
        </form>
    )
}
