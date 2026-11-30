import {HeartIcon} from '@sanity/icons/Heart'
import {defineField, defineType} from 'sanity'

import {landingFooterFields, landingHeaderFields} from './fields'

export const communityPage = defineType({
  name: 'communityPage',
  title: 'Community',
  type: 'document',
  icon: HeartIcon,
  fields: [
    ...landingHeaderFields,
    defineField({name: 'aroundTown', title: 'Around town', type: 'cardImageSection'}),
    defineField({name: 'highlights', type: 'linkListSection'}),
    defineField({name: 'gettingToKnow', title: 'Getting to know Helper', type: 'linkListSection'}),
    ...landingFooterFields,
  ],
  preview: {prepare: () => ({title: 'Community'})},
})
