import {defineQuery} from 'next-sanity'

const image = `
  asset,
  hotspot,
  crop,
  alt,
  caption,
  "lqip": asset->metadata.lqip,
  "dimensions": asset->metadata.dimensions
`

const link = `
  "label": coalesce(label, internal->title),
  icon,
  linkType,
  external,
  "internal": internal->{_type, title, "slug": slug.current, section}
`

const linkCard = `
  _key,
  icon,
  "title": coalesce(title, link.internal->title),
  "text": coalesce(text, link.internal->description),
  image{${image}},
  link{${link}}
`

const actions = `actions[]{_key, ${link}}`

const tileSection = `{heading, items[]{${linkCard}}}`

const linkListSection = `{heading, items[]{${linkCard}}}`

const cardImageSection = `{
  heading,
  description,
  image{${image}},
  items[]{${linkCard}}
}`

const portableText = (field) => `${field}[]{
  ...,
  markDefs[]{
    ...,
    _type == "textLink" => {"internal": internal->{_type, title, "slug": slug.current, section}}
  }
}`

const callout = `{
  heading,
  ${portableText('text')},
  ${actions},
  footnoteLink{${link}}
}`

const settings = `*[_id == "siteSettings"][0]`

const contactCta = `
  "contactCta": {
    "heading": coalesce(contactCta.heading, ${settings}.contactCta.heading),
    "text": coalesce(contactCta.text, ${settings}.contactCta.text),
    "phone": ${settings}.contact.phone,
    "link": coalesce(contactCta.link, ${settings}.contactCta.link){${link}}
  }
`

const seo = (imageField = 'image', titleField = 'title') => `
  "seo": {
    "title": coalesce(seo.title, ${titleField}),
    "description": coalesce(seo.description, description, ${settings}.seo.description),
    "image": coalesce(seo.image, ${imageField}, ${settings}.seo.image, *[_id == "homePage"][0].heroSlides[0]){${image}}
  }
`

const landingHeader = `_id, _type, title, description`

const heroCopy = `"heroTitle": coalesce(heroTitle, title), "heroText": coalesce(heroText, description)`

export const SITE_SETTINGS_QUERY = defineQuery(`${settings}{
  siteTitle,
  mainNav[]{_key, ${link}},
  utilityNav[]{_key, ${link}},
  navButton{${link}},
  contact,
  contactCta{heading, text, link{${link}}},
  footer{
    heading,
    primaryLinks[]{_key, ${link}},
    secondaryLinks[]{_key, ${link}}
  },
  seo{title, description, image{${image}}}
}`)

export const HOME_PAGE_QUERY = defineQuery(`*[_id == "homePage"][0]{
  ${landingHeader},
  heroSlides[]{_key, ${image}},
  welcome{image{${image}}, ${actions}},
  alert{title, text, tone, ${actions}},
  statement,
  gallery[]{_key, ${image}},
  galleryCredit,
  news{
    heading,
    description,
    ${actions},
    "items": *[_type == "news" && defined(date)] | order(date desc)[0...3]{
      _id,
      title,
      date,
      category,
      description,
      image{${image}},
      link{${link}}
    }
  },
  whyHelper{eyebrow, slides[]{_key, title, text, image{${image}}}},
  services{
    heading,
    description,
    "searchPlaceholder": *[_id == "searchPage"][0].searchPlaceholder,
    items[]{${linkCard}},
    allLink{${link}}
  },
  explore${cardImageSection},
  ${contactCta},
  ${seo('heroSlides[0]', `${settings}.siteTitle`)}
}`)

export const SERVICES_PAGE_QUERY = defineQuery(`*[_id == "servicesPage"][0]{
  ${landingHeader},
  heroImage{${image}},
  everyday${tileSection},
  property${cardImageSection},
  assistance${linkListSection},
  ${contactCta},
  ${seo('heroImage')}
}`)

export const GOVERNMENT_PAGE_QUERY = defineQuery(`*[_id == "governmentPage"][0]{
  ${landingHeader},
  heroImage{${image}},
  meetings${tileSection},
  people${cardImageSection},
  records${linkListSection},
  ${contactCta},
  ${seo('heroImage')}
}`)

export const COMMUNITY_PAGE_QUERY = defineQuery(`*[_id == "communityPage"][0]{
  ${landingHeader},
  aroundTown${cardImageSection},
  highlights${linkListSection},
  gettingToKnow${linkListSection},
  ${contactCta},
  ${seo('aroundTown.image')}
}`)

export const EVENTS_PAGE_QUERY = defineQuery(`*[_id == "eventsPage"][0]{
  ${landingHeader},
  ${heroCopy},
  heroImage{${image}},
  ${actions},
  featured{
    heading,
    items[]->{_id, title, "text": description, image{${image}}, link{${link}}}
  },
  links${linkListSection},
  ${contactCta},
  ${seo('heroImage')}
}`)

export const VISIT_PAGE_QUERY = defineQuery(`*[_id == "visitPage"][0]{
  ${landingHeader},
  dayOut${cardImageSection},
  planVisit${callout},
  gettingToKnow${linkListSection},
  ${contactCta},
  ${seo('dayOut.image')}
}`)

export const SEARCH_PAGE_QUERY = defineQuery(`*[_id == "searchPage"][0]{
  ${landingHeader},
  searchPlaceholder,
  "results": *[
    _type in [
      "homePage", "servicesPage", "governmentPage", "communityPage", "eventsPage",
      "visitPage", "contactPage", "paymentsPage", "service", "page"
    ]
    && !(_id in path("drafts.**"))
    && defined(title)
  ] | order(lower(title) asc){
    _id,
    _type,
    title,
    description,
    "slug": slug.current,
    "section": select(
      _type == "page" => section,
      _type in ["service", "servicesPage", "paymentsPage"] => "services",
      _type == "governmentPage" => "government",
      _type in ["communityPage", "eventsPage"] => "community",
      _type == "visitPage" => "visit",
      "cityInfo"
    )
  },
  ${contactCta},
  ${seo()}
}`)

export const CONTACT_PAGE_QUERY = defineQuery(`*[_id == "contactPage"][0]{
  ${landingHeader},
  "cityHall": {
    "name": ${settings}.contact.officeName,
    "address": ${settings}.contact.address,
    "phone": ${settings}.contact.phone,
    "hours": ${settings}.contact.hours,
    "image": cityHall.image{${image}},
    "link": cityHall.link{${link}}
  },
  startHere${linkListSection},
  meeting${callout},
  emergency${callout},
  ${contactCta},
  ${seo('cityHall.image')}
}`)

export const PAYMENTS_PAGE_QUERY = defineQuery(`*[_id == "paymentsPage"][0]{
  ${landingHeader},
  heading,
  options[]{
    _key,
    "title": coalesce(title, service->title),
    "icon": coalesce(icon, service->icon),
    "text": coalesce(text, service->description),
    "button": select(defined(service->externalLink.url) => {
      "label": coalesce(buttonLabel, service->externalLink.label),
      "linkType": "external",
      "external": service->externalLink.url
    }),
    helpLink{${link}},
    note
  },
  ${contactCta},
  ${seo()}
}`)

const detailPath = `select(
  _type == "service" => ["services", slug.current],
  section == "cityInfo" => [slug.current],
  [section, slug.current]
)`

export const SITEMAP_QUERY = defineQuery(`*[
  _type in ["homePage", "servicesPage", "governmentPage", "communityPage", "eventsPage", "visitPage", "contactPage", "paymentsPage"]
  || (_type in ["page", "service"] && defined(slug.current))
]{_type, "slug": slug.current, section, _updatedAt}`)

export const DETAIL_PATHS_QUERY = defineQuery(`*[_type in ["page", "service"] && defined(slug.current)]{
  "slug": ${detailPath}
}`)

export const DETAIL_QUERY = defineQuery(`*[_type in ["page", "service"] && array::join(${detailPath}, "/") == $path][0]{
  title,
  "section": select(_type == "service" => "services", section),
  ${heroCopy},
  image{${image}},
  "actions": select(
    _type == "service" && defined(externalLink.url) => [externalLink{"_key": "externalLink", label, "linkType": "external", "external": url}],
    actions[]{_key, ${link}}
  ),
  ${portableText('body')},
  links${linkListSection},
  ${contactCta},
  ${seo()}
}`)
