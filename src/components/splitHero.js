import Breadcrumbs from './breadcrumbs'
import CmsLink from './cmsLink'
import SanityImage from './sanityImage'

export default function SplitHero({ title, text, image, actions = [], section, current }) {
    return (
        <section className='pt-header'>
            <Breadcrumbs section={section} current={current} />
            <div className='split-hero hc-wide'>
                <SanityImage image={image} sizes='(max-width: 768px) calc(100vw - 40px), 50vw' className='split-hero-image' preload />
                <div className='split-hero-copy flex flex-col gap-30'>
                    <div className='flex flex-col gap-30 m-gap-6'>
                        <h1 className='split-hero-title hc-display'>{title}</h1>
                        {text && <p className='split-hero-text'>{text}</p>}
                    </div>
                    {actions?.length > 0 && (
                        <div className='split-hero-actions flex gap-10 m-flex-col m-gap-6'>
                            {actions.map((action, index) => <CmsLink key={action._key} link={action} className={`button button--${index ? 'secondary' : 'primary'} hc-button`} />)}
                        </div>
                    )}
                </div>
            </div>
        </section>
    )
}
