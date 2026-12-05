import BlockContent from './blockContent'
import CmsLink, { linkHref } from './cmsLink'

const layouts = {
    panel: { section: 'callout--panel flex-col align-center gap-6 text-center', heading: 'hc-heading', text: 'callout-text hc-lead', body: 'w-full align-center gap-60', list: 'grid grid-3 gap-15 m-grid-1 m-gap-10', action: 'callout-action hc-button underline-hover' },
    plain: { section: 'hc-focused flex-col align-center gap-6 m-gap-10 text-center', heading: 'hc-heading', text: 'callout-text hc-lead', body: 'align-center gap-30', list: 'flex justify-center', action: 'button button--primary hc-button' },
    split: { section: 'callout--split hc-focused align-center space-between gap-30 m-flex-col m-gap-60', heading: 'callout-heading hc-statement', text: '', body: 'callout-body gap-30 m-gap-24', list: 'flex', action: 'button button--inverse hc-button underline-hover' },
}

export default function Callout({ heading, text, actions = [], footnoteLink, layout = 'panel' }) {
    const styles = layouts[layout]
    const links = actions.filter(linkHref)
    if (!heading) return null
    return (
        <section className={`flex ${styles.section}`}>
            <h2 className={`${styles.heading} fade--in`} data-sal>{heading}</h2>
            <div className={`flex flex-col ${styles.body}`}>
                <BlockContent value={text} className={styles.text} />
                {(links.length > 0 || linkHref(footnoteLink)) && (
                    <div className='callout-actions flex flex-col align-center gap-30'>
                        {links.length > 0 && <ul className={styles.list}>{links.map((action) => <li key={action._key}><CmsLink link={action} className={styles.action} /></li>)}</ul>}
                        <CmsLink link={footnoteLink} className='hc-small hit-area underline-hover' />
                    </div>
                )}
            </div>
        </section>
    )
}
