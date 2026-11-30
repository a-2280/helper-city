const SINGLETON_PATHS = {
    homePage: '/',
    servicesPage: '/services',
    governmentPage: '/government',
    communityPage: '/community',
    eventsPage: '/community/events',
    visitPage: '/visit',
    searchPage: '/search',
    contactPage: '/contact',
    paymentsPage: '/services/payments',
}

export const SECTION_PATHS = {
    cityInfo: '',
    services: '/services',
    government: '/government',
    community: '/community',
    visit: '/visit',
}

export const resolveHref = (doc) => {
    if (doc?._type === 'service') return `/services/${doc.slug}`
    if (doc?._type === 'page') return `${SECTION_PATHS[doc.section]}/${doc.slug}`
    return SINGLETON_PATHS[doc?._type] ?? null
}

export const telHref = (phone) => `tel:${phone.replace(/\D/g, '')}`
