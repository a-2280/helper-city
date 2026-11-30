import {ThListIcon} from '@sanity/icons/ThList'
import {defineField, defineType} from 'sanity'

import {ICON_OPTIONS} from '../constants'

// Title and text fall back to the linked document's title and description (see queries).
export const linkCard = defineType({
  name: 'linkCard',
  title: 'Link card',
  type: 'object',
  icon: ThListIcon,
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      validation: (rule) =>
        rule.custom((value, {parent}) =>
          parent?.link?.linkType === 'external' && !value
            ? 'External links need a title'
            : true,
        ),
    }),
    defineField({name: 'text', type: 'text', rows: 2}),
    defineField({name: 'icon', type: 'string', options: {list: ICON_OPTIONS}}),
    defineField({name: 'image', type: 'imageWithAlt'}),
    defineField({name: 'link', type: 'link', validation: (rule) => rule.required()}),
  ],
  preview: {
    select: {
      title: 'title',
      text: 'text',
      media: 'image',
      linkedTitle: 'link.internal.title',
      linkedDescription: 'link.internal.description',
      external: 'link.external',
    },
    prepare: ({title, text, media, linkedTitle, linkedDescription, external}) => ({
      title: title || linkedTitle || external || 'Link card',
      subtitle: text || linkedDescription,
      media,
    }),
  },
})
