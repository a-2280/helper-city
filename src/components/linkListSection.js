import LinkCard from './linkCard'

export default function LinkListSection({ heading, items = [] }) {
    if (!items.length) return null
    return (
        <section className='hc-focused flex flex-col gap-30 m-gap-24'>
            {heading && <h2 className='hc-lead text-center'>{heading}</h2>}
            <ul className='grid grid-2 last-odd-full gap-30 col-gap-60 m-grid-1 m-gap-0 m-rule-bottom'>
                {items.map((item) => <li key={item._key}><LinkCard card={item} className='link-card--row' arrow /></li>)}
            </ul>
        </section>
    )
}
