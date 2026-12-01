import LinkCard from './linkCard'

export default function TileSection({ heading, items = [] }) {
    if (!items.length) return null
    return (
        <section className='hc-focused flex flex-col gap-30'>
            {heading && <h2 className='hc-lead text-center'>{heading}</h2>}
            <ul className='grid grid-2 first-odd-tall gap-30 m-grid-1 m-gap-10'>
                {items.map((item) => <li key={item._key}><LinkCard card={item} className='link-card--tile' titleClass='hc-section' /></li>)}
            </ul>
        </section>
    )
}
