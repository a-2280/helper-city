import {CogIcon} from '@sanity/icons/Cog'
import {defineArrayMember, defineField, defineType} from 'sanity'

const linkArray = (name, title) =>
  defineField({name, title, type: 'array', of: [defineArrayMember({type: 'link'})]})

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site settings',
  type: 'document',
  icon: CogIcon,
  groups: [
    {name: 'navigation', title: 'Navigation', default: true},
    {name: 'contact', title: 'Contact'},
    {name: 'footer', title: 'Footer'},
    {name: 'seo', title: 'SEO'},
  ],
  fields: [
    defineField({
      name: 'siteTitle',
      title: 'Site title',
      type: 'string',
      group: 'navigation',
      validation: (rule) => rule.required(),
    }),
    {...linkArray('mainNav', 'Main navigation'), group: 'navigation'},
    {...linkArray('utilityNav', 'Utility navigation'), group: 'navigation'},
    defineField({name: 'navButton', title: 'Navigation button', type: 'link', group: 'navigation'}),
    defineField({
      name: 'contact',
      title: 'City Hall',
      type: 'object',
      group: 'contact',
      fields: [
        defineField({name: 'officeName', title: 'Office name', type: 'string'}),
        defineField({name: 'address', type: 'text', rows: 3}),
        defineField({name: 'phone', type: 'string'}),
        defineField({name: 'hours', type: 'text', rows: 3}),
      ],
    }),
    defineField({
      name: 'contactCta',
      title: 'Contact CTA',
      type: 'contactCta',
      group: 'contact',
      options: {collapsible: false},
    }),
    defineField({
      name: 'footer',
      type: 'object',
      group: 'footer',
      fields: [
        defineField({name: 'heading', type: 'string'}),
        linkArray('primaryLinks', 'Primary links'),
        linkArray('secondaryLinks', 'Secondary links'),
      ],
    }),
    defineField({name: 'seo', title: 'Default SEO', type: 'seo', group: 'seo'}),
  ],
  preview: {prepare: () => ({title: 'Site settings'})},
})
