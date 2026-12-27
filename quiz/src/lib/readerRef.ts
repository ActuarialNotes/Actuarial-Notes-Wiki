import { isResourceName } from './resourceFolders'
import { isSyllabusConcept } from './syllabusChapters'
import type { WikiEntryRef } from './wikiRoutes'

/**
 * The page the reader should open for a link. A bare `[[ASOP 23 - Data Quality
 * (ASB - 2016)]]` reads as a concept (`hrefToEntryRef` can't tell), but it is a
 * resource page, and looking for it in `Concepts/` finds nothing.
 *
 * The wiki bundle settles it once installed. Before that a dated name is a
 * reading (`isSyllabusConcept`), and an undated one is left as it is: the
 * reader's panel installs the bundle and asks again when the page isn't found.
 */
export function readerRef(ref: WikiEntryRef): WikiEntryRef {
  if (ref.kind !== 'concept' || ref.path) return ref
  return isResourceName(ref.name) || !isSyllabusConcept(ref) ? { ...ref, kind: 'resource' } : ref
}
