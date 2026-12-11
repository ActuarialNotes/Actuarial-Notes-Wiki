import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'
import Stripe from 'https://esm.sh/stripe@14.21.0?target=deno'
import { LIVE_STATUSES } from '../_shared/subscription.ts'
import { PASSES, isPassId } from '../_shared/pass.ts'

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

    // What is being bought: the monthly subscription (no plan, or `monthly`),
    // or a pass (`3m`, `6m`) paid once. Anything else is refused.
    const body = await req.json().catch(() => ({})) as { plan?: unknown }
    const plan = body.plan ?? 'monthly'
    if (plan !== 'monthly' && !isPassId(plan)) return json({ error: CHECKOUT_UNAVAILABLE }, 400)
    const pass = isPassId(plan) ? PASSES[plan] : null
    const priceEnv = pass ? pass.priceEnv : 'STRIPE_PREMIUM_PRICE_ID'
    const priceId = Deno.env.get(priceEnv)
    // A missing secret is logged by name and never shown: the reader can't fix it.
    if (!stripeSecret || !priceId) {
      console.error(`stripe-create-checkout: STRIPE_SECRET_KEY or ${priceEnv} is not set`)
      return json({ error: CHECKOUT_UNAVAILABLE }, 500)
    }

    const admin = createClient(supabaseUrl, serviceRoleKey)
    const { data: { user }, error: userErr } = await admin.auth.getUser(token)
    if (userErr || !user) return json({ error: 'Unauthorized' }, 401)

    const stripe = new Stripe(stripeSecret, { apiVersion: '2024-06-20' })

    // Reuse existing Stripe customer if we have one; otherwise create one and
    // persist it so subsequent checkouts/portal sessions can be opened against
    // the same customer record.
    const { data: existing } = await admin
      .from('user_subscriptions')
      .select('stripe_customer_id, tier, status, current_period_end, stripe_subscription_id')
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
    // checkout that never finished paying expires on its own. A pass is refused
    // too: a subscription's period is Stripe's to set, so the months would be
    // overwritten by its next renewal.
    const live = await stripe.subscriptions.list({ customer: customerId, status: 'all', limit: 10 })
    if (live.data.some(s => s.status !== 'incomplete' && LIVE_STATUSES.has(s.status))) {
      return pass
        ? json({ error: 'This account pays for Pro monthly. Cancel the subscription from Settings, and buy a pass once it has ended.', code: 'has_subscription' }, 409)
        : json({ error: 'This account already has a Pro subscription. Manage it from Settings.', code: 'already_subscribed' }, 409)
    }

    const metadata = { supabase_user_id: user.id, ...(isPassId(plan) ? { pass: plan } : {}) }

    if (pass) {
      // Paid once, nothing renews. Stripe makes an invoice for the payment and
      // emails it, which is what a reader gives their employer; the billing
      // page lists it afterwards (an account with a pass has a customer id).
      const session = await stripe.checkout.sessions.create({
        mode: 'payment',
        customer: customerId,
        line_items: [{ price: priceId, quantity: 1 }],
        success_url: `${APP_ORIGIN}/dashboard?upgraded=1&session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${APP_ORIGIN}/upgrade?plan=${plan}`,
        metadata,
        payment_intent_data: { metadata, description: pass.description },
        invoice_creation: {
          enabled: true,
          invoice_data: { description: pass.description, metadata },
        },
        allow_promotion_codes: true,
      })
      return json({ url: session.url })
    }

    // Pro time already paid for (a pass or an access key) is kept: the
    // subscription's first charge waits until it runs out. Stripe needs the
    // date at least two days away and within two years, so a pass about to end
    // (or a beta tester's open-ended Pro) starts billing now.
    const paidUntil = existing && existing.tier === 'premium' && existing.status === 'active' &&
      !existing.stripe_subscription_id && existing.current_period_end
      ? Math.floor(new Date(existing.current_period_end as string).getTime() / 1000)
      : null
    const nowSec = Math.floor(Date.now() / 1000)
    const trialEnd = paidUntil && paidUntil > nowSec + 2 * 86400 + 3600 && paidUntil < nowSec + 700 * 86400
      ? paidUntil
      : undefined

    const session = await stripe.checkout.sessions.create({
      mode: 'subscription',
      customer: customerId,
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: `${APP_ORIGIN}/dashboard?upgraded=1&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${APP_ORIGIN}/upgrade`,
      metadata,
      subscription_data: { metadata, ...(trialEnd ? { trial_end: trialEnd } : {}) },
      allow_promotion_codes: true,
    })

    return json({ url: session.url })
  } catch (err) {
    console.error('stripe-create-checkout error:', err)
    return json({ error: CHECKOUT_UNAVAILABLE }, 500)
  }
})
