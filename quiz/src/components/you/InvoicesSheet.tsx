// Settings → Invoices: every paid invoice as a PDF, and what the next ones say
// for an employer paying the reader back (docs/pro-plans.md).

import { useCallback, useEffect, useId, useState, type FormEvent } from 'react'
import { Download, Loader2 } from 'lucide-react'
import { InvoiceFields } from '@/components/InvoiceFields'
import { Button } from '@/components/ui/button'
import { ROW_CARD } from '@/components/ui/OutlineCard'
import { Popup, PopupTitle } from '@/components/ui/Popup'
import { NO_DETAILS, fetchInvoices, invoiceAmount, invoiceCovers, invoiceDay, type ProInvoice } from '@/lib/proInvoices'

export function InvoicesSheet({ onClose }: { onClose: () => void }) {
  const titleId = useId()
  const [invoices, setInvoices] = useState<ProInvoice[] | null>(null)
  const [failed, setFailed] = useState(false)
  const [details, setDetails] = useState(NO_DETAILS)
  const [save, setSave] = useState<'idle' | 'saving' | 'saved' | 'failed'>('idle')

  const load = useCallback(async () => {
    setFailed(false)
    const answer = await fetchInvoices()
    if (!answer) { setFailed(true); return }
    setInvoices(answer.invoices)
    setDetails(answer.details)
  }, [])
  useEffect(() => { void load() }, [load])

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setSave('saving')
    const answer = await fetchInvoices(details)
    if (answer) setDetails(answer.details)
    setSave(answer ? 'saved' : 'failed')
  }

  return (
    <Popup onClose={onClose} labelledBy={titleId}>
      <PopupTitle id={titleId}>Invoices</PopupTitle>
      {failed ? (
        <>
          <p role="alert" className="text-[17px] leading-normal">Your invoices didn’t load. Try again in a minute, or contact us from Help.</p>
          <Button variant="edge" size="lg" className="w-full" onClick={() => void load()}>Try again</Button>
        </>
      ) : !invoices ? (
        <div className="flex justify-center py-10" role="status" aria-label="Loading invoices">
          <Loader2 className="h-6 w-6 animate-spin" aria-hidden="true" />
        </div>
      ) : (
        <>
          {invoices.length === 0 ? (
            <p className="text-[17px] leading-normal">You don’t have any invoices yet.</p>
          ) : (
            <ul className={ROW_CARD} data-testid="invoice-list">
              {invoices.map(invoice => {
                const row = (
                  <>
                    <span className="flex min-w-0 flex-1 flex-col">
                      <span className="text-[17px] font-medium">{invoiceDay(invoice)}</span>
                      <span className="text-[13px] leading-snug">{invoiceCovers(invoice)}</span>
                    </span>
                    <span className="shrink-0 text-[17px] font-semibold tabular-nums">{invoiceAmount(invoice)}</span>
                    {invoice.pdf && <Download className="h-5 w-5 shrink-0" aria-hidden="true" />}
                  </>
                )
                return (
                  <li key={invoice.id}>
                    {invoice.pdf ? (
                      <a
                        href={invoice.pdf}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Download the invoice for ${invoiceAmount(invoice)}, paid ${invoiceDay(invoice)}`}
                        className="flex min-h-[64px] items-center gap-3 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        {row}
                      </a>
                    ) : <div className="flex min-h-[64px] items-center gap-3 py-2">{row}</div>}
                  </li>
                )
              })}
            </ul>
          )}
          <form className="flex flex-col gap-3.5" onSubmit={e => void submit(e)}>
            <div className="flex flex-col gap-1">
              <h3 className="text-[17px] font-bold">Getting reimbursed?</h3>
              <p className="text-[15px] leading-normal">We’ll print these on your next invoice. One you’ve already paid can’t be changed.</p>
            </div>
            <InvoiceFields value={details} onChange={next => { setDetails(next); setSave('idle') }} disabled={save === 'saving'} />
            {save === 'saved' && <p role="status" className="text-[15px] font-semibold">Saved.</p>}
            {save === 'failed' && <p role="alert" className="text-[15px] font-semibold">The details weren’t saved. Try again in a minute.</p>}
            <Button type="submit" variant="edge" size="lg" className="w-full" disabled={save === 'saving'}>
              {save === 'saving' ? 'Saving…' : 'Save details'}
            </Button>
          </form>
        </>
      )}
    </Popup>
  )
}
