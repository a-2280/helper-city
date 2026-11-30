import {ImagesIcon} from '@sanity/icons/Images'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const cardImageSection = defineType({
  name: 'cardImageSection',
  title: 'Photo with link cards',
  type: 'object',
  icon: ImagesIcon,
  fields: [
    defineField({name: 'heading', type: 'string'}),
    defineField({name: 'description', type: 'text', rows: 2}),
    defineField({name: 'image', type: 'imageWithAlt'}),
    defineField({
      name: 'items',
      type: 'array',
      of: [defineArrayMember({type: 'linkCard'})],
      validation: (rule) => rule.max(4),
    }),
  ],
  preview: {
    select: {title: 'heading', media: 'image'},
    prepare: ({title, media}) => ({title: title || 'Photo with link cards', media}),
  },
})
