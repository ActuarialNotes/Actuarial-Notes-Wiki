import { passLength, proPlan } from '@/lib/proPlans'
import { supabase } from '@/lib/supabase'

/**
 * The reader's paid invoices and the details printed on the next ones
 * (the `stripe-invoices` function; docs/pro-plans.md).
 */

/** Printed on an invoice for whoever pays the reader back. */
export interface InvoiceDetails {
  /** "Exam P (SOA)" (`lib/invoiceExams.ts`), printed as "Study materials for". */
  exam: string
  name: string
  employer: string
  reference: string
}

export const NO_DETAILS: InvoiceDetails = { exam: '', name: '', employer: '', reference: '' }

/** As long as Stripe prints one (MAX_DETAIL in supabase/functions/_shared/invoiceDetails.ts). */
export const MAX_DETAIL = 140

export interface ProInvoice {
  id: string
  number: string | null
  paidAt: string
  /** In the currency's smallest unit, as Stripe keeps it. */
  amount: number
  currency: string
  periodStart: string | null
  periodEnd: string | null
  /** The plan of a one-time pass; null on a subscription's invoice. */
  pass?: string | null
  pdf: string | null
}

export interface InvoicesAnswer {
  invoices: ProInvoice[]
  details: InvoiceDetails
}

/** Read the invoices, saving `details` first when given. Null when it failed; the cause goes to the console. */
export async function fetchInvoices(details?: InvoiceDetails): Promise<InvoicesAnswer | null> {
  const { data, error } = await supabase.functions.invoke<InvoicesAnswer>('stripe-invoices', { body: details ? { details } : {} })
  if (error || !data?.invoices || !data.details) {
    console.error('invoices: failed to load:', error ?? data)
    return null
  }
  return data
}

export function invoiceAmount(invoice: Pick<ProInvoice, 'amount' | 'currency'>): string {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: invoice.currency.toUpperCase() }).format(invoice.amount / 100)
}

const day = (iso: string) => new Date(iso).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })

/** "Jan 2, 2027", the day it was paid. */
export function invoiceDay(invoice: Pick<ProInvoice, 'paidAt'>): string {
  return day(invoice.paidAt)
}

/** "Pro, Jan 2, 2027 to Jul 2, 2027": what was paid for. */
export function invoiceCovers(invoice: Pick<ProInvoice, 'periodStart' | 'periodEnd' | 'pass'>): string {
  const pass = proPlan(invoice.pass)
  if (pass) return `Pro, ${passLength(pass)} pass`
  return invoice.periodStart && invoice.periodEnd ? `Pro, ${day(invoice.periodStart)} to ${day(invoice.periodEnd)}` : 'Pro'
}
