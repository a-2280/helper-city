import {EarthAmericasIcon} from '@sanity/icons/EarthAmericas'
import {defineField, defineType} from 'sanity'

import {landingFooterFields, landingHeaderFields} from './fields'

export const visitPage = defineType({
  name: 'visitPage',
  title: 'Visit',
  type: 'document',
  icon: EarthAmericasIcon,
  fields: [
    ...landingHeaderFields,
    defineField({name: 'dayOut', title: 'Make a day of it', type: 'cardImageSection'}),
    defineField({name: 'planVisit', title: 'Plan your visit', type: 'callout'}),
    defineField({name: 'gettingToKnow', title: 'Getting to know Helper', type: 'linkListSection'}),
    ...landingFooterFields,
  ],
  preview: {prepare: () => ({title: 'Visit'})},
})
