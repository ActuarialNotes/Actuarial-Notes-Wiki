// The daily email's settings (docs/daily-plan-email.md): on or off, and the
// hour it is sent, kept in user_email_prefs. Opened from Settings' Daily email
// row and from the email's own footer link (/dashboard?reminders=1). The email
// is free: it sends Today's session for each exam.

import { useId } from 'react'
import { Loader2 } from 'lucide-react'
import { useEmailPrefs } from '@/hooks/useEmailPrefs'
import { detectTimezone } from '@/lib/dailyEmail'
import { hourValue } from '@/lib/you'
import { Button } from '@/components/ui/button'
import { Popup, PopupTitle } from '@/components/ui/Popup'
import { SwitchRow } from '@/components/you/rows'

const HOURS = Array.from({ length: 24 }, (_, h) => h)

export function DailyEmailSheet({ email, onClose }: { email: string; onClose: () => void }) {
  const titleId = useId()
  const hourId = useId()
  const { prefs, loading, saving, error, save } = useEmailPrefs()

  return (
    <Popup onClose={onClose} labelledBy={titleId}>
      <PopupTitle id={titleId}>Daily email</PopupTitle>
      <p className="text-[17px] leading-normal">
        Today’s session for each of your exams, sent to <strong className="break-all">{email}</strong>. A day with
        nothing waiting sends nothing.
      </p>

      {loading ? (
        <div className="flex justify-center py-4" aria-busy="true">
          <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
        </div>
      ) : (
        <>
          <div className="flex flex-col divide-y divide-border">
            <SwitchRow
              label="Send it every day"
              on={prefs.dailyPlanEmail}
              onChange={next => { if (!saving) void save({ dailyPlanEmail: next, offered: true }) }}
              testId="daily-email-switch"
            />
            {prefs.dailyPlanEmail && (
              <div className="flex min-h-[56px] items-center gap-3.5">
                <label htmlFor={hourId} className="flex-1 text-[17px] font-medium">Send at</label>
                <select
                  id={hourId}
                  value={prefs.sendHourLocal}
                  disabled={saving}
                  onChange={e => void save({ sendHourLocal: Number(e.target.value) })}
                  className="h-11 rounded-[14px] border-[1.5px] border-foreground bg-ground px-3 text-base font-semibold text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {HOURS.map(h => <option key={h} value={h}>{hourValue(h)}</option>)}
                </select>
              </div>
            )}
          </div>
          {prefs.dailyPlanEmail && (
            <p className="text-[15px] leading-normal">
              The hour is in this device’s time zone ({detectTimezone()}). Changing it on another device moves the
              email to that device’s zone.
            </p>
          )}
          {error && <p role="alert" className="text-[15px] font-semibold">The change wasn’t saved. Try again in a minute.</p>}
          <Button size="main" className="w-full" onClick={onClose}>Done</Button>
        </>
      )}
    </Popup>
  )
}
