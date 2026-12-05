import Breadcrumbs from './breadcrumbs'
import SanityImage from './sanityImage'

export default function PageHero({ title, intro, image, section, current, compact, looseTitle }) {
    return (
        <section className={`page-hero ${image ? 'page-hero--image' : 'page-hero--plain pt-header'} ${compact ? 'page-hero--compact' : ''}`}>
            <SanityImage image={image} sizes='max(100vw, 165vh)' className='page-hero-image' preload />
            <Breadcrumbs section={section} current={current} className={image ? 'm-hide' : ''} />
            <div className='page-hero-copy'>
                <h1 className={`hc-display ${looseTitle ? 'hc-display--loose' : ''}`}>{title}</h1>
                {intro && <p className={image || compact ? 'hc-lead' : ''}>{intro}</p>}
            </div>
        </section>
    )
}
