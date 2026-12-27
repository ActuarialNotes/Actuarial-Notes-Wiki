import { lazy, Suspense } from 'react'
import { usePdfReader } from '@/hooks/usePdfReader'

// The panel (and pdf.js behind it) is fetched the first time a document is
// opened, not with the first paint: most visits never open one.
const PdfViewerPanel = lazy(() =>
  import('@/components/PdfViewerPanel').then(m => ({ default: m.PdfViewerPanel })),
)

/**
 * The app's single exam-PDF reader, mounted once at the root.
 *
 * Every PDF button in the app opens its document through `usePdfReader`
 * (`PdfLinkButton` is the button), and this is the one place the panel is
 * drawn. Being a root-level child is the whole point: the reader then clears
 * every dialog and sheet that can open it, and survives that host closing or
 * unmounting underneath it.
 *
 * The concept popup is the one surface that reads its documents itself: a
 * Read PDF on one of its pages opens as the next page of its stack
 * (`components/wiki/PdfPagePanel.tsx`), not here.
 *
 * Keyed on the document's URL so switching papers remounts the panel rather
 * than leaving the previous document's page number, zoom and scroll position
 * on the new one — and on the page too, so a second citation of the same
 * document opens at *its* page rather than the one the first was left on.
 */
export function PdfReaderHost() {
  const doc = usePdfReader(state => state.doc)
  const closePdf = usePdfReader(state => state.closePdf)
  if (!doc) return null
  return (
    <Suspense fallback={null}>
      <PdfViewerPanel
        key={`${doc.url}#${doc.page ?? 1}`}
        url={doc.url}
        fileName={doc.fileName}
        title={doc.title}
        subtitle={doc.subtitle}
        initialPage={doc.page}
        onClose={closePdf}
      />
    </Suspense>
  )
}

export default PdfReaderHost
