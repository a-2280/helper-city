import {SearchIcon} from '@sanity/icons/Search'
import {defineField, defineType} from 'sanity'

import {landingFooterFields, landingHeaderFields} from './fields'

export const searchPage = defineType({
  name: 'searchPage',
  title: 'Search',
  type: 'document',
  icon: SearchIcon,
  fields: [
    ...landingHeaderFields,
    defineField({name: 'searchPlaceholder', title: 'Search placeholder', type: 'string'}),
    ...landingFooterFields,
  ],
  preview: {prepare: () => ({title: 'Search'})},
})
