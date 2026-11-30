import {ThLargeIcon} from '@sanity/icons/ThLarge'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const tileSection = defineType({
  name: 'tileSection',
  title: 'Tile section',
  type: 'object',
  icon: ThLargeIcon,
  fields: [
    defineField({name: 'heading', type: 'string'}),
    defineField({name: 'items', type: 'array', of: [defineArrayMember({type: 'linkCard'})]}),
  ],
  preview: {
    select: {title: 'heading', items: 'items'},
    prepare: ({title, items}) => ({title: title || 'Tile section', subtitle: `${items?.length ?? 0} tiles`}),
  },
})
