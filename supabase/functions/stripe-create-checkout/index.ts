import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'
import Stripe from 'https://esm.sh/stripe@14.21.0?target=deno'
import { LIVE_STATUSES } from '../_shared/subscription.ts'
import { customerInvoiceUpdate, detailsOfCustomer, readInvoiceDetails } from '../_shared/invoiceDetails.ts'
import { passName, planCents, planLookupKey, planRecurring, priceMatchesPlan, requestedPlan, type ProPlan } from '../_shared/proPlans.ts'

const APP_ORIGIN = 'https://quiz.actuarialnotes.com'
// What the reader sees when checkout can't start; the cause goes to the log.
const CHECKOUT_UNAVAILABLE = 'Checkout didn’t open. Try again in a minute.'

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

/**
 * The Stripe price a renewing plan is charged at: a price on Pro's product,
 * found by lookup key and made the first time one is bought. A price can't be
 * edited in Stripe, so when a plan's amount changes here a new price takes the
 * key, and subscribers on the old one keep what they pay. `month` is the price
 * STRIPE_PREMIUM_PRICE_ID names, which Pro was sold at before there were
 * plans: it says the product and currency, and is no longer sold.
 */
async function renewingPriceId(stripe: Stripe, plan: ProPlan, month: Stripe.Price): Promise<string> {
  const product = typeof month.product === 'string' ? month.product : month.product.id
  const key = planLookupKey(plan)
  const found = await stripe.prices.list({ lookup_keys: [key], active: true, limit: 1 })
  if (found.data[0] && priceMatchesPlan(found.data[0], plan, product, month.currency)) return found.data[0].id
  const price = await stripe.prices.create({
    product,
    currency: month.currency,
    unit_amount: planCents(plan, true),
    recurring: planRecurring(plan),
    lookup_key: key,
    transfer_lookup_key: true,
    ...(month.tax_behavior ? { tax_behavior: month.tax_behavior } : {}),
  })
  return price.id
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: CORS_HEADERS })
  }

  try {
    const authHeader = req.headers.get('Authorization')
    if (!authHeader) return json({ error: 'Unauthorized' }, 401)
    const token = authHeader.replace(/^Bearer\s+/i, '')

    const supabaseUrl = Deno.env.get('SUPABASE_URL')!
    const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    const stripeSecret = Deno.env.get('STRIPE_SECRET_KEY')
    const priceId = Deno.env.get('STRIPE_PREMIUM_PRICE_ID')
    // A missing secret is logged by name and never shown: the reader can't fix it.
    if (!stripeSecret || !priceId) {
      console.error('stripe-create-checkout: STRIPE_SECRET_KEY or STRIPE_PREMIUM_PRICE_ID is not set')
      return json({ error: CHECKOUT_UNAVAILABLE }, 500)
    }

    const admin = createClient(supabaseUrl, serviceRoleKey)
    const { data: { user }, error: userErr } = await admin.auth.getUser(token)
    if (userErr || !user) return json({ error: 'Unauthorized' }, 401)

    const body = await req.json().catch(() => ({}))
    const plan = requestedPlan(body?.plan)
    const renew = body?.renew === true
    if (!plan) return json({ error: CHECKOUT_UNAVAILABLE }, 400)
    const details = readInvoiceDetails(body?.invoice)

    const stripe = new Stripe(stripeSecret, { apiVersion: '2024-06-20' })

    // Reuse existing Stripe customer if we have one; otherwise create one and
    // persist it so subsequent checkouts/portal sessions can be opened against
    // the same customer record.
    const { data: existing } = await admin
      .from('user_subscriptions')
      .select('stripe_customer_id, tier, status, current_period_end')
      .eq('user_id', user.id)
      .maybeSingle()

    let customerId = existing?.stripe_customer_id ?? null
    if (!customerId) {
      const customer = await stripe.customers.create({
        email: user.email ?? undefined,
        metadata: { supabase_user_id: user.id },
      })
      customerId = customer.id
      await admin
        .from('user_subscriptions')
        .upsert(
          { user_id: user.id, stripe_customer_id: customerId, updated_at: new Date().toISOString() },
          { onConflict: 'user_id' },
        )
    }

    // One subscription per account. A reader whose card failed reads as not
    // Pro in some states, and a second checkout would bill them twice: send
    // them to the billing page instead. `incomplete` is left out because a
    // checkout that never finished paying expires on its own.
    const live = await stripe.subscriptions.list({ customer: customerId, status: 'all', limit: 10 })
    if (live.data.some(s => s.status !== 'incomplete' && LIVE_STATUSES.has(s.status))) {
      return json({ error: 'This account already has a Pro subscription. Manage it from Settings.', code: 'already_subscribed' }, 409)
    }

    // Pro with time left and no subscription: a pass, a code or an extension.
    // A pass is added after that time; a subscription would charge for it twice.
    const ends = existing?.current_period_end ?? null
    const active = existing?.tier === 'premium' && existing.status === 'active' && (!ends || new Date(ends).getTime() > Date.now())
    if (active && (renew || !ends)) {
      return json({ error: 'You already have Pro on this account.', code: 'already_subscribed' }, 409)
    }
    if (!renew) {
      // Nothing is sold that the database can't record (20270102_pro_passes.sql).
      const { error: passErr } = await admin.from('pro_passes').select('session_id').limit(1)
      if (passErr) throw new Error(`pro_passes isn't ready, so no pass was sold: ${passErr.message}`)
    }

    // Before checkout, because an invoice can't be changed once it is paid.
    const customer = details
      ? await stripe.customers.update(customerId, customerInvoiceUpdate(details))
      : await stripe.customers.retrieve(customerId)
    const month = await stripe.prices.retrieve(priceId)
    const metadata = { supabase_user_id: user.id, pro_plan: plan.id }
    const fields = customer.deleted ? '' : customerInvoiceUpdate(detailsOfCustomer(customer)).invoice_settings.custom_fields

    const session = await stripe.checkout.sessions.create({
      customer: customerId,
      ...(renew
        ? {
          mode: 'subscription' as const,
          line_items: [{ price: await renewingPriceId(stripe, plan, month), quantity: 1 }],
          subscription_data: { metadata: { supabase_user_id: user.id } },
        }
        : {
          mode: 'payment' as const,
          // Paid on the spot, so Pro is on when the reader comes back.
          payment_method_types: ['card' as const],
          line_items: [{
            price_data: { currency: month.currency, unit_amount: planCents(plan, false), product_data: { name: passName(plan) } },
            quantity: 1,
          }],
          // A one-time payment has no invoice unless it is asked for.
          invoice_creation: { enabled: true, invoice_data: { metadata, ...(fields ? { custom_fields: fields } : {}) } },
        }),
      success_url: `${APP_ORIGIN}/dashboard?upgraded=1&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${APP_ORIGIN}/upgrade?plan=${plan.id}${renew ? '&renew=1' : ''}`,
      metadata,
      allow_promotion_codes: true,
    })

    // The plan comes back so the page can tell it was sold the one it asked for.
    return json({ url: session.url, plan: plan.id, renew })
  } catch (err) {
    console.error('stripe-create-checkout error:', err)
    return json({ error: CHECKOUT_UNAVAILABLE }, 500)
  }
})
