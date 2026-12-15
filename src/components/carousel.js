'use client'

import Image from 'next/image'
import { Children, useState } from 'react'
import { A11y, EffectFade, Keyboard, Navigation, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/effect-fade'

const modules = typeof window === 'undefined' ? [] : [Navigation, Pagination, Keyboard, A11y, EffectFade]
const fadeEffect = { crossFade: true }
const keyboard = { enabled: false, onlyInViewport: false, pageUpDown: false }
const arrowLabels = { left: 'Previous image', right: 'Next image' }
const a11y = { itemRoleDescriptionMessage: 'slide', slideLabelMessage: '{{index}} of {{slidesLength}}', prevSlideMessage: arrowLabels.left, nextSlideMessage: arrowLabels.right }

const reduceMotion = (swiper) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) swiper.params.speed = 0
}

function Arrow({ direction }) {
    return (
        <button type='button' className={`carousel-arrow carousel-arrow--${direction} hit-area fade`} aria-label={arrowLabels[direction]}>
            <Image src={`/icons/arrow-${direction}.svg`} alt='' width={34} height={34} />
        </button>
    )
}

export default function Carousel({ label, className = '', pagination, captions, children, ...options }) {
    const slides = Children.toArray(children)
    const [swiper, setSwiper] = useState(null)
    const [current, setCurrent] = useState(0)
    const count = slides.length
    const many = count > 1

    const renderBullet = (index, bulletClass) => {
        const number = String(index + 1).padStart(2, '0')
        return `<button type='button' class='${bulletClass} carousel-page hc-button' aria-label='Show image ${number} of ${count}'><span>${number}</span></button>`
    }

    return (
        <section className={`carousel ${className}`} aria-roledescription='carousel' aria-label={label} onFocus={() => swiper?.keyboard.enable()} onBlur={() => swiper?.keyboard.disable()}>
            <Swiper
                modules={modules}
                effect='fade'
                fadeEffect={fadeEffect}
                speed={650}
                loop={many}
                a11y={a11y}
                keyboard={keyboard}
                navigation={many && !pagination && { prevEl: '.carousel-arrow--left', nextEl: '.carousel-arrow--right' }}
                pagination={many && !!pagination && { el: '.carousel-pages', clickable: true, renderBullet }}
                onBeforeInit={reduceMotion}
                onSwiper={setSwiper}
                onSlideChange={(instance) => setCurrent(instance.realIndex)}
                {...options}
            >
                {slides.map((slide) => <SwiperSlide key={slide.key}>{slide}</SwiperSlide>)}
                {(many || captions) && (
                    <div className='carousel-controls swiper-no-swiping flex align-center gap-20'>
                        {captions && <div aria-live='polite'>{captions[current]}</div>}
                        {many && (pagination ? <div role='group' aria-label='Choose an image' className='carousel-pages flex gap-20' /> : <><Arrow direction='left' /><Arrow direction='right' /></>)}
                    </div>
                )}
            </Swiper>
        </section>
    )
}
