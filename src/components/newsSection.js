import { NEWS_CATEGORY_OPTIONS, titleForValue } from '@/sanity/schemaTypes/constants'

import CmsLink from './cmsLink'
import SanityImage from './sanityImage'

export default function NewsSection({ heading, description, actions = [], items = [] }) {
    if (!items?.length) return null
    return (
        <section className='hc-wide flex flex-col gap-90 m-gap-30'>
            <div className='flex align-start space-between rule-top pt-30 m-flex-col m-gap-24 m-pt-24 fade--in' data-sal>
                <div className='flex flex-col gap-6'>
                    <h2 className='hc-section'>{heading}</h2>
                    {description && <p className='hc-lead'>{description}</p>}
                </div>
                {actions?.length > 0 && (
                    <div className='flex gap-10 m-gap-6'>
                        {actions.map((action, index) => <CmsLink key={action._key} link={action} className={`button button--compact button--${actions.length > 1 && !index ? 'primary' : 'secondary'} hc-button hc-button--compact hit-area`} />)}
                    </div>
                )}
            </div>
            <ul className='news-list flex justify-center gap-30 m-flex-col'>
                {items.map((item) => (
                    <li key={item._id} className='fade--in delay-100' data-sal>
                        <article className='flex flex-col gap-14'>
                            <SanityImage image={item.image} sizes='213px' className='news-image' contain />
                            {item.category && <p className='hc-eyebrow'>{titleForValue(NEWS_CATEGORY_OPTIONS, item.category)}</p>}
                            <h3 className='news-title hc-banner-title'>{item.title}</h3>
                            <div className='hc-small'>
                                {item.description && <p>{item.description}</p>}
                                <CmsLink link={item.link} className='underline-hover' />
                            </div>
                        </article>
                    </li>
                ))}
            </ul>
        </section>
    )
}
