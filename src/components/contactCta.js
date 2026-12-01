import { telHref } from '@/sanity/lib/resolveHref'

import CmsLink from './cmsLink'

export default function ContactCta({ heading, text, phone, link }) {
    if (!heading) return null
    return (
        <section className='hc-focused flex flex-col align-center gap-30 py-60 m-py-0 text-center'>
            <div className='flex flex-col gap-10 fade--in' data-sal>
                <h2 className='hc-statement'>{heading}</h2>
                {text && <p className='hc-lead'>{text}</p>}
            </div>
            <div className='flex flex-wrap justify-center gap-10 m-flex-col m-gap-6 align-center'>
                {phone && <a href={telHref(phone)} className='button button--primary hc-button'>Call {phone}</a>}
                <CmsLink link={link} className='button button--secondary hc-button' />
            </div>
        </section>
    )
}
