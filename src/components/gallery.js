import Carousel from './carousel'
import SanityImage from './sanityImage'

export default function Gallery({ images = [] }) {
    if (!images?.length) return null
    return (
        <div className='fade--in' data-sal>
            <Carousel label='Photo gallery' className='carousel--gallery' effect='slide' slidesPerView='auto' centeredSlides>
                {images.map((image) => <SanityImage key={image._key} image={image} sizes='(max-width: 768px) 76vw, 64vw' className='carousel-image' />)}
            </Carousel>
        </div>
    )
}
