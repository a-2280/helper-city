import CmsLink from './cmsLink'
import LinkCard from './linkCard'
import SearchBox from './searchBox'

export default function ServicesSection({ heading, description, searchPlaceholder, items = [], allLink }) {
    if (!items?.length) return null
    return (
        <section className='hc-focused flex flex-col gap-90 py-60 m-gap-60 m-py-0'>
            <div className='flex flex-col gap-24 text-center'>
                <div className='flex flex-col gap-6 fade--in' data-sal>
                    <h2 className='hc-statement'>{heading}</h2>
                    {description && <p className='hc-lead'>{description}</p>}
                </div>
                <SearchBox placeholder={searchPlaceholder} />
            </div>
            <div className='flex flex-col gap-30 m-gap-24'>
                <ul className='grid grid-3 gap-15 m-grid-1 m-gap-10'>
                    {items.map((item) => <li key={item._key} className='fade--in delay-100' data-sal><LinkCard card={item} className='link-card--service' titleClass='hc-button' /></li>)}
                </ul>
                <CmsLink link={allLink} className='button button--secondary button--compact hc-button hc-button--compact hit-area self-center' />
            </div>
        </section>
    )
}
