import Carousel from './carousel'
import CmsLink, { linkHref } from './cmsLink'
import HomeAlert from './homeAlert'
import SanityImage from './sanityImage'

function Actions({ actions = [] }) {
    const links = actions.filter(linkHref)
    if (!links.length) return null
    return (
        <div className='flex flex-wrap gap-10 m-gap-6'>
            {links.map((action, index) => <CmsLink key={action._key} link={action} className={`button button--compact button--${index ? 'outline' : 'fill'} hc-button hc-button--compact hit-area`} />)}
        </div>
    )
}

export default function HomeHero({ title, description, slides = [], alert, welcome }) {
    const alertId = [alert?.title, alert?.text].join('|')
    return (
        <section className='home-hero flex flex-col'>
            <div className='home-hero-cards flex flex-col gap-15 m-gap-14'>
                {alert?.title && (
                    <HomeAlert key={alertId} id={alertId} tone={alert.tone ?? 'red'}>
                        <div className='flex flex-col gap-10'>
                            <p id='home-alert-title' className='home-alert-title hc-title-24'>{alert.title}</p>
                            {alert.text && <p className='home-alert-text hc-small'>{alert.text}</p>}
                        </div>
                        <Actions actions={alert.actions} />
                    </HomeAlert>
                )}
                <div className='home-card home-welcome flex gap-20'>
                    {welcome?.image?.asset && (
                        <div className='home-welcome-art m-hide'>
                            <SanityImage image={welcome.image} sizes='183px' className='home-welcome-art-image' contain decorative />
                        </div>
                    )}
                    <div className='home-welcome-copy flex flex-col'>
                        <div className='flex flex-col gap-10'>
                            <h1 className='home-welcome-title hc-title'>{title}</h1>
                            {description && <p className='home-welcome-text'>{description}</p>}
                        </div>
                        <Actions actions={welcome?.actions} />
                    </div>
                </div>
            </div>
            {slides?.length > 0 && (
                <Carousel label='Photos of Helper' className='carousel--hero' pagination>
                    {slides.map((slide, index) => <SanityImage key={slide._key} image={slide} sizes='max(100vw, 165vh)' className='carousel-image' preload={index === 0} />)}
                </Carousel>
            )}
        </section>
    )
}
