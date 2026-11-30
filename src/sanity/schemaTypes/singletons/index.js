import {communityPage} from './communityPage'
import {contactPage} from './contactPage'
import {eventsPage} from './eventsPage'
import {governmentPage} from './governmentPage'
import {homePage} from './homePage'
import {paymentsPage} from './paymentsPage'
import {searchPage} from './searchPage'
import {servicesPage} from './servicesPage'
import {siteSettings} from './siteSettings'
import {visitPage} from './visitPage'

// Landing pages, in site navigation order (drives the Studio "Pages" group).
export const pageSingletons = [
  homePage,
  servicesPage,
  governmentPage,
  communityPage,
  eventsPage,
  visitPage,
  searchPage,
  contactPage,
  paymentsPage,
]

export const singletonTypes = [...pageSingletons, siteSettings]

// Each singleton's document ID is its type name.
export const SINGLETON_TYPES = new Set(singletonTypes.map((type) => type.name))
