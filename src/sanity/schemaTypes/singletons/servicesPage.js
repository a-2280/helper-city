import {CaseIcon} from '@sanity/icons/Case'
import {defineField, defineType} from 'sanity'

import {landingFooterFields, landingHeaderFields} from './fields'

export const servicesPage = defineType({
  name: 'servicesPage',
  title: 'Services',
  type: 'document',
  icon: CaseIcon,
  fields: [
    ...landingHeaderFields,
    defineField({name: 'heroImage', title: 'Hero image', type: 'imageWithAlt'}),
    defineField({name: 'everyday', title: 'Bills and everyday services', type: 'tileSection'}),
    defineField({name: 'property', title: 'Homes, property, and business', type: 'cardImageSection'}),
    defineField({name: 'assistance', title: 'Safety and assistance', type: 'linkListSection'}),
    ...landingFooterFields,
  ],
  preview: {prepare: () => ({title: 'Services'})},
})
