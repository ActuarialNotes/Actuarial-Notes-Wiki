import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'
import Stripe from 'https://esm.sh/stripe@14.21.0?target=deno'
import { LIVE_STATUSES, subscriptionRow, writeSubscriptionRow } from '../_shared/subscription.ts'

// Post-payment sync fallback: called by the frontend after Stripe redirects back
// to the app. Bridges the gap when webhooks are slow or not yet configured.
import { addPass, paidPass } from '../_shared/proPass.ts'

const APP_ORIGIN = 'https://quiz.actuarialnotes.com'
// What the reader sees when Pro can't be checked; the cause goes to the log.
const SYNC_FAILED = 'Your subscription couldn’t be checked just now. Try again in a minute.'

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
  if (req.method !== 'POST') {
    return new Response('Method not allowed', { status: 405 })
  }

  try {
    const authHeader = req.headers.get('Authorization')
    if (!authHeader) return json({ error: 'Unauthorized' }, 401)
    const token = authHeader.replace(/^Bearer\s+/i, '')

    const supabaseUrl = Deno.env.get('SUPABASE_URL')!
    const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    const stripeSecret = Deno.env.get('STRIPE_SECRET_KEY')
    if (!stripeSecret) {
      console.error('stripe-sync-session: STRIPE_SECRET_KEY is not set')
      return json({ error: SYNC_FAILED }, 500)
    }

    const admin = createClient(supabaseUrl, serviceRoleKey)
    const { data: { user }, error: userErr } = await admin.auth.getUser(token)
    if (userErr || !user) return json({ error: 'Unauthorized' }, 401)

    const stripe = new Stripe(stripeSecret, { apiVersion: '2024-06-20' })

    let body: { sessionId?: string } = {}
    try {
      body = await req.json()
    } catch {
      // sessionId is optional — we'll fall back to the customer's latest session
    }

    const { sessionId } = body

    // Look up the user's stripe_customer_id from the DB
    const { data: subRow } = await admin
      .from('user_subscriptions')
      .select('stripe_customer_id')
      .eq('user_id', user.id)
      .maybeSingle()

    let subscription: Stripe.Subscription | null = null

    if (sessionId) {
      // Retrieve the specific checkout session the user just completed
      const session = await stripe.checkout.sessions.retrieve(sessionId)

      // Security: ensure this session belongs to the authenticated user
      const sessionUserId = session.metadata?.supabase_user_id
      const sessionCustomerId = typeof session.customer === 'string'
        ? session.customer
        : session.customer?.id ?? null

      const ownsSession =
        sessionUserId === user.id ||
        (subRow?.stripe_customer_id && sessionCustomerId === subRow.stripe_customer_id)

      if (!ownsSession) {
        console.error('stripe-sync-session: session does not belong to user', user.id)
        return json({ error: 'That checkout belongs to a different account. Sign in with the account you paid with.' }, 403)
      }

      const pass = paidPass(session)
      if (pass) {
        await addPass(admin, session, pass)
        return json({ synced: true, tier: 'premium', status: 'active' })
      }

      if (session.payment_status !== 'paid' || session.mode !== 'subscription' || !session.subscription) {
        // Nothing to sync — session isn't a completed subscription payment
        return json({ synced: false, reason: 'session not paid or not a subscription' })
      }

      const subId = typeof session.subscription === 'string'
        ? session.subscription
        : session.subscription.id
      subscription = await stripe.subscriptions.retrieve(subId)
    } else if (subRow?.stripe_customer_id) {
      // No session ID provided — the customer's newest subscription that is
      // still live (active, or a renewal being retried), so a reader whose card
      // failed gets their row back too.
      const subscriptions = await stripe.subscriptions.list({
        customer: subRow.stripe_customer_id,
        limit: 10,
        status: 'all',
      })
      subscription = subscriptions.data.find(s => LIVE_STATUSES.has(s.status)) ?? null
    }

    if (!subscription && subRow?.stripe_customer_id) {
      // No subscription: any pass paid for, oldest first. One already added adds nothing.
      const sessions = await stripe.checkout.sessions.list({ customer: subRow.stripe_customer_id, limit: 100 })
      for (const session of sessions.data.reverse()) {
        const pass = paidPass(session)
        if (pass) await addPass(admin, session, pass)
      }
      const { data: after } = await admin.from('user_subscriptions').select('tier, status, current_period_end').eq('user_id', user.id).maybeSingle()
      if (after?.tier === 'premium' && after.current_period_end && new Date(after.current_period_end).getTime() > Date.now()) {
        return json({ synced: true, tier: after.tier, status: after.status })
      }
    }

    if (!subscription) {
      return json({ synced: false, reason: 'no subscription found' })
    }

    const row = subscriptionRow(user.id, subscription)
    const writeErr = await writeSubscriptionRow(admin, row)
    if (writeErr) throw new Error(`user_subscriptions upsert failed: ${writeErr.message}`)
    const { tier, status } = row

    return json({ synced: true, tier, status })
  } catch (err) {
    console.error('stripe-sync-session error:', err)
    return json({ error: SYNC_FAILED }, 500)
  }
})
