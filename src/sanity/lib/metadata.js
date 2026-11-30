import { urlFor } from './image'

export const seoMetadata = (seo) => ({
    title: seo?.title,
    description: seo?.description,
    openGraph: seo?.image?.asset && { images: [{ url: urlFor(seo.image).width(1200).height(630).url(), width: 1200, height: 630, alt: seo.image.alt ?? '' }] },
})
