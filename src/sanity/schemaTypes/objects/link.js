import {LinkIcon} from '@sanity/icons/Link'
import {defineField, defineType} from 'sanity'

import {ICON_OPTIONS, LINKABLE_TYPES} from '../constants'

const isExternal = (parent) => parent?.linkType === 'external'

// Shared by the `link` object and the rich text link annotation.
export const linkTargetFields = [
  defineField({
    name: 'linkType',
    title: 'Link type',
    type: 'string',
    initialValue: 'internal',
    options: {
      list: [
        {title: 'Internal', value: 'internal'},
        {title: 'External', value: 'external'},
      ],
      layout: 'radio',
      direction: 'horizontal',
    },
  }),
  defineField({
    name: 'internal',
    title: 'Page',
    type: 'reference',
    to: LINKABLE_TYPES.map((type) => ({type})),
    hidden: ({parent}) => isExternal(parent),
    validation: (rule) =>
      rule.custom((value, {parent}) =>
        !isExternal(parent) && !value ? 'Choose a page to link to' : true,
      ),
  }),
  defineField({
    name: 'external',
    title: 'URL',
    type: 'url',
    hidden: ({parent}) => !isExternal(parent),
    validation: (rule) =>
      rule
        .uri({scheme: ['http', 'https', 'mailto', 'tel']})
        .custom((value, {parent}) => (isExternal(parent) && !value ? 'Enter a URL' : true)),
  }),
]

export const link = defineType({
  name: 'link',
  title: 'Link',
  type: 'object',
  icon: LinkIcon,
  fields: [
    defineField({name: 'label', type: 'string'}),
    ...linkTargetFields,
    defineField({name: 'icon', type: 'string', options: {list: ICON_OPTIONS}}),
  ],
  preview: {
    select: {
      label: 'label',
      linkType: 'linkType',
      internalTitle: 'internal.title',
      external: 'external',
    },
    prepare: ({label, linkType, internalTitle, external}) => {
      const target = linkType === 'external' ? external : internalTitle
      return {title: label || internalTitle || external || 'Link', subtitle: target}
    },
  },
})
