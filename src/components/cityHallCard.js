import { telHref } from '@/sanity/lib/resolveHref'

import CmsLink from './cmsLink'
import SanityImage from './sanityImage'

export default function CityHallCard({ name, address, phone, image, link }) {
    if (!name) return null
    return (
        <section className='city-hall hc-wide'>
            <SanityImage image={image} sizes='(max-width: 768px) calc(100vw - 40px), min(100vw - 60px, 1668px)' className='city-hall-image' preload />
            <div className='city-hall-card flex flex-col gap-30 m-text-center'>
                <div className='flex flex-col gap-6'>
                    <h2 className='city-hall-name hc-section'>{name}</h2>
                    {address && <address className='hc-lead'>{address.replaceAll('\n', ', ')}</address>}
                </div>
                <div className='city-hall-actions flex gap-10 m-flex-col m-gap-6 align-center'>
                    {phone && <a href={telHref(phone)} className='button button--primary hc-button'>Call {phone}</a>}
                    <CmsLink link={link} className='button button--secondary hc-button' />
                </div>
            </div>
        </section>
    )
}
