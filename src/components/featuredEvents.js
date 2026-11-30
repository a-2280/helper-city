import LinkCard from './linkCard'
import SanityImage from './sanityImage'

export default function FeaturedEvents({ heading, items = [] }) {
    if (!items.length) return null
    return (
        <section className='hc-focused flex flex-col gap-60'>
            {heading && <h2 className='hc-section'>{heading}</h2>}
            <ul className='grid grid-2 gap-60 m-grid-1 m-gap-10'>
                {items.map((event) => (
                    <li key={event._id} className='event-card flex flex-col'>
                        <SanityImage image={event.image} sizes='(max-width: 768px) calc(100vw - 80px), 444px' className='event-card-image' contain />
                        <LinkCard card={event} className='link-card--row' titleClass='hc-section' arrow />
                    </li>
                ))}
            </ul>
        </section>
    )
}
