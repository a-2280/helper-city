import {EnvelopeIcon} from '@sanity/icons/Envelope'
import {defineField, defineType} from 'sanity'

import {landingFooterFields, landingHeaderFields} from './fields'

export const contactPage = defineType({
  name: 'contactPage',
  title: 'Contact',
  type: 'document',
  icon: EnvelopeIcon,
  fields: [
    ...landingHeaderFields,
    // Office name, address and phone come from Site settings.
    defineField({
      name: 'cityHall',
      title: 'City Hall card',
      type: 'object',
      fields: [
        defineField({name: 'image', type: 'imageWithAlt'}),
        defineField({name: 'link', title: 'Secondary link', type: 'link'}),
      ],
    }),
    defineField({name: 'startHere', title: 'Find the right place to start', type: 'linkListSection'}),
    defineField({name: 'meeting', title: 'Coming to a meeting?', type: 'callout'}),
    defineField({name: 'emergency', title: 'Emergency', type: 'callout'}),
    ...landingFooterFields,
  ],
  preview: {prepare: () => ({title: 'Contact'})},
})
