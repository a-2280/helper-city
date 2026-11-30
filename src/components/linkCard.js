import CmsLink, { ExternalMark, isWebLink } from './cmsLink'
import Icon from './icon'

export default function LinkCard({ card, className = '', titleClass = 'hc-title', arrow, ...props }) {
    const { title, text, icon, link } = card
    const body = (
        <div className='link-card-body'>
            <h3 className={`link-card-title ${titleClass}`}>
                {title}
                {isWebLink(link) && <ExternalMark />}
            </h3>
            <Icon name={icon} />
            {text && <p className='link-card-text'>{text}</p>}
            {arrow && link && (
                <svg className='link-card-arrow' width='37.457' height='37.457' viewBox='0 0 37.457 37.457' fill='currentColor' aria-hidden='true'>
                    <rect width='37.457' height='37.457' rx='18.7285' fillOpacity='0.2' />
                    <path d='M24.1901 12.4726L12.6084 13.2916C12.5198 13.2981 12.4361 13.3359 12.3721 13.3999L10.9197 14.8523C10.7982 14.9738 10.8934 15.1805 11.0641 15.1674L21.8006 14.4092L12.1965 24.0133C12.1243 24.0855 12.1243 24.2036 12.1965 24.2758L13.1812 25.2605C13.2534 25.3328 13.3716 25.3328 13.4438 25.2605L23.0462 15.6581L22.288 26.3946C22.2765 26.5669 22.4816 26.6605 22.6031 26.539L24.1047 25.0373C24.1359 25.0062 24.1556 24.9635 24.1573 24.9192L24.9844 13.267C24.9918 13.1607 24.9763 13.0542 24.939 12.9544C24.9017 12.8547 24.8435 12.7641 24.7682 12.6888C24.6929 12.6135 24.6023 12.5553 24.5026 12.518C24.4029 12.4807 24.2963 12.4652 24.1901 12.4726Z' />
                </svg>
            )}
        </div>
    )
    if (!link) return <div className={`link-card ${className}`}>{body}</div>
    return <CmsLink link={link} className={`link-card ${className}`} {...props}>{body}</CmsLink>
}
