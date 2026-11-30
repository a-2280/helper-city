import {CalendarIcon} from '@sanity/icons/Calendar'
import {defineField, defineType} from 'sanity'

// Listing-only for now: cards link out, there is no event detail page in the design.
export const event = defineType({
  name: 'event',
  title: 'Event',
  type: 'document',
  icon: CalendarIcon,
  fields: [
    defineField({name: 'title', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'start', type: 'datetime', validation: (rule) => rule.required()}),
    defineField({name: 'end', type: 'datetime'}),
    defineField({name: 'location', type: 'string'}),
    defineField({name: 'image', type: 'imageWithAlt'}),
    defineField({name: 'description', type: 'text', rows: 3}),
    defineField({name: 'link', type: 'link'}),
  ],
  orderings: [{title: 'Latest first', name: 'startDesc', by: [{field: 'start', direction: 'desc'}]}],
  preview: {
    select: {title: 'title', start: 'start', location: 'location', media: 'image'},
    prepare: ({title, start, location, media}) => ({
      title,
      subtitle: [
        start &&
          new Date(start).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
          }),
        location,
      ]
        .filter(Boolean)
        .join(' · '),
      media,
    }),
  },
})
