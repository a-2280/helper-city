import {DocumentTextIcon} from '@sanity/icons/DocumentText'
import {defineField, defineType} from 'sanity'

import {titleForValue} from '../constants'

const CATEGORY_OPTIONS = [
  {title: 'Get involved', value: 'getInvolved'},
  {title: 'Library news', value: 'library'},
  {title: 'Community events', value: 'community'},
]

// Listing-only for now: cards link out, there is no news detail page in the design.
export const news = defineType({
  name: 'news',
  title: 'News',
  type: 'document',
  icon: DocumentTextIcon,
  fields: [
    defineField({name: 'title', type: 'string', validation: (rule) => rule.required()}),
    defineField({
      name: 'date',
      type: 'date',
      initialValue: () => new Date().toISOString().slice(0, 10),
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'category', type: 'string', options: {list: CATEGORY_OPTIONS}}),
    defineField({name: 'image', type: 'imageWithAlt'}),
    defineField({name: 'description', type: 'text', rows: 3}),
    defineField({name: 'link', type: 'link'}),
  ],
  orderings: [{title: 'Newest first', name: 'dateDesc', by: [{field: 'date', direction: 'desc'}]}],
  preview: {
    select: {title: 'title', category: 'category', date: 'date', media: 'image'},
    prepare: ({title, category, date, media}) => ({
      title,
      subtitle: [category && titleForValue(CATEGORY_OPTIONS, category), date]
        .filter(Boolean)
        .join(' · '),
      media,
    }),
  },
})
