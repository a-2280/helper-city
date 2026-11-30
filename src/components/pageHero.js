import Breadcrumbs from './breadcrumbs'
import SanityImage from './sanityImage'

export default function PageHero({ title, intro, image, section, current }) {
    return (
        <section className={`page-hero ${image ? 'page-hero--image' : ''}`}>
            <SanityImage image={image} sizes='100vw' className='page-hero-image' preload />
            <Breadcrumbs section={section} current={current} className='m-hide' />
            <div className='page-hero-copy'>
                <h1 className='hc-display'>{title}</h1>
                {intro && <p className='hc-lead'>{intro}</p>}
            </div>
        </section>
    )
}
