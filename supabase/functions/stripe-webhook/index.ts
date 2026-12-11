import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'
import Stripe from 'https://esm.sh/stripe@14.21.0?target=deno'
import { LIVE_STATUSES, customerIdOf, subscriptionRow, writeSubscriptionRow } from '../_shared/subscription.ts'
import { grantPass, passOf } from '../_shared/pass.ts'

// Comments
// Stripe webhooks come from Stripe's servers, not the browser — no CORS, no
// user auth header. We verify authenticity via the signature header.

async function syncSubscription(
  admin: ReturnType<typeof createClient>,
  stripe: Stripe,
  subscription: Stripe.Subscription,
) {
  const customerId = customerIdOf(subscription)

  // Prefer subscription metadata, then customer metadata, then DB lookup.
  let userId = subscription.metadata?.supabase_user_id ?? null
  if (!userId) {
    const customer = await stripe.customers.retrieve(customerId)
    if (!customer.deleted) {
      userId = customer.metadata?.supabase_user_id ?? null
    }
  }
  if (!userId) {
    const { data } = await admin
      .from('user_subscriptions')
      .select('user_id')
      .eq('stripe_customer_id', customerId)
      .maybeSingle()
    userId = (data?.user_id as string | undefined) ?? null
  }
  if (!userId) {
    console.error('webhook: could not resolve user for customer', customerId)
    return
  }

  // The row holds one subscription. An event about an older one that has ended
  // (a customer can have had two) must not overwrite a newer one's Pro, nor a
  // pass or access key bought since (their rows hold no subscription id).
  if (!LIVE_STATUSES.has(subscription.status)) {
    const { data: current } = await admin
      .from('user_subscriptions')
      .select('stripe_subscription_id')
      .eq('user_id', userId)
      .maybeSingle()
    const stored = (current?.stripe_subscription_id as string | null | undefined) ?? null
    if (stored !== subscription.id) {
      console.warn('webhook: ignoring ended subscription', subscription.id, '; the row holds', stored)
      return
    }
  }

  const error = await writeSubscriptionRow(admin, subscriptionRow(userId, subscription))
  if (!error) return
  // The account is gone (deleting one cancels its subscription, and Stripe's
  // event can land after the user): nothing to write, and nothing to retry.
  if (error.code === '23503') {
    console.warn('webhook: user', userId, 'no longer exists; subscription', subscription.id, 'not stored')
    return
  }
  // Anything else fails the event, so Stripe sends it again rather than the
  // account silently keeping (or never getting) Pro.
  throw new Error(`user_subscriptions upsert failed: ${error.message}`)
}

Deno.serve(async (req: Request) => {
  if (req.method !== 'POST') {
    return new Response('Method not allowed', { status: 405 })
  }

  const supabaseUrl = Deno.env.get('SUPABASE_URL')!
  const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
  const stripeSecret = Deno.env.get('STRIPE_SECRET_KEY')!
  const webhookSecret = Deno.env.get('STRIPE_WEBHOOK_SECRET')!

  const stripe = new Stripe(stripeSecret, { apiVersion: '2024-06-20' })
  const admin = createClient(supabaseUrl, serviceRoleKey)

  const sig = req.headers.get('stripe-signature')
  if (!sig) return new Response('missing signature', { status: 400 })

  const rawBody = await req.text()
  let event: Stripe.Event
  try {
    event = await stripe.webhooks.constructEventAsync(rawBody, sig, webhookSecret)
  } catch (err) {
    console.error('webhook signature verification failed:', err)
    return new Response('invalid signature', { status: 400 })
  }

  try {
    switch (event.type) {
      case 'checkout.session.completed':
      case 'checkout.session.async_payment_succeeded': {
        const session = event.data.object as Stripe.Checkout.Session
        if (passOf(session)) {
          // A pass: applied once its payment has cleared (a card at once; a
          // bank debit later, with async_payment_succeeded).
          const userId = session.metadata?.supabase_user_id
          if (!userId) {
            console.error('webhook: pass checkout', session.id, 'has no user')
            break
          }
          await grantPass(admin, session, userId)
        } else if (session.mode === 'subscription' && session.subscription) {
          const subId = typeof session.subscription === 'string'
            ? session.subscription
            : session.subscription.id
          const subscription = await stripe.subscriptions.retrieve(subId)
          await syncSubscription(admin, stripe, subscription)
        }
        break
      }
      case 'customer.subscription.created':
      case 'customer.subscription.updated':
      case 'customer.subscription.deleted': {
        const subscription = event.data.object as Stripe.Subscription
        await syncSubscription(admin, stripe, subscription)
        break
      }
      case 'invoice.payment_failed': {
        const invoice = event.data.object as Stripe.Invoice
        if (invoice.subscription) {
          const subId = typeof invoice.subscription === 'string'
            ? invoice.subscription
            : invoice.subscription.id
          const subscription = await stripe.subscriptions.retrieve(subId)
          await syncSubscription(admin, stripe, subscription)
        }
        break
      }
    }
  } catch (err) {
    console.error('webhook handler error:', err)
    return new Response('handler error', { status: 500 })
  }

  return new Response(JSON.stringify({ received: true }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  })
})
