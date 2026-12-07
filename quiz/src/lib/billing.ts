import { supabase } from '@/lib/supabase'

/**
 * Open Stripe's billing page for this account (the `stripe-create-portal`
 * function), coming back to `returnUrl`. Resolves false when it couldn't open;
 * the cause goes to the console, and the caller shows its own sentence.
 */
export async function openBillingPage(returnUrl: string = window.location.href): Promise<boolean> {
  try {
    const { data, error } = await supabase.functions.invoke('stripe-create-portal', {
      body: { return_url: returnUrl },
    })
    if (error || !data?.url) throw new Error('portal')
    window.location.href = data.url
    return true
  } catch (err) {
    console.error('billing: the billing page failed to open:', err)
    return false
  }
}
