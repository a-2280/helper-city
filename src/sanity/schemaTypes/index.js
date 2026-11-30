import {documentTypes} from './documents'
import {objectTypes} from './objects'
import {SINGLETON_TYPES, singletonTypes} from './singletons'

export {SINGLETON_TYPES}

export const schema = {
  types: [...singletonTypes, ...documentTypes, ...objectTypes],
  templates: (templates) => templates.filter(({schemaType}) => !SINGLETON_TYPES.has(schemaType)),
}
