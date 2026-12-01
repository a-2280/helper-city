'use client'

import { useState } from 'react'

import LinkCard from './linkCard'
import SanityImage from './sanityImage'

export default function CardImageSection({ heading, description, image, items = [], small }) {
    const [active, setActive] = useState(0)
    if (!items.length) return null
    return (
        <section className='hc-wide flex flex-col gap-60'>
            {heading && (
                <div className='flex flex-col gap-6 rule-top pt-20 m-pt-24'>
                    <h2 className='hc-section'>{heading}</h2>
                    {description && <p className='hc-lead'>{description}</p>}
                </div>
            )}
            <div className={`card-image ${small ? 'card-image--small' : ''}`}>
                <SanityImage image={items[active].image ?? image} sizes='(max-width: 768px) calc(100vw - 40px), min(100vw - 60px, 1668px)' className='card-image-photo' />
                <ul className='card-image-cards'>
                    {items.map((item, index) => (
                        <li key={item._key}>
                            <LinkCard card={item} className={`link-card--banner ${index === active ? 'active' : ''}`} titleClass={small ? 'hc-caps' : 'hc-banner-title'} arrow onMouseEnter={() => setActive(index)} onFocus={() => setActive(index)} />
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}
