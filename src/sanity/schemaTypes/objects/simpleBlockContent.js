import {TextIcon} from '@sanity/icons/Text'
import {defineArrayMember, defineType} from 'sanity'

import {marks} from './blockContent'

export const simpleBlockContent = defineType({
  name: 'simpleBlockContent',
  title: 'Text',
  type: 'array',
  icon: TextIcon,
  of: [
    defineArrayMember({
      type: 'block',
      styles: [{title: 'Normal', value: 'normal'}],
      lists: [],
      marks,
    }),
  ],
})
