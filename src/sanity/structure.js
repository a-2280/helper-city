import {CalendarIcon} from '@sanity/icons/Calendar'
import {CogIcon} from '@sanity/icons/Cog'
import {DocumentIcon} from '@sanity/icons/Document'
import {DocumentTextIcon} from '@sanity/icons/DocumentText'
import {DocumentsIcon} from '@sanity/icons/Documents'
import {FolderIcon} from '@sanity/icons/Folder'
import {WrenchIcon} from '@sanity/icons/Wrench'

import {pageSingletons} from './schemaTypes/singletons'

// https://www.sanity.io/docs/structure-builder-cheat-sheet
const singletonItem = (S, {name, title, icon}) =>
  S.listItem()
    .id(name)
    .title(title)
    .icon(icon)
    .child(S.document().schemaType(name).documentId(name).title(title))

const collectionItem = (S, {type, title, icon, ordering}) =>
  S.listItem()
    .id(type)
    .title(title)
    .icon(icon)
    .schemaType(type)
    .child(
      S.documentTypeList(type)
        .title(title)
        .defaultOrdering(ordering ?? [{field: 'title', direction: 'asc'}]),
    )

export const structure = (S) =>
  S.list()
    .title('Content')
    .items([
      S.listItem()
        .id('pages')
        .title('Pages')
        .icon(DocumentsIcon)
        .child(
          S.list()
            .title('Pages')
            .items(pageSingletons.map((type) => singletonItem(S, type))),
        ),
      S.listItem()
        .id('content')
        .title('Content')
        .icon(FolderIcon)
        .child(
          S.list()
            .title('Content')
            .items([
              collectionItem(S, {type: 'service', title: 'Services', icon: WrenchIcon}),
              collectionItem(S, {
                type: 'news',
                title: 'News',
                icon: DocumentTextIcon,
                ordering: [{field: 'date', direction: 'desc'}],
              }),
              collectionItem(S, {
                type: 'event',
                title: 'Events',
                icon: CalendarIcon,
                ordering: [{field: 'start', direction: 'desc'}],
              }),
              collectionItem(S, {type: 'page', title: 'Pages', icon: DocumentIcon}),
            ]),
        ),
      S.divider(),
      S.listItem()
        .id('settings')
        .title('Settings')
        .icon(CogIcon)
        .child(
          S.list()
            .title('Settings')
            .items([
              singletonItem(S, {name: 'siteSettings', title: 'Site settings', icon: CogIcon}),
            ]),
        ),
    ])
