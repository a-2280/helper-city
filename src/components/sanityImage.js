import Image from 'next/image'

import { urlFor } from '@/sanity/lib/image'

export default function SanityImage({ image, sizes, className = '', preload, decorative, contain }) {
    if (!image?.asset) return null
    const position = image.hotspot && `${image.hotspot.x * 100}% ${image.hotspot.y * 100}%`
    return (
        <div className={`pos-rel overflow ${className}`}>
            <Image src={urlFor(image).url()} alt={decorative ? '' : (image.alt ?? '')} fill sizes={sizes} loading={preload ? 'eager' : 'lazy'} fetchPriority={preload ? 'high' : 'auto'} style={{ objectFit: contain ? 'contain' : 'cover', objectPosition: position }} />
        </div>
    )
}
