import {UlistIcon} from '@sanity/icons/Ulist'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const linkListSection = defineType({
  name: 'linkListSection',
  title: 'Link list',
  type: 'object',
  icon: UlistIcon,
  fields: [
    defineField({name: 'heading', type: 'string'}),
    defineField({name: 'items', type: 'array', of: [defineArrayMember({type: 'linkCard'})]}),
  ],
  preview: {
    select: {title: 'heading', items: 'items'},
    prepare: ({title, items}) => ({title: title || 'Link list', subtitle: `${items?.length ?? 0} links`}),
  },
})
