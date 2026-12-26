import { useMemo, useState, type ReactNode } from 'react'
import { ArrowLeft, ArrowRight, CornerDownLeft, ArrowRightToLine, Play, Undo2 } from 'lucide-react'
import { createPortal } from 'react-dom'
import { useProjectRuntime } from '@/hooks/useProjectRuntime'
import { usePcpaWorkspace } from '@/hooks/usePcpaWorkspace'
import { useKeyboardInset } from '@/hooks/useCoarsePointer'
import { PICK } from '@/components/ui/ink'
import {
  indentUnit,
  moveEdit,
  nameKeys,
  newlineEdit,
  phraseKeys,
  skipOutEdit,
  symbolKeys,
  templateEdit,
  type CodeKey,
  type Edit,
  type TextState,
} from '@/lib/project/codeKeys'
import type { RuntimeLanguage } from '@/lib/project/runtimeTypes'
import { cn } from '@/lib/utils'

/**
 * The code keyboard: two rows of keys above a phone's own keyboard while the
 * reader types R or Python in the workspace (lib/project/codeKeys.ts).
 *
 * - The first row is the moves a phone makes hard (left, right, **out of the
 *   brackets**), indent, the symbols code is made of, the most used first,
 *   and a new line (in the console, Return runs).
 * - The second row is **Phrases** (a job in words, typed as code with the
 *   parts to change selected) or **Names** (the session's variables and the
 *   project's columns and files, tapped rather than spelled), then Undo and
 *   Run.
 *
 * A key never takes the focus (its mousedown is cancelled), so the phone's
 * keyboard stays up between taps.
 */

/** What the keyboard types into: a textarea or a CodeMirror view. */
export interface CodeTarget {
  read(): TextState
  apply(edit: Edit): void
  undo?(): void
}

interface CodeKeyboardProps {
  language: RuntimeLanguage
  target: CodeTarget
  /** Inline sits in the page; float rides the top of the phone's keyboard. */
  placement: 'inline' | 'float'
  /** The editor's Run line, or the console's run. */
  onRun?: () => void
  runLabel?: string
}

type Row = 'phrases' | 'names'

const KEY = 'flex h-10 min-w-10 shrink-0 select-none items-center justify-center rounded-[10px] border border-border bg-ground px-2.5 font-mono text-[16px] leading-none active:bg-foreground/10'
const CHIP = 'flex h-10 shrink-0 select-none items-center rounded-full border border-border bg-ground px-3.5 text-[15px] font-medium active:bg-foreground/10'

/** A button that never takes the focus from the field being typed in. */
function Key({ className, label, pressed, onPress, children }: { className: string; label?: string; pressed?: boolean; onPress: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      tabIndex={-1}
      aria-label={label}
      aria-pressed={pressed}
      title={label}
      data-sound="none"
      onMouseDown={e => e.preventDefault()}
      onPointerDown={e => { if (e.pointerType === 'mouse') e.preventDefault() }}
      onClick={onPress}
      className={className}
    >
      {children}
    </button>
  )
}

export function CodeKeyboard({ language, target, placement, onRun, runLabel = 'Run' }: CodeKeyboardProps) {
  const [row, setRow] = useState<Row>('phrases')
  const variables = useProjectRuntime(s => s[language].variables)
  const files = usePcpaWorkspace(s => s.files)
  const inset = useKeyboardInset(placement === 'float')

  const symbols = symbolKeys(language)
  const phrases = phraseKeys(language)
  const names = useMemo(
    () => nameKeys(language, { variables: variables.map(v => v.name), files: Object.values(files) }),
    [language, variables, files],
  )

  const type = (template: string) => target.apply(templateEdit(target.read(), template))
  const edit = (make: (s: TextState) => Edit) => target.apply(make(target.read()))

  const bar = (
    <div
      role="toolbar"
      aria-label={`${language === 'r' ? 'R' : 'Python'} keys`}
      data-no-swipe=""
      data-press="none"
      data-testid="code-keyboard"
      className={cn(
        'border-t border-border bg-card',
        placement === 'float' && 'fixed inset-x-0 z-[60] pb-[env(safe-area-inset-bottom)] shadow-[0_-1px_0_hsl(var(--border))]',
      )}
      style={placement === 'float' ? { bottom: inset } : undefined}
    >
      <div className="flex items-center gap-1.5 px-2 pt-1.5">
        <Key className={KEY} label="Left" onPress={() => edit(s => moveEdit(s, -1))}><ArrowLeft className="h-4 w-4" /></Key>
        <Key className={KEY} label="Right" onPress={() => edit(s => moveEdit(s, 1))}><ArrowRight className="h-4 w-4" /></Key>
        <Key className={cn(KEY, 'font-sans text-[14px] font-semibold')} label="Out of the brackets" onPress={() => edit(skipOutEdit)}>Out</Key>
        <div className="flex min-w-0 flex-1 gap-1.5 overflow-x-auto overscroll-x-contain [scrollbar-width:none]">
          <Key className={KEY} label="Indent" onPress={() => type(indentUnit(language))}><ArrowRightToLine className="h-4 w-4" /></Key>
          {symbols.map(k => (
            <Key key={k.label} className={KEY} label={k.title ?? k.label} onPress={() => type(k.insert)}>{k.label}</Key>
          ))}
        </div>
        <Key className={KEY} label="New line" onPress={() => edit(s => newlineEdit(s, language))}><CornerDownLeft className="h-4 w-4" /></Key>
      </div>
      <div className="flex items-center gap-1.5 px-2 py-1.5">
        <div role="group" aria-label="Second row" className="flex shrink-0 rounded-full border border-border p-0.5 text-[13px]">
          {(['phrases', 'names'] as const).map(r => (
            <Key
              key={r}
              className={cn('h-9 rounded-full px-2.5 capitalize', row === r ? cn(PICK, 'font-semibold') : 'font-medium')}
              pressed={row === r}
              onPress={() => setRow(r)}
            >
              {r}
            </Key>
          ))}
        </div>
        <div className="flex min-w-0 flex-1 gap-1.5 overflow-x-auto overscroll-x-contain [scrollbar-width:none]">
          {row === 'phrases'
            ? phrases.map(p => (
              <Key key={p.label} className={CHIP} label={`${p.label}: ${p.insert.replace(/[«»‸]/g, '')}`} onPress={() => type(p.insert)}>{p.label}</Key>
            ))
            : names.length
              ? names.map((k: CodeKey) => (
                <Key key={k.insert} className={cn(CHIP, 'font-mono font-normal')} label={k.title} onPress={() => type(k.insert)}>{k.label}</Key>
              ))
              : <span className="flex h-10 items-center whitespace-nowrap px-1 text-[15px]">Run some code to see your variables here.</span>}
        </div>
        {target.undo && <Key className={KEY} label="Undo" onPress={() => target.undo?.()}><Undo2 className="h-4 w-4" /></Key>}
        {onRun && (
          <Key className={cn('flex h-10 shrink-0 select-none items-center gap-1 rounded-full px-3.5 text-[15px] font-semibold', PICK)} label={runLabel} onPress={onRun}>
            <Play className="h-4 w-4" aria-hidden /> {runLabel}
          </Key>
        )}
      </div>
    </div>
  )

  return placement === 'float' ? createPortal(bar, document.body) : bar
}
