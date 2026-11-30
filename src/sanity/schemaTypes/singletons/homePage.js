import {HomeIcon} from '@sanity/icons/Home'
import {defineArrayMember, defineField, defineType} from 'sanity'

import {actionsField, landingFooterFields, landingHeaderFields} from './fields'

// Title and description fill the hero's "Welcome to Helper." card.
export const homePage = defineType({
  name: 'homePage',
  title: 'Home',
  type: 'document',
  icon: HomeIcon,
  fields: [
    ...landingHeaderFields,
    defineField({
      name: 'heroSlides',
      title: 'Hero slides',
      type: 'array',
      of: [defineArrayMember({type: 'imageWithAlt'})],
      options: {layout: 'grid'},
      validation: (rule) => rule.max(3),
    }),
    defineField({
      name: 'welcome',
      title: 'Welcome card',
      type: 'object',
      fields: [defineField({name: 'image', type: 'imageWithAlt'}), actionsField()],
    }),
    defineField({
      name: 'alert',
      title: 'Hero alert',
      type: 'object',
      options: {collapsible: true, collapsed: true},
      fields: [
        defineField({name: 'title', type: 'string'}),
        defineField({name: 'text', type: 'text', rows: 2}),
        defineField({
          name: 'tone',
          title: 'Color',
          type: 'string',
          initialValue: 'red',
          options: {
            list: [
              {title: 'Red', value: 'red'},
              {title: 'Yellow', value: 'yellow'},
            ],
            layout: 'radio',
            direction: 'horizontal',
          },
        }),
        actionsField(),
      ],
    }),
    defineField({name: 'statement', type: 'text', rows: 3}),
    defineField({
      name: 'gallery',
      type: 'array',
      of: [defineArrayMember({type: 'imageWithAlt'})],
      options: {layout: 'grid'},
    }),
    defineField({name: 'galleryCredit', title: 'Gallery photo credit', type: 'string'}),
    defineField({
      name: 'news',
      title: 'News & happenings',
      type: 'object',
      fields: [
        defineField({name: 'heading', type: 'string'}),
        defineField({name: 'description', type: 'string'}),
        actionsField(),
      ],
    }),
    defineField({
      name: 'whyHelper',
      title: 'Why Helper?',
      type: 'object',
      fields: [
        defineField({name: 'eyebrow', type: 'string'}),
        defineField({
          name: 'slides',
          type: 'array',
          validation: (rule) => rule.max(3),
          of: [
            defineArrayMember({
              name: 'slide',
              type: 'object',
              fields: [
                defineField({name: 'image', type: 'imageWithAlt'}),
                defineField({name: 'title', type: 'string'}),
                defineField({name: 'text', type: 'text', rows: 3}),
              ],
              preview: {select: {title: 'title', subtitle: 'text', media: 'image'}},
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: 'services',
      title: 'City services',
      type: 'object',
      fields: [
        defineField({name: 'heading', type: 'string'}),
        defineField({name: 'description', type: 'string'}),
        defineField({
          name: 'items',
          type: 'array',
          of: [defineArrayMember({type: 'linkCard'})],
          validation: (rule) => rule.max(6),
        }),
        defineField({name: 'allLink', title: 'All services link', type: 'link'}),
      ],
    }),
    defineField({name: 'explore', title: 'Make yourself at home', type: 'cardImageSection'}),
    ...landingFooterFields,
  ],
  preview: {prepare: () => ({title: 'Home'})},
})
