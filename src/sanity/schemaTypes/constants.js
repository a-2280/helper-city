// Icon names the frontend maps to its own SVGs (from the Figma icon set).
export const ICON_OPTIONS = [
  {title: 'Bill / receipt', value: 'receipt'},
  {title: 'Utilities', value: 'utilities'},
  {title: 'User', value: 'user'},
  {title: 'Garbage', value: 'trash'},
  {title: 'Report a problem', value: 'report'},
  {title: 'Building', value: 'building'},
  {title: 'Document', value: 'document'},
  {title: 'Snow', value: 'snow'},
  {title: 'Calendar', value: 'calendar'},
  {title: 'News', value: 'news'},
  {title: 'Plans', value: 'plans'},
  {title: 'Court / gavel', value: 'gavel'},
  {title: 'Eat', value: 'eat'},
  {title: 'Stay', value: 'stay'},
  {title: 'Search', value: 'search'},
]

// Site sections: breadcrumbs, search labels and the active nav item.
export const SECTION_OPTIONS = [
  {title: 'City information', value: 'cityInfo'},
  {title: 'Services', value: 'services'},
  {title: 'Government', value: 'government'},
  {title: 'Community', value: 'community'},
  {title: 'Visit', value: 'visit'},
]

// Everything an internal link can point to: landing singletons plus routable documents.
export const LINKABLE_TYPES = [
  'homePage',
  'servicesPage',
  'governmentPage',
  'communityPage',
  'eventsPage',
  'visitPage',
  'searchPage',
  'contactPage',
  'paymentsPage',
  'service',
  'page',
]

export const titleForValue = (options, value) =>
  options.find((option) => option.value === value)?.title ?? value
