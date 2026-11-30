import {BulbOutlineIcon} from '@sanity/icons/BulbOutline'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const callout = defineType({
  name: 'callout',
  title: 'Callout',
  type: 'object',
  icon: BulbOutlineIcon,
  fields: [
    defineField({name: 'heading', type: 'string'}),
    defineField({name: 'text', type: 'simpleBlockContent'}),
    defineField({name: 'actions', type: 'array', of: [defineArrayMember({type: 'link'})]}),
    defineField({name: 'footnoteLink', title: 'Footnote link', type: 'link'}),
  ],
  preview: {
    select: {title: 'heading', subtitle: 'text.0.children.0.text'},
    prepare: ({title, subtitle}) => ({title: title || 'Callout', subtitle}),
  },
})
