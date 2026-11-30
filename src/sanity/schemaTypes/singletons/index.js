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

export const SINGLETON_TYPES = new Set(singletonTypes.map((type) => type.name))
