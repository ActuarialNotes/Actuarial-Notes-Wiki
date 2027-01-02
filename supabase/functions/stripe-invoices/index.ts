// The reader's own paid invoices, and the details printed on the next ones
// (Settings → Invoices, docs/pro-plans.md).
//
//   { }                      → { invoices, details }
//   { details: {…} }         → saves them on the Stripe customer, then the same
//
// The customer is always the signed-in account's own row, never one the
// request names.
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'
import Stripe from 'https://esm.sh/stripe@14.21.0?target=deno'
import { customerInvoiceUpdate, detailsOfCustomer, readInvoiceDetails } from '../_shared/invoiceDetails.ts'

const APP_ORIGIN = 'https://quiz.actuarialnotes.com'
// What the reader sees when it fails; the cause goes to the log.
const INVOICES_UNAVAILABLE = 'Your invoices didn’t load. Try again in a minute.'

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': APP_ORIGIN,
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Vary': 'Origin',
}

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', ...CORS_HEADERS },
  })
}

const iso = (seconds: number) => new Date(seconds * 1000).toISOString()

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') return new Response(null, { headers: CORS_HEADERS })
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405)

  try {
    const authHeader = req.headers.get('Authorization')
    if (!authHeader) return json({ error: 'Unauthorized' }, 401)
    const token = authHeader.replace(/^Bearer\s+/i, '')

    const stripeSecret = Deno.env.get('STRIPE_SECRET_KEY')
    if (!stripeSecret) {
      console.error('stripe-invoices: STRIPE_SECRET_KEY is not set')
      return json({ error: INVOICES_UNAVAILABLE }, 500)
    }

    const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!)
    const { data: { user }, error: userErr } = await admin.auth.getUser(token)
    if (userErr || !user) return json({ error: 'Unauthorized' }, 401)

    const { data: row, error: rowErr } = await admin
      .from('user_subscriptions')
      .select('stripe_customer_id')
      .eq('user_id', user.id)
      .maybeSingle()
    if (rowErr) throw new Error(`user_subscriptions read failed: ${rowErr.message}`)
    const customerId = (row?.stripe_customer_id as string | null | undefined) ?? null
    if (!customerId) return json({ invoices: [], details: { exam: '', name: '', employer: '', reference: '' } })

    const stripe = new Stripe(stripeSecret, { apiVersion: '2024-06-20' })
    const body = await req.json().catch(() => ({}))
    const details = readInvoiceDetails(body?.details)
    const customer = details
      ? await stripe.customers.update(customerId, customerInvoiceUpdate(details))
      : await stripe.customers.retrieve(customerId)

    const invoices = await stripe.invoices.list({ customer: customerId, status: 'paid', limit: 100 })
    return json({
      // An invoice for nothing (a code for the whole price) has nothing to claim back.
      invoices: invoices.data.filter(i => i.amount_paid > 0).map(i => ({
        id: i.id,
        number: i.number,
        paidAt: iso(i.status_transitions?.paid_at ?? i.created),
        amount: i.amount_paid,
        currency: i.currency,
        periodStart: i.lines.data[0] ? iso(i.lines.data[0].period.start) : null,
        periodEnd: i.lines.data[0] ? iso(i.lines.data[0].period.end) : null,
        // A one-time pass: its line has no period to print.
        pass: i.metadata?.pro_plan ?? null,
        pdf: i.invoice_pdf ?? null,
      })),
      details: customer.deleted ? { exam: '', name: '', employer: '', reference: '' } : detailsOfCustomer(customer),
    })
  } catch (err) {
    console.error('stripe-invoices error:', err)
    return json({ error: INVOICES_UNAVAILABLE }, 500)
  }
})
