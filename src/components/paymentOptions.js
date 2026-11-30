import CmsLink from './cmsLink'
import Icon from './icon'

export default function PaymentOptions({ heading, options = [] }) {
    if (!options.length) return null
    return (
        <section className='hc-focused flex flex-col align-center gap-60 m-gap-30'>
            {heading && <h2 className='payment-heading hc-lead'>{heading}</h2>}
            <ul className='grid grid-2 gap-60 m-grid-1 m-gap-14'>
                {options.map((option) => (
                    <li key={option._key} className='payment-option flex flex-col align-center gap-60 text-center'>
                        <div className='flex flex-col align-center gap-6 m-gap-12'>
                            <h3 className='payment-title hc-title'>{option.title}</h3>
                            {option.text && <p className='payment-text hc-small'>{option.text}</p>}
                        </div>
                        <Icon name={option.icon} />
                        <div className='flex flex-col align-center gap-20 m-gap-24'>
                            <div className='flex flex-col align-center gap-10 m-gap-14'>
                                <CmsLink link={option.button} className='button button--primary hc-button' />
                                <CmsLink link={option.helpLink} className='hc-small hit-area underline-hover' />
                            </div>
                            {option.note && <p className='hc-eyebrow'>{option.note}</p>}
                        </div>
                    </li>
                ))}
            </ul>
        </section>
    )
}
