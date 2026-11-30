import { external, keyed, link } from './helpers'

export default async function siteSettings() {
    return [
        {
            _id: 'siteSettings',
            _type: 'siteSettings',
            siteTitle: 'Helper City',
            mainNav: keyed([
                link('servicesPage', 'Services'),
                link('governmentPage', 'Government'),
                link('communityPage', 'Community'),
                link('visitPage', 'Visit'),
            ]),
            utilityNav: keyed([link('searchPage', 'Search'), link('contactPage', 'Contact')]),
            navButton: link('paymentsPage', 'Pay a utility bill'),
            contact: {
                officeName: 'Helper City Hall',
                address: '58 South Main Street\nHelper, UT 84526',
                phone: '435-472-5391',
            },
            contactCta: {
                heading: 'Need a person?',
                text: 'City Hall can help you find the right service or contact.',
                link: link('contactPage', 'Contact and office information'),
            },
            footer: {
                heading: 'Helper, Utah',
                primaryLinks: keyed([
                    link('contactPage', 'Contact and office information'),
                    link('service-report-a-problem'),
                    link('page-meetings-agendas-and-minutes', 'Meetings and agendas'),
                    link('page-forms-and-documents'),
                ]),
                secondaryLinks: keyed([link('page-about-helper'), link('page-accessibility-and-assistance'), external('Official city website')]),
            },
        },
    ]
}
