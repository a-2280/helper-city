import {defineArrayMember, defineField} from 'sanity'

// Shared by every landing singleton: hero title + description at the top,
// contact CTA override + SEO at the bottom.
export const landingHeaderFields = [
  defineField({name: 'title', type: 'string', validation: (rule) => rule.required()}),
  defineField({name: 'description', type: 'text', rows: 2}),
]

export const heroCopyFields = [
  defineField({name: 'heroTitle', title: 'Hero heading', type: 'string'}),
  defineField({name: 'heroText', title: 'Hero text', type: 'text', rows: 2}),
]

export const landingFooterFields = [
  defineField({name: 'contactCta', title: 'Contact CTA override', type: 'contactCta'}),
  defineField({name: 'seo', type: 'seo'}),
]

export const actionsField = (name = 'actions') =>
  defineField({
    name,
    type: 'array',
    of: [defineArrayMember({type: 'link'})],
    validation: (rule) => rule.max(2),
  })
