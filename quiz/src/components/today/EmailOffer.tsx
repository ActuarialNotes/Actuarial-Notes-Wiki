// The daily email, offered once (docs/daily-plan-email.md): under Today's
// session once it is finished, to a signed-in reader who hasn't turned the
// email on and hasn't been asked. Either answer is kept on the account
// (`user_email_prefs.offered`), so it is never offered again; the email stays
// in Settings either way. Beside it, what the email's Turn it off link opens.

import { useEffect, useId, useState } from 'react'
import { Loader2 } from 'lucide-react'
import { useEmailPrefs } from '@/hooks/useEmailPrefs'
import { supabase } from '@/lib/supabase'
import { Popup, PopupTitle } from '@/components/ui/Popup'
import { hourValue } from '@/lib/you'
import { Button } from '@/components/ui/button'
import { OUTLINE_CARD } from '@/components/ui/OutlineCard'
import { cn } from '@/lib/utils'

export function EmailOffer({ className }: { className?: string }) {
  const { prefs, loading, saving, save } = useEmailPrefs()
  if (loading || prefs.dailyPlanEmail || prefs.offered) return null
  return (
    <section
      aria-label="Daily email"
      className={cn(OUTLINE_CARD, 'flex flex-col gap-3 p-5', className)}
      data-testid="email-offer"
    >
      <h2 className="text-[17px] font-bold">Get tomorrow’s session by email</h2>
      <p className="text-[15px] leading-normal">
        Each morning at {hourValue(prefs.sendHourLocal)}, what Today has for each of your exams. You can change the
        time or turn it off in Settings.
      </p>
      <div className="flex gap-2">
        <Button
          variant="edge"
          className="flex-1"
          disabled={saving}
          onClick={() => void save({ dailyPlanEmail: true, offered: true })}
          data-testid="email-offer-on"
        >
          Turn it on
        </Button>
        <Button
          variant="ghost"
          className="flex-1"
          disabled={saving}
          onClick={() => void save({ offered: true })}
          data-testid="email-offer-no"
        >
          No thanks
        </Button>
      </div>
    </section>
  )
}

/**
 * The email's Turn it off link (`/dashboard?email-off=1&u=…&t=…`): turns the
 * email off with the link's signed token, so it works on a device that isn't
 * signed in, and says so.
 */
export function EmailOffNotice({ userId, token, onClose }: { userId: string; token: string; onClose: () => void }) {
  const titleId = useId()
  const [state, setState] = useState<'working' | 'off' | 'failed'>('working')
  useEffect(() => {
    let cancelled = false
    supabase.functions
      .invoke('daily-plan-email', { body: { u: userId, t: token } })
      .then(({ data, error }: { data: { off?: boolean } | null; error: unknown }) => {
        if (!cancelled) setState(!error && data?.off ? 'off' : 'failed')
      })
      .catch(() => { if (!cancelled) setState('failed') })
    return () => { cancelled = true }
  }, [userId, token])

  return (
    <Popup onClose={onClose} labelledBy={titleId}>
      <PopupTitle id={titleId}>Daily email</PopupTitle>
      {state === 'working' ? (
        <div className="flex justify-center py-4" aria-busy="true">
          <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
        </div>
      ) : state === 'off' ? (
        <p className="text-[17px] leading-normal" data-testid="email-off-done">
          The daily email is off. You can turn it back on in Settings.
        </p>
      ) : (
        <p role="alert" className="text-[17px] leading-normal">
          The email couldn’t be turned off from this link. Turn it off in Settings, or try the link again in a minute.
        </p>
      )}
      <Button size="main" className="w-full" onClick={onClose}>Done</Button>
    </Popup>
  )
}
