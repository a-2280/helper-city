import {CreditCardIcon} from '@sanity/icons/CreditCard'
import {defineArrayMember, defineField, defineType} from 'sanity'

import {ICON_OPTIONS} from '../constants'
import {landingFooterFields, landingHeaderFields} from './fields'

export const paymentsPage = defineType({
  name: 'paymentsPage',
  title: 'Payments',
  type: 'document',
  icon: CreditCardIcon,
  fields: [
    ...landingHeaderFields,
    defineField({name: 'heading', type: 'string'}),
    defineField({
      name: 'options',
      title: 'Payment options',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'paymentOption',
          title: 'Payment option',
          type: 'object',
          fields: [
            defineField({
              name: 'service',
              type: 'reference',
              to: [{type: 'service'}],
              validation: (rule) => rule.required(),
            }),
            defineField({name: 'title', type: 'string'}),
            defineField({name: 'text', type: 'text', rows: 2}),
            defineField({name: 'icon', type: 'string', options: {list: ICON_OPTIONS}}),
            defineField({name: 'buttonLabel', title: 'Button label', type: 'string'}),
            defineField({name: 'helpLink', title: 'Help link', type: 'link'}),
            defineField({name: 'note', type: 'string'}),
          ],
          preview: {
            select: {title: 'title', serviceTitle: 'service.title', subtitle: 'buttonLabel'},
            prepare: ({title, serviceTitle, subtitle}) => ({title: title || serviceTitle, subtitle}),
          },
        }),
      ],
    }),
    ...landingFooterFields,
  ],
  preview: {prepare: () => ({title: 'Payments'})},
})
