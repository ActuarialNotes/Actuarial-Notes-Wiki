// What a reader asks to have printed on their invoices, for an employer paying
// them back (docs/pro-plans.md): kept on the Stripe customer, so every invoice
// from then on carries it. No imports, so quiz's tests can read it.

export interface InvoiceDetails {
  name: string
  employer: string
  reference: string
}

/** Stripe's own limit on a custom field's value. */
export const MAX_DETAIL = 140

const EMPLOYER_FIELD = 'Employer'
const REFERENCE_FIELD = 'Reference'

function clean(value: unknown): string {
  return typeof value === 'string' ? value.replace(/\s+/g, ' ').trim().slice(0, MAX_DETAIL).trim() : ''
}

/** The details in a request's body; null when it sent none. */
export function readInvoiceDetails(value: unknown): InvoiceDetails | null {
  if (!value || typeof value !== 'object') return null
  const v = value as Record<string, unknown>
  return { name: clean(v.name), employer: clean(v.employer), reference: clean(v.reference) }
}

/** The details as a Stripe customer update. An empty one clears what was there. */
export function customerInvoiceUpdate(details: InvoiceDetails) {
  const fields = [
    { name: EMPLOYER_FIELD, value: details.employer },
    { name: REFERENCE_FIELD, value: details.reference },
  ].filter(f => f.value)
  return {
    name: details.name,
    invoice_settings: { custom_fields: fields.length > 0 ? fields : '' as const },
  }
}

/** The details a Stripe customer holds. */
export function detailsOfCustomer(customer: {
  name?: string | null
  invoice_settings?: { custom_fields?: { name: string; value: string }[] | null } | null
}): InvoiceDetails {
  const field = (name: string) => customer.invoice_settings?.custom_fields?.find(f => f.name === name)?.value ?? ''
  return { name: customer.name ?? '', employer: field(EMPLOYER_FIELD), reference: field(REFERENCE_FIELD) }
}
