// One reader's profile (docs/community-makeover.md §4): their character,
// handle and the details they show, the events they're going to and the
// groups they follow when they show those, then Follow. Block and Report sit
// under it as plain text, since they are rarely wanted and never the point.
// Report is a second step in the same popup: which rule, a note, Send.

import { useId, useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { LoadingMark } from '@/components/LoadingMark'
import { ListPanel } from '@/components/ui/ListPanel'
import { Popup, PopupFoot, PopupTitle } from '@/components/ui/Popup'
import { buttonVariants } from '@/components/ui/buttonVariants'
import { useCommunityReader } from '@/hooks/useCommunityProfile'
import { GUIDELINE_RULES, OTHER_RULE } from '@/lib/community/guidelines'
import { readerLine } from '@/lib/community/profile'
import { FollowButton } from './CommunityPopups'
import { PathSquares, ReaderAvatar } from './People'
import { cn } from '@/lib/utils'

const PLAIN = 'h-11 w-full rounded-full text-[15px] font-bold underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'
const LINK_ROW =
  "relative flex min-h-[48px] w-full items-center gap-3 px-4 py-2 text-left text-[15px] font-semibold hover:bg-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring before:pointer-events-none before:absolute before:left-4 before:right-0 before:top-0 before:h-px before:bg-border before:content-['']"

export function ReaderPopup({
  handle,
  examName,
  eventTitle,
  groupName,
  onOpenEvent,
  onOpenGroup,
  onEditOwn,
  onBlocked,
  back,
  onClose,
}: {
  handle: string
  /** The popup this one was opened from. */
  back?: { label: string; onBack: () => void }
  examName: (key: string) => string
  /** An event's title, or null for one no longer in the catalogue. */
  eventTitle: (id: string) => string | null
  groupName: (id: string) => string | null
  onOpenEvent: (id: string) => void
  onOpenGroup: (id: string) => void
  onEditOwn: () => void
  /** After a block: the lists drop the reader. */
  onBlocked: () => void
  onClose: () => void
}) {
  const titleId = useId()
  const noteId = useId()
  const { status, reader, follow, block, report } = useCommunityReader(handle)
  const [step, setStep] = useState<'profile' | 'report' | 'block' | 'sent'>('profile')
  const [rule, setRule] = useState<number | null>(null)
  const [note, setNote] = useState('')
  const [busy, setBusy] = useState(false)
  const [problem, setProblem] = useState<string | null>(null)

  if (status === 'loading') {
    return (
      <Popup onClose={onClose} back={back} label={handle}>
        <LoadingMark className="flex justify-center py-12" />
      </Popup>
    )
  }
  if (!reader) {
    return (
      <Popup onClose={onClose} back={back} labelledBy={titleId}>
        <PopupTitle id={titleId}>{handle}</PopupTitle>
        <p className="text-base">This profile isn’t live any more.</p>
      </Popup>
    )
  }

  if (step === 'sent') {
    return (
      <Popup onClose={onClose} back={back} labelledBy={titleId}>
        <PopupTitle id={titleId}>Report sent</PopupTitle>
        <p className="text-base leading-normal">Thanks. A moderator reads every report. {reader.handle} isn’t told who sent it.</p>
        <PopupFoot>
          <button type="button" onClick={onClose} className={cn(buttonVariants({ size: 'main' }), 'w-full')}>
            Done
          </button>
        </PopupFoot>
      </Popup>
    )
  }

  if (step === 'block') {
    return (
      <Popup onClose={onClose} back={back} labelledBy={titleId}>
        <PopupTitle id={titleId}>Block {reader.handle}?</PopupTitle>
        <p className="text-base leading-normal">
          You won’t see each other anywhere in Community, and they can’t follow you. They aren’t told.
        </p>
        {problem && <p role="alert" className="text-[15px] font-semibold">{problem}</p>}
        <PopupFoot>
          <button
            type="button"
            disabled={busy}
            data-testid="community-block-confirm"
            onClick={async () => {
              setBusy(true)
              const ok = await block(true)
              setBusy(false)
              if (ok) {
                onBlocked()
                onClose()
              } else setProblem('That didn’t work just now. Try again.')
            }}
            className={cn(buttonVariants({ size: 'main' }), 'w-full')}
          >
            Block
          </button>
          <button type="button" onClick={() => setStep('profile')} className={cn(buttonVariants({ variant: 'edge', size: 'lg' }), 'w-full')}>
            Cancel
          </button>
        </PopupFoot>
      </Popup>
    )
  }

  if (step === 'report') {
    const rules = [...GUIDELINE_RULES.map(r => ({ n: r.n, label: r.title })), { n: OTHER_RULE, label: 'Something else' }]
    return (
      <Popup onClose={onClose} back={back} labelledBy={titleId}>
        <PopupTitle id={titleId}>Report {reader.handle}</PopupTitle>
        <p className="text-base leading-normal">Which rule does their profile break?</p>
        <div role="radiogroup" aria-label="Rule" className="flex flex-col gap-1.5" data-testid="community-report-rules">
          {rules.map(r => (
            <button
              key={r.n}
              type="button"
              role="radio"
              aria-checked={rule === r.n}
              onClick={() => setRule(r.n)}
              className={cn(
                'flex min-h-[48px] items-center gap-3 rounded-[16px] border-[1.5px] px-4 text-left text-[15px] font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                rule === r.n ? 'border-foreground bg-foreground text-ground' : 'border-border',
              )}
            >
              {r.n < OTHER_RULE && <span className="w-4 shrink-0 tabular-nums">{r.n}</span>}
              {r.label}
            </button>
          ))}
        </div>
        <label htmlFor={noteId} className="flex flex-col gap-1.5">
          <span className="text-[15px] font-bold">What happened (optional)</span>
          <textarea
            id={noteId}
            value={note}
            onChange={e => setNote(e.target.value)}
            maxLength={1000}
            rows={3}
            className="rounded-[14px] border-[1.5px] border-foreground bg-ground px-4 py-3 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
        </label>
        {problem && <p role="alert" className="text-[15px] font-semibold">{problem}</p>}
        <PopupFoot>
          <button
            type="button"
            disabled={!rule || busy}
            data-testid="community-report-send"
            onClick={async () => {
              if (!rule) return
              setBusy(true)
              const answer = await report(rule, note)
              setBusy(false)
              if (answer === 'sent') setStep('sent')
              else if (answer === 'limit') setProblem('You’ve sent a lot of reports today. Try again tomorrow.')
              else setProblem('The report couldn’t be sent just now. Try again.')
            }}
            className={cn(buttonVariants({ size: 'main' }), 'w-full')}
          >
            Send report
          </button>
          <button type="button" onClick={() => setStep('profile')} className={cn(buttonVariants({ variant: 'edge', size: 'lg' }), 'w-full')}>
            Back
          </button>
        </PopupFoot>
      </Popup>
    )
  }

  const line = readerLine(reader, examName)
  const going = reader.going.map(id => ({ id, title: eventTitle(id) })).filter((e): e is { id: string; title: string } => !!e.title)
  const groups = reader.groups.map(id => ({ id, name: groupName(id) })).filter((g): g is { id: string; name: string } => !!g.name)

  return (
    <Popup onClose={onClose} back={back} labelledBy={titleId}>
      <div className="flex items-center gap-4" data-testid="community-reader-popup">
        <ReaderAvatar avatar={reader.avatar} size={72} />
        <span className="min-w-0 flex-1">
          <PopupTitle id={titleId} className="truncate">{reader.handle}</PopupTitle>
          {line && <span className="mt-0.5 block text-[15px] font-medium">{line}</span>}
        </span>
      </div>
      {reader.path.length > 0 && (
        <section className="flex flex-col gap-2" aria-label="Exams">
          <h3 className="text-[15px] font-bold">Exams</h3>
          <PathSquares path={reader.path} />
        </section>
      )}
      {going.length > 0 && (
        <section className="flex flex-col gap-2" aria-label="Going to">
          <h3 className="text-[15px] font-bold">Going to</h3>
          <ListPanel>
            {going.map(e => (
              <button key={e.id} type="button" className={LINK_ROW} onClick={() => onOpenEvent(e.id)}>
                <span className="min-w-0 flex-1 truncate">{e.title}</span>
                <ChevronRight className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden />
              </button>
            ))}
          </ListPanel>
        </section>
      )}
      {groups.length > 0 && (
        <section className="flex flex-col gap-2" aria-label="Follows">
          <h3 className="text-[15px] font-bold">Follows</h3>
          <ListPanel>
            {groups.map(g => (
              <button key={g.id} type="button" className={LINK_ROW} onClick={() => onOpenGroup(g.id)}>
                <span className="min-w-0 flex-1 truncate">{g.name}</span>
                <ChevronRight className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden />
              </button>
            ))}
          </ListPanel>
        </section>
      )}
      {reader.isSelf ? (
        <>
          <p className="text-[15px]">This is how other readers see your profile.</p>
          <button type="button" onClick={onEditOwn} className={cn(buttonVariants({ variant: 'edge', size: 'lg' }), 'w-full')}>
            Change what it shows
          </button>
        </>
      ) : (
        <>
          <FollowButton following={reader.followed} onToggle={() => void follow(!reader.followed)} what={reader.handle} />
          {reader.followed && <p className="text-sm">They aren’t told. Readers you follow are listed first on People.</p>}
          <div className="flex flex-col">
            <button type="button" className={PLAIN} onClick={() => setStep('report')} data-testid="community-report">
              Report
            </button>
            <button type="button" className={PLAIN} onClick={() => setStep('block')} data-testid="community-block">
              Block
            </button>
          </div>
        </>
      )}
    </Popup>
  )
}
