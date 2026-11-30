'use client'

import useEmblaCarousel from 'embla-carousel-react'
import Image from 'next/image'
import { Children, useEffect, useState } from 'react'

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function Arrow({ direction, onClick }) {
    return (
        <button type='button' className='carousel-arrow hit-area fade' onClick={onClick} aria-label={direction === 'left' ? 'Previous image' : 'Next image'}>
            <Image src={`/icons/arrow-${direction}.svg`} alt='' width={34} height={34} />
        </button>
    )
}

export default function Carousel({ label, className = '', pagination, captions, children }) {
    const slides = Children.toArray(children)
    const [viewport, api] = useEmblaCarousel({ loop: true })
    const [current, setCurrent] = useState(0)
    const count = slides.length

    useEffect(() => {
        if (!api) return
        const onSelect = () => setCurrent(api.selectedScrollSnap())
        api.on('select', onSelect)
        return () => api.off('select', onSelect)
    }, [api])

    const go = (index) => api?.scrollTo((index + count) % count, reducedMotion())

    const onKeyDown = (event) => {
        if (event.key === 'ArrowLeft') go(current - 1)
        if (event.key === 'ArrowRight') go(current + 1)
    }

    const position = (index) => {
        if (index === current) return 'selected'
        return index === (current - 1 + count) % count ? 'before' : 'after'
    }

    return (
        <section className={`carousel ${className}`} aria-roledescription='carousel' aria-label={label} onKeyDown={count > 1 ? onKeyDown : undefined}>
            <div className='carousel-viewport overflow' ref={viewport}>
                <div className='carousel-track flex'>
                    {slides.map((slide, index) => (
                        <div key={slide.key} className={`carousel-slide ${position(index)}`} role='group' aria-roledescription='slide' aria-label={`${index + 1} of ${count}`}>
                            {slide}
                        </div>
                    ))}
                </div>
            </div>
            {(count > 1 || captions) && (
                <div className='carousel-controls flex align-center gap-20'>
                    {captions && <div aria-live='polite'>{captions[current]}</div>}
                    {count > 1 && (pagination ? (
                        <div role='group' aria-label='Choose an image' className='carousel-pages flex gap-20'>
                            {slides.map((slide, index) => {
                                const number = String(index + 1).padStart(2, '0')
                                return (
                                    <button key={slide.key} type='button' className='carousel-page hc-button' aria-label={`Show image ${number} of ${count}`} aria-current={index === current ? 'true' : undefined} onClick={() => go(index)}>
                                        {number}
                                    </button>
                                )
                            })}
                        </div>
                    ) : (
                        <>
                            <Arrow direction='left' onClick={() => go(current - 1)} />
                            <Arrow direction='right' onClick={() => go(current + 1)} />
                        </>
                    ))}
                </div>
            )}
        </section>
    )
}
