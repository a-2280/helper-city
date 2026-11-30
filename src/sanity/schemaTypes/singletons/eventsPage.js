import {SparklesIcon} from '@sanity/icons/Sparkles'
import {defineArrayMember, defineField, defineType} from 'sanity'

import {actionsField, heroCopyFields, landingFooterFields, landingHeaderFields} from './fields'

// "Community events" index, a child of Community in the breadcrumbs.
export const eventsPage = defineType({
  name: 'eventsPage',
  title: 'Community events',
  type: 'document',
  icon: SparklesIcon,
  fields: [
    ...landingHeaderFields,
    ...heroCopyFields,
    defineField({name: 'heroImage', title: 'Hero image', type: 'imageWithAlt'}),
    actionsField(),
    defineField({
      name: 'featured',
      title: 'Through the year',
      type: 'object',
      fields: [
        defineField({name: 'heading', type: 'string'}),
        defineField({
          name: 'items',
          type: 'array',
          of: [defineArrayMember({type: 'reference', to: [{type: 'event'}]})],
          validation: (rule) => rule.unique(),
        }),
      ],
    }),
    defineField({name: 'links', type: 'linkListSection'}),
    ...landingFooterFields,
  ],
  preview: {prepare: () => ({title: 'Community events'})},
})
