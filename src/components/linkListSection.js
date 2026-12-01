import LinkCard from './linkCard'

const layouts = {
    grid: { section: 'm-gap-24', list: 'grid-2 last-odd-full gap-30 col-gap-60 m-grid-1 m-gap-0 m-rule-bottom', card: 'link-card--row' },
    stack: { section: 'm-gap-24', list: 'gap-30 m-gap-0 m-rule-bottom', card: 'link-card--row' },
    panels: { list: 'gap-14 m-gap-10', card: 'link-card--panel', title: 'hc-banner-title' },
}

export default function LinkListSection({ heading, items = [], layout = 'grid' }) {
    const { section = '', list, card, title } = layouts[layout]
    if (!items.length) return null
    return (
        <section className={`hc-focused flex flex-col gap-30 ${section}`}>
            {heading && <h2 className='hc-lead text-center fade--in' data-sal>{heading}</h2>}
            <ul className={`grid ${list}`}>
                {items.map((item) => <li key={item._key} className='fade--in delay-100' data-sal><LinkCard card={item} className={card} titleClass={title} arrow /></li>)}
            </ul>
        </section>
    )
}
