import {UsersIcon} from '@sanity/icons/Users'
import {defineField, defineType} from 'sanity'

import {landingFooterFields, landingHeaderFields} from './fields'

export const governmentPage = defineType({
  name: 'governmentPage',
  title: 'Government',
  type: 'document',
  icon: UsersIcon,
  fields: [
    ...landingHeaderFields,
    defineField({name: 'heroImage', title: 'Hero image', type: 'imageWithAlt'}),
    defineField({name: 'meetings', title: 'Meetings and decisions', type: 'tileSection'}),
    defineField({name: 'people', title: 'People and participation', type: 'cardImageSection'}),
    defineField({name: 'records', title: 'Records, spending, and rules', type: 'linkListSection'}),
    ...landingFooterFields,
  ],
  preview: {prepare: () => ({title: 'Government'})},
})
