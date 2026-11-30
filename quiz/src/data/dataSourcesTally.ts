// What Apply's Data Sources card says: how many values, tables and documents
// the catalogue holds. Its own module, fetched when Apply's home is drawn,
// so the bank and the source catalogue stay out of Apply's chunk.

import bank from 'virtual:assumption-bank'
import { COWORK_ENTITIES, COWORK_RESOURCES } from '@/data/coworkSources'
import { buildCatalogue, catalogueLine, catalogueTally } from '@/lib/dataCatalogue'

export const DATA_SOURCES_LINE: string = catalogueLine(catalogueTally(buildCatalogue(COWORK_ENTITIES, COWORK_RESOURCES, bank)))
