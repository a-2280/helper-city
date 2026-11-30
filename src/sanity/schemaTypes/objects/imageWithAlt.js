import {ImageIcon} from '@sanity/icons/Image'
import {defineField, defineType} from 'sanity'

export const imageWithAlt = defineType({
  name: 'imageWithAlt',
  title: 'Image',
  type: 'image',
  icon: ImageIcon,
  options: {hotspot: true},
  fields: [
    defineField({
      name: 'alt',
      title: 'Alt text',
      type: 'string',
      validation: (rule) =>
        rule.custom((value, {parent}) =>
          parent?.asset && !value ? 'Alt text is required' : true,
        ),
    }),
    defineField({name: 'caption', type: 'string'}),
  ],
})
