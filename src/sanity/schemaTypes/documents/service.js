import {WrenchIcon} from '@sanity/icons/Wrench'
import {defineField, defineType} from 'sanity'

import {ICON_OPTIONS, titleForValue} from '../constants'

const CATEGORY_OPTIONS = [
  {title: 'Bills and everyday services', value: 'everyday'},
  {title: 'Homes, property, and business', value: 'property'},
  {title: 'Safety and assistance', value: 'assistance'},
]

export const service = defineType({
  name: 'service',
  title: 'Service',
  type: 'document',
  icon: WrenchIcon,
  fields: [
    defineField({name: 'title', type: 'string', validation: (rule) => rule.required()}),
    defineField({
      name: 'slug',
      type: 'slug',
      options: {source: 'title'},
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'category', type: 'string', options: {list: CATEGORY_OPTIONS}}),
    defineField({name: 'icon', type: 'string', options: {list: ICON_OPTIONS}}),
    defineField({name: 'description', type: 'text', rows: 3}),
    defineField({name: 'body', type: 'blockContent'}),
    defineField({
      name: 'externalLink',
      title: 'External service',
      type: 'object',
      options: {collapsible: true},
      fields: [
        defineField({name: 'label', type: 'string'}),
        defineField({name: 'url', title: 'URL', type: 'url'}),
      ],
    }),
    defineField({name: 'seo', type: 'seo'}),
  ],
  orderings: [{title: 'Title', name: 'titleAsc', by: [{field: 'title', direction: 'asc'}]}],
  preview: {
    select: {title: 'title', category: 'category'},
    prepare: ({title, category}) => ({
      title,
      subtitle: category && titleForValue(CATEGORY_OPTIONS, category),
    }),
  },
})
