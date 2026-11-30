import CmsLink from './cmsLink'

export default function Callout({ heading, text, actions = [], footnoteLink }) {
    if (!heading) return null
    return (
        <section className='callout flex flex-col align-center gap-60 text-center'>
            <div className='flex flex-col align-center gap-6'>
                <h2 className='hc-heading'>{heading}</h2>
                {text && <p className='callout-text hc-lead'>{text}</p>}
            </div>
            <div className='callout-actions flex flex-col align-center gap-30'>
                {actions.length > 0 && (
                    <ul className='grid grid-3 gap-15 m-grid-1 m-gap-10'>
                        {actions.map((action) => <li key={action._key}><CmsLink link={action} className='callout-action hc-button underline-hover' /></li>)}
                    </ul>
                )}
                <CmsLink link={footnoteLink} className='hc-small hit-area underline-hover' />
            </div>
        </section>
    )
}
