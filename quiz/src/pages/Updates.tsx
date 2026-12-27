// Updates (docs/updates.md): `/updates`, the weekly posts newest first, and
// `/updates/<Monday>`, one of them. A post opens on the maintainer's
// introduction, then what changed in the app, then the study notes: the
// corrections with what the page said before and says now, what was added by
// exam, and how much was fact checked. The reader can narrow the notes to the
// exam in focus. The words and figures are the vault's `Updates/` folder, read
// at build time (`virtual:updates`, lib/updates.ts).

import { useMemo, type ReactNode } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom'
import posts from 'virtual:updates'
import { ExamLogo } from '@/components/ExamLogo'
import { MarkdownText } from '@/components/MarkdownText'
import { ProBadge } from '@/components/ProBadge'
import { ExamScopeSwitch } from '@/components/switcher/ExamScope'
import { ListPanel, ListRow } from '@/components/ui/ListPanel'
import { GROUND, OUTLINE_CARD } from '@/components/ui/OutlineCard'
import { useBack, usePageLabel } from '@/hooks/useBack'
import { openConceptOverlay } from '@/hooks/useConceptPopup'
import { useExamInFocus } from '@/hooks/useExamInFocus'
import { usePageHead } from '@/hooks/usePageHead'
import { aboutPath } from '@/lib/about'
import { examAccentStyle } from '@/lib/examColors'
import { examPageIdFromFile } from '@/lib/examMenu'
import { RESTORE_SCROLL } from '@/lib/routeScrollMemory'
import { UPDATES_HEAD, updateHead } from '@/lib/seoHead'
import {
  correctionWhere, tallyLine, tallyRows, tallyTotal, updateFigures, updateNotes, weekLabel,
  type UpdateCorrection, type UpdateItem, type UpdatePost, type UpdateTile,
} from '@/lib/updates'
import { UPDATES_PATH, updatePath } from '@/lib/updatesPath'
import { cn } from '@/lib/utils'
import { requirementDisplayName } from '@/lib/wikiRoutes'
import { wikiExamIdToProgressKey } from '@/lib/wikiParser'
import { YOU_PATH } from '@/lib/you'

const FOCUS = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'
/** Exams listed under Added before the rest are opened. */
const EXAMS_SHOWN = 4
const PROSE = 'text-[17px] leading-relaxed [&_p]:my-3 [&>:first-child]:mt-0 [&>:last-child]:mb-0 [&_a]:font-semibold [&_a]:underline [&_a]:underline-offset-2'

function Screen({ to, label, children, testId }: { to: string; label: string; children: ReactNode; testId: string }) {
  const back = useBack({ to, label })
  return (
    <div className={cn(GROUND, 'min-h-dvh')} data-testid={testId}>
      <div className="mx-auto flex w-full max-w-[720px] flex-col px-5 pb-16 pt-3 lg:pt-6">
        <Link
          to={back.to}
          state={RESTORE_SCROLL}
          onClick={back.onLinkClick}
          aria-label={`Back to ${back.label}`}
          className={cn('-ml-2 flex h-11 items-center gap-1 self-start rounded-full pr-3 text-[16px] font-semibold', FOCUS)}
        >
          <ChevronLeft className="h-[22px] w-[22px]" strokeWidth={2.5} aria-hidden="true" />
          {back.label}
        </Link>
        {children}
      </div>
    </div>
  )
}

/** The post's date, and a Draft mark outside production until the introduction is written. */
function Dateline({ post }: { post: UpdatePost }) {
  return (
    <span className="flex items-center gap-2 text-[15px]">
      <time dateTime={post.week}>{weekLabel(post.week)}</time>
      {post.draft && <span className="rounded-full border border-foreground px-2 text-[12px] font-bold leading-5" data-testid="update-draft">Draft</span>}
    </span>
  )
}

/** The exams a post is about, each in its own colour. */
function Tiles({ tiles, label }: { tiles: UpdateTile[]; label: string }) {
  return (
    <div role="img" aria-label={label} className="grid grid-cols-5 gap-1.5 sm:gap-2.5">
      {tiles.map(tile => (
        <span
          key={tile.examKey + tile.lines.join()}
          style={examAccentStyle(tile.examKey)}
          className="flex aspect-[1.5] flex-col items-center justify-center rounded-[12px] bg-[var(--exam-accent-vivid)] text-[13px] font-extrabold leading-tight text-white sm:text-[18px]"
        >
          {tile.lines.map(line => <span key={line}>{line}</span>)}
        </span>
      ))}
    </div>
  )
}

function Marks({ rows }: { rows: UpdateItem['marks'] }) {
  return (
    <div className={cn(OUTLINE_CARD, 'mt-1 flex flex-col gap-3 px-4 py-[18px]')}>
      {rows.map(row => (
        <div key={row.label} role="img" aria-label={`${row.got} marks out of ${row.of}: ${row.label}`} className="flex items-center gap-3">
          <span className="grid flex-1 gap-1" style={{ gridTemplateColumns: `repeat(${row.of}, minmax(0, 1fr))` }}>
            {Array.from({ length: row.of }, (_, i) => (
              <span key={i} className={cn('h-5 rounded-[5px] border', i < row.got ? 'border-answer-correct bg-answer-correct' : 'border-muted-foreground')} />
            ))}
          </span>
          <span className="w-[74px] text-right text-[16px] font-bold">{row.label}</span>
        </div>
      ))}
    </div>
  )
}

function AppItem({ item }: { item: UpdateItem }) {
  return (
    <section className="flex flex-col gap-2">
      <h3 className="flex items-center gap-2 text-[18px] font-bold leading-snug">{item.title}{item.pro && <ProBadge />}</h3>
      <MarkdownText className={PROSE}>{item.body}</MarkdownText>
      {item.marks.length > 0 && <Marks rows={item.marks} />}
    </section>
  )
}

function Group({ title, count, note, children }: { title: string; count: number; note?: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-2" data-testid={`update-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <h3 className="flex gap-2 px-1 text-[17px] font-bold">
        {title} <span className="font-normal tabular-nums">{count.toLocaleString('en-US')}</span>
      </h3>
      {children}
      {note && <p className="px-1 text-[15px]">{note}</p>}
    </section>
  )
}

const ROW = 'relative flex w-full items-start gap-3 py-3.5 pl-4 pr-3 text-left before:absolute before:left-4 before:right-0 before:top-0 before:h-px before:bg-border before:content-[\'\']'

function CorrectionRow({ item }: { item: UpdateCorrection }) {
  const body = (
    <>
      <span className="min-w-0 flex-1">
        <span className="block text-[17px] font-semibold leading-snug">{item.name}</span>
        <span className="block text-[15px] leading-snug">{correctionWhere(item)}</span>
        {item.before && item.now && (
          <span className="mt-2 grid grid-cols-[3.25rem_minmax(0,1fr)] gap-x-2 gap-y-1.5 text-[15px] leading-normal">
            <span>Before</span>
            <MarkdownText inline className="text-muted-foreground line-through">{item.before}</MarkdownText>
            <span className="font-bold">Now</span>
            <MarkdownText inline className="font-semibold">{item.now}</MarkdownText>
          </span>
        )}
      </span>
      {item.to && <ChevronRight className="mt-1 h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />}
    </>
  )
  if (!item.to) return <div className={ROW} data-testid="correction">{body}</div>
  return (
    <Link
      to={item.to}
      data-testid="correction"
      // A concept opens in the reader, over the post; its address stays the page's, for a new tab.
      onClick={e => {
        if (item.kind !== 'concepts' || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
        e.preventDefault()
        openConceptOverlay([item.name])
      }}
      className={cn(ROW, 'transition-colors hover:bg-foreground/5 active:bg-foreground/10 focus-visible:ring-inset', FOCUS)}
    >
      {body}
    </Link>
  )
}

function MoreRow({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className={cn(ROW, 'min-h-[56px] items-center text-[17px] font-semibold hover:bg-foreground/5 focus-visible:ring-inset', FOCUS)}>
      {label}
    </button>
  )
}

/** The study notes' half: corrected, added and fact checked, for one exam or all. */
function StudyNotes({ post }: { post: UpdatePost }) {
  const [params, setParams] = useSearchParams()
  const { active } = useExamInFocus()
  const page = active?.fileName?.replace(/\.md$/, '') ?? null
  const mine = !!page && params.get('exams') === 'yours'
  const notes = updateNotes(post, mine ? page : null)

  // The lists opened ride the address, so Back from a correction lands on them.
  const opened = new Set((params.get('open') ?? '').split(' ').filter(Boolean))
  const change = (edit: (next: URLSearchParams) => void) => setParams(prev => {
    const next = new URLSearchParams(prev)
    edit(next)
    return next
  }, { replace: true })
  const open = (list: string) => change(next => next.set('open', [...opened, list].join(' ')))

  const explained = notes.corrected.filter(c => c.before && c.now)
  const first = explained.length > 0 ? explained.slice(0, EXAMS_SHOWN) : notes.corrected.slice(0, EXAMS_SHOWN)
  const corrected = opened.has('corrected') ? notes.corrected : first
  const exams = opened.has('added') ? notes.exams : notes.exams.slice(0, EXAMS_SHOWN)
  const addedCount = tallyTotal(notes.added)
  const checkedCount = tallyTotal(notes.checked)
  const nothing = notes.corrected.length + addedCount + checkedCount === 0

  return (
    <>
      <h2 className="text-[22px] font-bold leading-tight">In the study notes</h2>
      {page && (
        <ExamScopeSwitch
          value={mine ? 'yours' : 'all'}
          yoursLabel={requirementDisplayName(page)}
          onChange={next => change(p => { p.delete('open'); if (next === 'yours') p.set('exams', 'yours'); else p.delete('exams') })}
        />
      )}
      {nothing && <p className={cn(OUTLINE_CARD, 'px-5 py-6 text-[17px]')}>Nothing changed on {requirementDisplayName(page ?? '')} this week.</p>}
      {notes.corrected.length > 0 && (
        <Group title="Corrected" count={notes.corrected.length}>
          <ListPanel>
            {corrected.map(item => <CorrectionRow key={item.path} item={item} />)}
            {corrected.length < notes.corrected.length && (
              <MoreRow label={`Show ${notes.corrected.length - corrected.length} more`} onClick={() => open('corrected')} />
            )}
          </ListPanel>
        </Group>
      )}
      {addedCount > 0 && (
        <Group title="Added" count={addedCount}>
          {exams.length > 0 && (
            <ListPanel>
              {exams.map(row => (
                <ListRow
                  key={row.page}
                  to={row.to}
                  leading={<ExamLogo examKey={wikiExamIdToProgressKey(examPageIdFromFile(row.page))} size="lg" />}
                  title={row.name}
                  subtitle={tallyLine(row.added)}
                  subtitleLines={2}
                />
              ))}
              {exams.length < notes.exams.length && (
                <MoreRow label={`Show ${notes.exams.length - exams.length} more exams`} onClick={() => open('added')} />
              )}
            </ListPanel>
          )}
        </Group>
      )}
      {checkedCount > 0 && (
        <Group
          title="Fact checked"
          count={checkedCount}
          note={notes.checkedNew > 0 ? `${notes.checkedNew.toLocaleString('en-US')} of these were added this week.` : undefined}
        >
          <ListPanel>
            {tallyRows(notes.checked).map(row => (
              <div key={row.label} className={cn(ROW, 'pr-4 text-[17px]')}>
                <span className="flex-1 font-semibold">{row.label}</span>
                <span className="tabular-nums">{row.count.toLocaleString('en-US')}</span>
              </div>
            ))}
            <ListRow to={aboutPath('how-its-checked')} title="How pages are checked" className="min-h-[56px]" />
          </ListPanel>
        </Group>
      )}
    </>
  )
}

function Post({ post }: { post: UpdatePost }) {
  usePageLabel(post.title)
  usePageHead(useMemo(() => updateHead(post), [post]))
  const before = posts[posts.indexOf(post) + 1]
  return (
    <Screen to={UPDATES_PATH} label="Updates" testId="update-post">
      <article className="mt-2 flex flex-col gap-7">
        <header className="flex flex-col gap-2.5">
          <Dateline post={post} />
          <h1 className="text-balance text-[30px] font-bold leading-[1.1] tracking-tight sm:text-[40px]">{post.title}</h1>
        </header>
        {post.introduction
          ? <div data-testid="update-introduction"><MarkdownText className={PROSE}>{post.introduction}</MarkdownText></div>
          : <p className="rounded-[22px] border border-dashed border-foreground px-5 py-6 text-[17px]" data-testid="update-introduction-missing">Your introduction goes here. This post isn’t public until it’s written.</p>}
        {post.tiles.length > 0 && <Tiles tiles={post.tiles} label={post.tilesLabel} />}
        {post.lead && <MarkdownText className={PROSE}>{post.lead}</MarkdownText>}
        {post.items.length > 0 && (
          <>
            <h2 className="text-[22px] font-bold leading-tight">In the app</h2>
            {post.items.map(item => <AppItem key={item.title} item={item} />)}
          </>
        )}
        <StudyNotes post={post} />
        <ListPanel>
          {before && <ListRow to={updatePath(before.week)} title={before.title} subtitle={weekLabel(before.week)} />}
          <ListRow to={UPDATES_PATH} title="All updates" className="min-h-[56px]" />
        </ListPanel>
      </article>
    </Screen>
  )
}

function UpdatesIndex() {
  usePageLabel('Updates')
  usePageHead(UPDATES_HEAD)
  return (
    <Screen to={YOU_PATH} label="You" testId="updates">
      <h1 className="mb-5 mt-2 text-[26px] font-bold leading-tight tracking-tight sm:text-[32px]">Updates</h1>
      <ol className="flex flex-col gap-6">
        {posts.map((post, i) => (
          <li key={post.week}>
            <Link
              to={updatePath(post.week)}
              className={cn(OUTLINE_CARD, 'flex flex-col gap-4 p-4 transition-colors hover:bg-foreground/5 sm:p-6', FOCUS)}
              data-testid="update-card"
            >
              {i === 0 && post.tiles.length > 0 && <Tiles tiles={post.tiles} label={post.tilesLabel} />}
              <span className="flex flex-col gap-1.5">
                <Dateline post={post} />
                <h2 className={cn('font-bold leading-tight', i === 0 ? 'text-[22px] sm:text-[28px]' : 'text-[20px]')}>{post.title}</h2>
                <span className="text-[16px] leading-normal">{post.summary}</span>
              </span>
              <span className="text-[15px] tabular-nums">{updateFigures(post)}</span>
            </Link>
          </li>
        ))}
      </ol>
      {posts.length === 0 && <p className="text-[17px]">Nothing yet.</p>}
    </Screen>
  )
}

export default function Updates() {
  const { week } = useParams()
  if (!week) return <UpdatesIndex />
  const post = posts.find(p => p.week === week)
  return post ? <Post key={post.week} post={post} /> : <Navigate to={UPDATES_PATH} replace />
}
