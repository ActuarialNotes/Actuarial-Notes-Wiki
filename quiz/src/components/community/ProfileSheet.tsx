// Setting up, changing and turning on a reader's Community profile
// (docs/community-makeover.md §4). Two steps in one popup: what the profile
// shows (a handle, the Gem Shop character, and a switch per detail, all off
// but the exam), then, before it first goes live or after the guidelines
// change, the guidelines with the 18+ confirmation. The database checks the
// handle, the age and the guidelines again (`save_community_profile`).

import { useId, useState } from 'react'
import { Link } from 'react-router-dom'
import { Check } from 'lucide-react'
import { Popup, PopupFoot, PopupTitle } from '@/components/ui/Popup'
import { buttonVariants } from '@/components/ui/buttonVariants'
import { RowGroup, SwitchRow } from '@/components/you/rows'
import { GUIDELINE_RULES, GUIDELINES_INTRO, HOW_WE_CHECK } from '@/lib/community/guidelines'
import {
  DEFAULT_SHOW,
  PROFILE_FIELDS,
  SAVE_PROBLEM,
  handleProblem,
  needsGuidelines,
  readerLine,
  sittingLabel,
  type AnimalAvatar,
  type OwnProfile,
  type PathStep,
  type ProfileField,
  type ShowFields,
} from '@/lib/community/profile'
import type { ProfileInput } from '@/hooks/useCommunityProfile'
import { PathSquares, ReaderAvatar } from './People'
import { cn } from '@/lib/utils'

/** What the account has now, offered to the profile: it is copied when saved, never read live. */
export interface ProfileSnapshot {
  avatar: AnimalAvatar
  examKey: string | null
  sitting: string | null
  city: string | null
  path: PathStep[]
  streak: number | null
}

const PLAIN = 'h-11 w-full rounded-full text-[15px] font-bold underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'

export function ProfileSheet({
  own,
  snapshot,
  examName,
  onSave,
  onPause,
  onDelete,
  onClose,
}: {
  own: OwnProfile | null
  snapshot: ProfileSnapshot
  examName: (key: string) => string
  onSave: (input: ProfileInput) => Promise<string>
  onPause: () => Promise<boolean>
  onDelete: () => Promise<boolean>
  onClose: () => void
}) {
  const titleId = useId()
  const handleId = useId()
  const [step, setStep] = useState<'fields' | 'guidelines'>('fields')
  const [handle, setHandle] = useState(own?.handle ?? '')
  const [show, setShow] = useState<ShowFields>(own?.show ?? DEFAULT_SHOW)
  const [adult, setAdult] = useState(own?.adult ?? false)
  const [busy, setBusy] = useState(false)
  const [problem, setProblem] = useState<string | null>(null)
  const [confirmDelete, setConfirmDelete] = useState(false)

  const typed = handle.trim() ? handleProblem(handle) : null
  const guidelinesDue = needsGuidelines(own) || !own?.adult
  const live = own?.live ?? false

  const value: Record<ProfileField, string | null> = {
    exams: snapshot.examKey ? [examName(snapshot.examKey), sittingLabel(snapshot.sitting)].filter(Boolean).join(', ') : null,
    city: snapshot.city,
    path: snapshot.path.length ? `${snapshot.path.filter(s => s.state === 'done').length} passed, ${snapshot.path.filter(s => s.state === 'studying').length} studying` : null,
    streak: snapshot.streak ? `${snapshot.streak} days` : null,
    replies: 'Only events you reply Going to',
    groups: 'Only groups you follow',
  }

  const save = async (goLive: boolean) => {
    setBusy(true)
    setProblem(null)
    const answer = await onSave({
      handle,
      avatar: snapshot.avatar,
      show,
      examKey: snapshot.examKey,
      sitting: snapshot.sitting,
      city: snapshot.city,
      path: snapshot.path,
      streak: snapshot.streak,
      live: goLive,
      adult: adult || !!own?.adult,
      guidelines: goLive && (step === 'guidelines' || !needsGuidelines(own)),
    })
    setBusy(false)
    if (answer === 'saved') onClose()
    else {
      setProblem(SAVE_PROBLEM[answer] ?? 'Your profile couldn’t be saved just now. Try again.')
      if (answer.startsWith('handle')) setStep('fields')
    }
  }

  const preview = readerLine(
    {
      examKey: show.exams ? snapshot.examKey : null,
      sitting: show.exams ? snapshot.sitting : null,
      city: show.city ? snapshot.city : null,
      streak: show.streak ? snapshot.streak : null,
    },
    examName,
  )

  if (step === 'guidelines') {
    return (
      <Popup onClose={onClose} labelledBy={titleId}>
        <PopupTitle id={titleId}>Community guidelines</PopupTitle>
        <p className="text-base leading-normal">{GUIDELINES_INTRO}</p>
        <ol className="flex flex-col gap-3" data-testid="community-guidelines">
          {GUIDELINE_RULES.map(r => (
            <li key={r.n} className="flex gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-[1.5px] border-foreground text-sm font-bold">{r.n}</span>
              <span className="text-[15px] leading-normal">
                <strong>{r.title}.</strong> {r.body}
              </span>
            </li>
          ))}
        </ol>
        <p className="text-[15px] leading-normal">
          <strong>How we check.</strong> {HOW_WE_CHECK}
        </p>
        <p className="text-[15px] leading-normal">You can turn your profile off at any time, here or on the People tab. It disappears straight away.</p>
        <button
          type="button"
          role="checkbox"
          aria-checked={adult}
          onClick={() => setAdult(a => !a)}
          data-testid="community-adult"
          className="flex min-h-[52px] items-center gap-3 rounded-[18px] border-[1.5px] border-foreground px-4 text-left text-[15px] font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span className={cn('flex h-6 w-6 shrink-0 items-center justify-center rounded-[6px] border-[1.5px] border-foreground', adult && 'bg-foreground text-ground')}>
            {adult && <Check className="h-4 w-4" strokeWidth={3} aria-hidden />}
          </span>
          I am 18 or older
        </button>
        {problem && <p role="alert" className="text-[15px] font-semibold">{problem}</p>}
        <PopupFoot>
          <button
            type="button"
            disabled={!adult || busy}
            onClick={() => void save(true)}
            className={cn(buttonVariants({ size: 'main' }), 'w-full')}
            data-testid="community-agree"
          >
            I agree. Go live
          </button>
          <button type="button" onClick={() => setStep('fields')} className={cn(buttonVariants({ variant: 'edge', size: 'lg' }), 'w-full')}>
            Back
          </button>
        </PopupFoot>
      </Popup>
    )
  }

  return (
    <Popup onClose={onClose} labelledBy={titleId}>
      <PopupTitle id={titleId}>Your profile</PopupTitle>
      <p className="text-base leading-normal">
        {live ? 'Your profile is live. Readers who are signed in can see it.' : 'Your profile is off. No one can see it until you go live.'}
      </p>

      <div className="flex items-center gap-4 rounded-[22px] border border-border p-4" data-testid="community-profile-preview">
        <ReaderAvatar avatar={snapshot.avatar} size={64} />
        <span className="min-w-0 flex-1">
          <span className="block truncate text-lg font-bold">{handle.trim() || 'Your handle'}</span>
          {preview && <span className="block text-sm font-medium">{preview}</span>}
          {show.path && <PathSquares path={snapshot.path} className="mt-1.5" />}
        </span>
      </div>
      <p className="text-sm">
        Your picture is your Gem Shop character.{' '}
        <Link to="/store/gems" className="font-bold underline underline-offset-2">
          Change it in the Gem Shop
        </Link>
      </p>

      <label htmlFor={handleId} className="flex flex-col gap-1.5">
        <span className="text-[15px] font-bold">Handle</span>
        <input
          id={handleId}
          value={handle}
          onChange={e => setHandle(e.target.value)}
          maxLength={24}
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          placeholder="exam5_fox"
          data-testid="community-handle"
          className="h-12 rounded-[14px] border-[1.5px] border-foreground bg-ground px-4 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          aria-describedby={`${handleId}-hint`}
        />
        <span id={`${handleId}-hint`} className="text-sm">
          {typed ? SAVE_PROBLEM[typed] : 'Not your name. 3 to 24 letters, numbers or underscores.'}
        </span>
      </label>

      <RowGroup title="What it shows">
        {PROFILE_FIELDS.map(f => (
          <div key={f.key} className="flex flex-col pb-2">
            <SwitchRow label={f.label} on={show[f.key]} onChange={on => setShow(s => ({ ...s, [f.key]: on }))} testId={`community-show-${f.key}`} />
            <span className="-mt-2 text-sm">{value[f.key] ?? f.hint}</span>
          </div>
        ))}
      </RowGroup>

      {problem && <p role="alert" className="text-[15px] font-semibold">{problem}</p>}

      {own && (
        <div className="flex flex-col">
          {live && (
            <button type="button" className={PLAIN} disabled={busy} onClick={() => void onPause().then(ok => ok && onClose())} data-testid="community-pause">
              Turn off your profile
            </button>
          )}
          {confirmDelete ? (
            <button type="button" className={cn(PLAIN, 'text-destructive')} disabled={busy} onClick={() => void onDelete().then(ok => ok && onClose())} data-testid="community-delete-confirm">
              Delete it, with your follows and blocks
            </button>
          ) : (
            <button type="button" className={cn(PLAIN, 'text-destructive')} onClick={() => setConfirmDelete(true)}>
              Delete your profile
            </button>
          )}
        </div>
      )}

      <PopupFoot>
        {live && !guidelinesDue ? (
          <button type="button" disabled={busy || !!typed || !handle.trim()} onClick={() => void save(true)} className={cn(buttonVariants({ size: 'main' }), 'w-full')} data-testid="community-save">
            Save
          </button>
        ) : (
          <>
            <button
              type="button"
              disabled={busy || !!typed || !handle.trim()}
              onClick={() => (guidelinesDue ? setStep('guidelines') : void save(true))}
              className={cn(buttonVariants({ size: 'main' }), 'w-full')}
              data-testid="community-next"
            >
              {guidelinesDue ? 'Next' : 'Go live'}
            </button>
            <button
              type="button"
              disabled={busy || !!typed || !handle.trim()}
              onClick={() => void save(false)}
              className={cn(buttonVariants({ variant: 'edge', size: 'lg' }), 'w-full')}
              data-testid="community-save-off"
            >
              Save without going live
            </button>
          </>
        )}
      </PopupFoot>
    </Popup>
  )
}
