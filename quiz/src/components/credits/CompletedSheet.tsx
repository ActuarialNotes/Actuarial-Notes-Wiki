// Completed (Settings and the exam switcher's Edit, roadmap L36): every
// requirement the reader is done with, passed or held by credit, in one list in
// route order. A credit is tagged By credit with the rule it came by. A row
// opens the requirement, with the way to take it back; Add picks a requirement
// and asks how it was completed. By credit hands over to the credit checker.
//
// One popup with its views inside it, so nothing stacks a popup on a popup.

import { useId, useMemo, useState } from 'react'
import { ChevronRight, Plus } from 'lucide-react'
import { Popup, PopupTitle } from '@/components/ui/Popup'
import { Button } from '@/components/ui/button'
import { OUTLINE_TILE } from '@/components/ui/OutlineCard'
import { ExamLogo } from '@/components/ExamLogo'
import { useExamProgress } from '@/contexts/examProgress'
import { useExamCredits } from '@/hooks/useExamCredits'
import {
  addableRequirements,
  completedItems,
  completedName,
  requirementOrder,
  type CompletedItem,
} from '@/lib/examCreditClaims'
import { useCreditChecker } from '@/stores/creditChecker'
import { cn } from '@/lib/utils'

type View =
  | { kind: 'list' }
  | { kind: 'pick' }
  | { kind: 'how'; id: string }
  | { kind: 'item'; id: string }

const ROW = 'flex min-h-14 w-full items-center gap-3 py-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'
const TAG = 'shrink-0 rounded-full border-[1.5px] border-foreground px-2.5 py-0.5 text-[13px] font-semibold'

function HowTag({ how }: { how: CompletedItem['how'] }) {
  return <span className={cn(TAG, how === 'credit' && 'border-dashed')}>{how === 'credit' ? 'By credit' : 'Passed'}</span>
}

export default function CompletedSheet({ onClose }: { onClose: () => void }) {
  const titleId = useId()
  const { record, unclaim } = useExamCredits()
  const { progress, examRows, saveExamRows, selectedTrack } = useExamProgress()
  const showChecker = useCreditChecker(s => s.show)
  const [view, setView] = useState<View>({ kind: 'list' })
  const [how, setHow] = useState<'passed' | 'credit'>('passed')
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  const items = useMemo(
    () => completedItems(progress, record.credits, requirementOrder(selectedTrack)),
    [progress, record.credits, selectedTrack],
  )
  const addable = useMemo(
    () => addableRequirements(selectedTrack, new Set(items.map(i => i.id))),
    [selectedTrack, items],
  )

  const targetDate = (id: string) => examRows.find(r => r.exam_id === id)?.target_date ?? null
  const failed = (id: string) => `${completedName(id)} wasn't changed. Check your connection and try again.`
  const go = (next: View) => { setError(null); setView(next) }

  async function run(id: string, change: () => Promise<boolean>) {
    setBusy(true)
    setError(null)
    const ok = await change()
    setBusy(false)
    if (ok) setView({ kind: 'list' })
    else setError(failed(id))
  }

  const openChecker = () => { onClose(); showChecker() }

  if (view.kind === 'pick') {
    return (
      <Popup onClose={onClose} labelledBy={titleId}>
        <PopupTitle id={titleId}>Add to Completed</PopupTitle>
        {addable.length === 0 ? (
          <p className="text-[17px] leading-normal">Everything on your credential track is completed.</p>
        ) : (
          addable.map(section => (
            <section key={section.label} aria-label={section.label} className="flex flex-col">
              <h3 className="mb-1 text-[15px] font-bold">{section.label}</h3>
              <ul className={cn(OUTLINE_TILE, 'flex flex-col divide-y divide-border px-4')}>
                {section.items.map(item => (
                  <li key={item.id}>
                    <button type="button" className={ROW} onClick={() => { setHow('passed'); go({ kind: 'how', id: item.id }) }}>
                      <ExamLogo examKey={item.id} size="sm" />
                      <span className="min-w-0 flex-1 truncate text-[17px] font-medium">{item.name}</span>
                      <ChevronRight className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          ))
        )}
        <Button variant="outline" size="main" className="w-full" onClick={() => go({ kind: 'list' })}>
          Back
        </Button>
      </Popup>
    )
  }

  if (view.kind === 'how') {
    const id = view.id
    const choice = (value: 'passed' | 'credit', label: string) => (
      <button
        type="button"
        role="radio"
        aria-checked={how === value}
        onClick={() => setHow(value)}
        data-testid={`completed-how-${value}`}
        className={cn(
          'flex min-h-[64px] items-center rounded-[18px] border-[1.5px] px-4 text-left text-[17px] font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
          how === value ? 'border-foreground bg-pick text-pick-foreground' : 'border-border hover:border-foreground',
        )}
      >
        {label}
      </button>
    )
    return (
      <Popup onClose={onClose} labelledBy={titleId}>
        <div className="flex flex-col gap-1">
          <PopupTitle id={titleId}>Add to Completed</PopupTitle>
          <p className="text-[17px]">{completedName(id)}</p>
        </div>
        <div role="radiogroup" aria-label="How you completed it" className="grid grid-cols-2 gap-2.5">
          {choice('passed', 'I passed it')}
          {choice('credit', 'By credit')}
        </div>
        {error && <p role="alert" className="text-[15px] text-destructive">{error}</p>}
        <div className="flex flex-col gap-2.5">
          <Button
            size="main"
            className="w-full"
            disabled={busy}
            data-testid="completed-save"
            onClick={() => how === 'credit'
              ? openChecker()
              : void run(id, () => saveExamRows([{ exam_id: id, status: 'completed', target_date: targetDate(id) }]))}
          >
            {how === 'credit' ? 'Next' : 'Save'}
          </Button>
          <Button variant="outline" size="main" className="w-full" onClick={() => go({ kind: 'pick' })}>
            Back
          </Button>
        </div>
      </Popup>
    )
  }

  // An item taken back elsewhere falls through to the list.
  const item = view.kind === 'item' ? items.find(i => i.id === view.id) : undefined
  if (item) {
    return (
      <Popup onClose={onClose} labelledBy={titleId}>
        <div className="flex items-center gap-3">
          <ExamLogo examKey={item.id} size="md" />
          <div className="min-w-0 flex-1">
            <PopupTitle id={titleId}>{item.name}</PopupTitle>
            <p className="text-[17px]">{item.how === 'credit' ? 'By credit' : 'Passed'}</p>
          </div>
        </div>
        {item.rule && (
          <div className={cn(OUTLINE_TILE, 'flex min-h-14 items-center gap-3 px-4')}>
            <span className="flex-1 text-[17px] font-medium">Rule</span>
            <span className="text-[15px]" data-testid="completed-rule">{item.rule}</span>
          </div>
        )}
        {error && <p role="alert" className="text-[15px] text-destructive">{error}</p>}
        <div className="flex flex-col gap-2.5">
          <Button
            variant="outline"
            size="main"
            className="w-full"
            disabled={busy}
            data-testid="completed-remove"
            onClick={() => void run(item.id, item.how === 'credit'
              ? () => unclaim(item.id)
              // A pass marked by mistake goes back to the reader's exams.
              : () => saveExamRows([{ exam_id: item.id, status: 'in_progress', target_date: targetDate(item.id) }]))}
          >
            {item.how === 'credit' ? 'Remove credit' : 'Not passed'}
          </Button>
          <Button variant="outline" size="main" className="w-full" onClick={() => go({ kind: 'list' })}>
            Back
          </Button>
        </div>
      </Popup>
    )
  }

  return (
    <Popup onClose={onClose} labelledBy={titleId}>
      <PopupTitle id={titleId}>Completed</PopupTitle>
      {record.designations.length > 0 && (
        <p className="text-[17px]">You hold {record.designations.join(', ')}.</p>
      )}
      {items.length === 0 ? (
        <p className="text-[17px] leading-normal">
          Nothing is completed yet. Add the exams you've passed and the credits you hold, and they count as done on your route.
        </p>
      ) : (
        <ul className={cn(OUTLINE_TILE, 'flex flex-col divide-y divide-border px-4')} data-testid="completed-list">
          {items.map(item => (
            <li key={item.id}>
              <button
                type="button"
                className={ROW}
                aria-label={`${item.name}, ${item.how === 'credit' ? 'by credit' : 'passed'}`}
                onClick={() => go({ kind: 'item', id: item.id })}
              >
                <ExamLogo examKey={item.id} size="md" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[17px] font-medium">{item.name}</span>
                  {item.rule && <span className="block truncate text-[15px]">{item.rule}</span>}
                </span>
                <HowTag how={item.how} />
              </button>
            </li>
          ))}
        </ul>
      )}
      <Button variant="outline" size="main" className="w-full" onClick={() => go({ kind: 'pick' })} data-testid="completed-add">
        <Plus className="h-5 w-5" aria-hidden="true" />
        Add
      </Button>
    </Popup>
  )
}
