import {SearchIcon} from '@sanity/icons/Search'
import {defineField, defineType} from 'sanity'

// Optional overrides. Queries fall back to the document's title, description and image.
export const seo = defineType({
  name: 'seo',
  title: 'SEO',
  type: 'object',
  icon: SearchIcon,
  options: {collapsible: true, collapsed: true},
  fields: [
    defineField({name: 'title', type: 'string'}),
    defineField({name: 'description', type: 'text', rows: 3}),
    defineField({name: 'image', type: 'imageWithAlt'}),
  ],
})
