// The one thing to do next about Pro: get it, pay a bill that stopped it, or
// sign in first. The foot of the Upgrade page and of a popup that sells one Pro
// feature where it is (switcher/StudyPlanOffer.tsx), so checkout is written once.

import { useState } from 'react'
import { Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/hooks/useAuth'
import { useSubscription } from '@/hooks/useSubscription'
import { trackUpgradeClicked } from '@/lib/analytics'
import { openBillingPage } from '@/lib/billing'
import { supabase } from '@/lib/supabase'

// What a reader sees when checkout fails: never the server's own words (R5 in
// the app-copy skill), which can be a config error or "Unauthorized".
const CHECKOUT_FAILED = 'Checkout didn’t open. Try again in a minute, or contact us from Help if it keeps happening.'
// stripe-create-checkout refuses a second subscription (`already_subscribed`).
const ALREADY_SUBSCRIBED = 'You already have Pro on this account. You can manage it in Settings.'
const BILLING_FAILED = 'The billing page didn’t open. Try again in a minute, or contact us from Help.'
// A subscription whose retries are over but which wasn't cancelled: there is a
// bill to pay, not a new checkout to start.
const PAYMENT_FAILED = 'Your last payment didn’t go through, so Pro is off. Pay or update your card on the billing page to turn it back on.'

/** Checkout's refusal of a second subscription, told apart from a failure. */
class AlreadySubscribed extends Error {}

/** Draws nothing for a reader with Pro. `onSignIn` takes a signed-out reader to sign in and back. */
export function GetProFoot({ onSignIn }: { onSignIn: () => void }) {
  const { user } = useAuth()
  const { isPro, paymentDue, loading } = useSubscription()
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const waiting = loading || submitting

  async function handleUpgrade() {
    if (!user) {
      onSignIn()
      return
    }
    trackUpgradeClicked()
    setSubmitting(true)
    setError(null)
    try {
      const { data, error: invokeError } = await supabase.functions.invoke<{ url?: string; error?: string }>(
        'stripe-create-checkout',
        { body: {} },
      )
      if (invokeError) {
        let msg = invokeError.message
        const ctx = (invokeError as { context?: Response }).context
        let code: unknown = null
        if (ctx) {
          try {
            const body = await ctx.json()
            if (typeof body?.error === 'string') msg = body.error
            code = body?.code
          } catch {}
        }
        if (code === 'already_subscribed') throw new AlreadySubscribed(msg)
        console.error('upgrade: invoke error:', invokeError)
        throw new Error(msg)
      }
      if (data?.error) throw new Error(data.error)
      if (!data?.url) throw new Error('Missing checkout URL')
      window.location.assign(data.url)
    } catch (err) {
      console.error('upgrade: checkout failed:', err)
      setError(err instanceof AlreadySubscribed ? ALREADY_SUBSCRIBED : CHECKOUT_FAILED)
      setSubmitting(false)
    }
  }

  async function handleManage() {
    setSubmitting(true)
    setError(null)
    const ok = await openBillingPage()
    if (!ok) {
      setError(BILLING_FAILED)
      setSubmitting(false)
    }
  }

  if (isPro) return null
  // A payment failed and the retries are over: Pro is off, but the account
  // still has its subscription, so this offers the billing page.
  if (paymentDue) {
    return (
      <div className="flex flex-col gap-2" data-testid="upgrade-payment-failed">
        <p className="text-[15px] leading-normal">{PAYMENT_FAILED}</p>
        {error && <p role="alert" className="text-[15px] text-answer-incorrect">{error}</p>}
        <Button onClick={() => void handleManage()} disabled={waiting} size="main" className="w-full">
          {submitting ? 'Opening…' : 'Manage subscription'}
        </Button>
      </div>
    )
  }
  return (
    <div className="flex flex-col gap-2">
      {error && <p role="alert" className="text-[15px] text-answer-incorrect">{error}</p>}
      <Button
        onClick={() => void handleUpgrade()}
        disabled={waiting}
        size="main"
        className="w-full"
        data-testid="upgrade-get-pro"
      >
        {submitting ? (
          <>
            <Loader2 className="h-[18px] w-[18px] animate-spin" aria-hidden="true" />
            Opening checkout…
          </>
        ) : user ? 'Get Pro' : 'Sign in to get Pro'}
      </Button>
      <p className="text-center text-[13px]">Secure checkout with Stripe. Cancel anytime.</p>
    </div>
  )
}
