import {CommentIcon} from '@sanity/icons/Comment'
import {defineField, defineType} from 'sanity'

export const contactCta = defineType({
  name: 'contactCta',
  title: 'Contact CTA',
  type: 'object',
  icon: CommentIcon,
  options: {collapsible: true, collapsed: true},
  fields: [
    defineField({name: 'heading', type: 'string'}),
    defineField({name: 'text', type: 'text', rows: 2}),
    defineField({name: 'link', title: 'Secondary link', type: 'link'}),
  ],
})
