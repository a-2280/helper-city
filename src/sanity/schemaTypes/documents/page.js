import {DocumentIcon} from '@sanity/icons/Document'
import {defineArrayMember, defineField, defineType} from 'sanity'

import {SECTION_OPTIONS, titleForValue} from '../constants'
import {heroCopyFields} from '../singletons/fields'

// One-off pages such as Swimming pool, Helper City Library or Mayor and City Council.
export const page = defineType({
  name: 'page',
  title: 'Page',
  type: 'document',
  icon: DocumentIcon,
  fields: [
    defineField({name: 'title', type: 'string', validation: (rule) => rule.required()}),
    defineField({
      name: 'slug',
      type: 'slug',
      options: {source: 'title'},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'section',
      type: 'string',
      options: {list: SECTION_OPTIONS, layout: 'radio'},
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'description', type: 'text', rows: 3}),
    ...heroCopyFields,
    defineField({name: 'image', type: 'imageWithAlt'}),
    defineField({
      name: 'actions',
      type: 'array',
      of: [defineArrayMember({type: 'link'})],
      validation: (rule) => rule.max(2),
    }),
    defineField({name: 'body', type: 'blockContent'}),
    defineField({name: 'links', type: 'linkListSection'}),
    defineField({name: 'contactCta', title: 'Contact CTA override', type: 'contactCta'}),
    defineField({name: 'seo', type: 'seo'}),
  ],
  preview: {
    select: {title: 'title', section: 'section', media: 'image'},
    prepare: ({title, section, media}) => ({
      title,
      subtitle: section && titleForValue(SECTION_OPTIONS, section),
      media,
    }),
  },
})
