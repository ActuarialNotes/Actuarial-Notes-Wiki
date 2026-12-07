import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'
import Stripe from 'https://esm.sh/stripe@14.21.0?target=deno'

// What the reader sees when their subscription couldn't be stopped; the cause
// goes to the log. The account is kept, so nothing is lost and they can retry.
const BILLING_NOT_CANCELLED = 'Your Pro subscription couldn’t be cancelled, so your account wasn’t deleted. Try again in a minute, or contact us from Help.'

// Every Stripe status that can still charge the card. `canceled` and
// `incomplete_expired` are over and are left alone.
const LIVE_STATUSES = new Set(['active', 'trialing', 'past_due', 'unpaid', 'incomplete', 'paused'])

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': 'https://quiz.actuarialnotes.com',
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

  const authHeader = req.headers.get('Authorization')
  if (!authHeader) return json({ error: 'Unauthorized' }, 401)

  const token = authHeader.replace(/^Bearer\s+/i, '')

  const supabaseUrl = Deno.env.get('SUPABASE_URL')!
  const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
  const adminClient = createClient(supabaseUrl, serviceRoleKey)

  const { data: { user }, error: userErr } = await adminClient.auth.getUser(token)
  if (userErr || !user) return json({ error: 'Unauthorized' }, 401)

  // Stop billing before the account goes. Deleting the user cascades away the
  // `user_subscriptions` row, which is the only link from the account to its
  // Stripe customer: a subscription left running then charges a reader who has
  // no billing page to cancel on. So if anything here fails, nothing is deleted.
  const { data: sub, error: subErr } = await adminClient
    .from('user_subscriptions')
    .select('stripe_customer_id')
    .eq('user_id', user.id)
    .maybeSingle()
  if (subErr) {
    console.error('delete-account: subscription lookup failed:', subErr)
    return json({ error: BILLING_NOT_CANCELLED }, 500)
  }

  const customerId = (sub?.stripe_customer_id as string | null | undefined) ?? null
  if (customerId) {
    const stripeSecret = Deno.env.get('STRIPE_SECRET_KEY')
    if (!stripeSecret) {
      console.error('delete-account: STRIPE_SECRET_KEY is not set')
      return json({ error: BILLING_NOT_CANCELLED }, 500)
    }
    try {
      const stripe = new Stripe(stripeSecret, { apiVersion: '2024-06-20' })
      // Every subscription on the customer, not only the one the row names: a
      // second checkout can leave two running.
      for await (const subscription of stripe.subscriptions.list({ customer: customerId, status: 'all', limit: 100 })) {
        if (!LIVE_STATUSES.has(subscription.status)) continue
        await stripe.subscriptions.cancel(subscription.id)
      }
    } catch (err) {
      console.error('delete-account: cancelling the Stripe subscription failed:', err)
      return json({ error: BILLING_NOT_CANCELLED }, 500)
    }
  }

  const { error: deleteErr } = await adminClient.auth.admin.deleteUser(user.id)
  if (deleteErr) {
    console.error('delete-account: deleteUser failed:', deleteErr)
    return json({ error: 'Your account couldn’t be deleted just now. Nothing was removed. Try again in a minute.' }, 500)
  }

  return json({ success: true })
})
