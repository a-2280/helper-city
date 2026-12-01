import Carousel from './carousel'
import SanityImage from './sanityImage'

export default function WhyHelper({ eyebrow, slides = [] }) {
    if (!slides?.length) return null
    const captions = slides.map((slide) => (
        <div key={slide._key} className='flex flex-col gap-14'>
            {eyebrow && <h2 className='hc-eyebrow'>{eyebrow}</h2>}
            <h3 className='why-title hc-banner-title'>{slide.title}</h3>
            {slide.text && <p className='hc-small'>{slide.text}</p>}
        </div>
    ))
    return (
        <div className='fade--in' data-sal>
            <Carousel label={eyebrow} className='carousel--why hc-wide' pagination captions={captions}>
                {slides.map((slide) => <SanityImage key={slide._key} image={slide.image} sizes='(max-width: 768px) calc(100vw - 40px), min(100vw - 60px, 1668px)' className='carousel-image' />)}
            </Carousel>
        </div>
    )
}
