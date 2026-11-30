// **Workflows, In Development** (`/workflows` for a reader who can't use it
// yet; roadmap A15, docs/cowork.md "Who sees what"). What a workflow will be,
// one template drawn as its list of steps (read-only), and the sign-up for
// updates (`hooks/useWorkflowUpdates.ts`). An approved account gets the
// working Preview at the same address instead (`WorkflowRoute` in App.tsx).
//
// A `?leave=<token>` link (every update email carries one) takes that address
// off the list as the page opens.

import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { DevelopmentTag } from '@/components/ExamRow'
import { GROUND, OUTLINE_CARD } from '@/components/ui/OutlineCard'
import { backLabel, useBack } from '@/hooks/useBack'
import { useAuth } from '@/hooks/useAuth'
import { useWorkflowUpdates } from '@/hooks/useWorkflowUpdates'
import { trackWorkflowsPageOpened } from '@/lib/analytics'
import { RESTORE_SCROLL } from '@/lib/routeScrollMemory'
import { TEMPLATES, templatePreview } from '@/lib/workflow'
import { isEmailLike, leaveToken } from '@/lib/workflowUpdates'
import { cn } from '@/lib/utils'

const EXAMPLE = TEMPLATES[0]!
const EXAMPLE_STEPS = templatePreview(EXAMPLE)

export default function WorkflowsSoon() {
  const back = useBack({ to: '/apply', label: 'Apply' })
  const opened = useRef(false)
  useEffect(() => {
    if (opened.current) return
    opened.current = true
    trackWorkflowsPageOpened()
  }, [])

  return (
    <div className={cn(GROUND, 'min-h-dvh')}>
      <div className="mx-auto flex max-w-xl flex-col gap-6 px-5 pb-24 pt-4 sm:px-6 lg:pt-10">
        <header className="-ml-3 flex items-center gap-1">
          <Link
            to={back.to}
            state={RESTORE_SCROLL}
            onClick={back.onLinkClick}
            aria-label={backLabel(back)}
            title={backLabel(back)}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            data-testid="workflows-soon-back"
          >
            <ChevronLeft className="h-[22px] w-[22px]" strokeWidth={2.5} aria-hidden />
          </Link>
          <h1 className="text-[22px] font-bold">Workflows</h1>
          <span className="ml-2"><DevelopmentTag /></span>
        </header>

        <p className="text-base leading-relaxed" data-testid="workflows-soon-lead">
          A workflow is a piece of actuarial work laid out as steps: the data it starts from, the
          tools that calculate from it and the concepts behind them. Each step’s results feed the
          next, and Claude or ChatGPT can run it through the Actuarial Notes connector.
        </p>

        <Example />
        <Signup />
      </div>
    </div>
  )
}

/** One template, drawn as the numbered list of steps a workflow will be. Nothing on it is pressable. */
function Example() {
  return (
    <section className={cn(OUTLINE_CARD, 'p-5')} aria-labelledby="workflow-example" data-testid="workflows-soon-example">
      <p className="text-[13px] font-bold uppercase tracking-wide">For example</p>
      <h2 id="workflow-example" className="pt-1 text-[20px] font-bold">{EXAMPLE.title}</h2>
      <p className="pt-1 text-[15px] leading-snug">{EXAMPLE.goal}</p>
      <ol className="mt-4 flex flex-col">
        {EXAMPLE_STEPS.map((step, i) => (
          <li key={step.name} className="flex gap-3.5 border-t border-border py-3" data-testid="workflows-soon-step">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-[1.5px] border-foreground text-sm font-bold tabular-nums" aria-hidden>
              {i + 1}
            </span>
            <span className="flex min-w-0 flex-col">
              <span className="text-base font-semibold">{step.name}</span>
              <span className="text-sm">
                {step.kind}
                {step.uses.length > 0 && ` · Uses ${step.uses.join(' and ')}`}
              </span>
            </span>
          </li>
        ))}
      </ol>
    </section>
  )
}

function Signup() {
  const { user } = useAuth()
  const updates = useWorkflowUpdates()
  const { state, busy, failed, join, leave, leaveWithToken } = updates
  const [params, setParams] = useSearchParams()
  const [typed, setTyped] = useState('')
  const [invalid, setInvalid] = useState(false)
  const [left, setLeft] = useState<'yes' | 'gone' | null>(null)

  // A `?leave=` link from an email: take that address off, once, then drop the token from the address.
  const token = leaveToken(params.get('leave'))
  const handled = useRef<string | null>(null)
  useEffect(() => {
    if (!token || handled.current === token) return
    handled.current = token
    void leaveWithToken(token).then(removed => setLeft(removed ? 'yes' : 'gone'))
    const next = new URLSearchParams(params)
    next.delete('leave')
    setParams(next, { replace: true })
  }, [token, params, setParams, leaveWithToken])

  const submit = (e: FormEvent) => {
    e.preventDefault()
    setLeft(null)
    if (!user && !isEmailLike(typed)) {
      setInvalid(true)
      return
    }
    setInvalid(false)
    void join(typed)
  }

  return (
    <section className="flex flex-col gap-3" aria-label="Updates" data-testid="workflows-soon-signup">
      {left && state.kind !== 'in' && (
        <p className="text-base font-semibold" role="status" data-testid="workflows-soon-left">
          {left === 'yes' ? 'Your address is off the list.' : 'That address is already off the list.'}
        </p>
      )}

      {state.kind === 'in' ? (
        <>
          <p className="text-base font-semibold" role="status" data-testid="workflows-soon-joined">
            We’ll email you at {state.email} when Workflows is ready.
          </p>
          {state.canLeave && (
            <button
              type="button"
              onClick={() => { setLeft(null); void leave().then(() => setLeft('yes')) }}
              disabled={busy}
              className="self-start text-[15px] font-semibold underline underline-offset-4 disabled:opacity-50"
              data-testid="workflows-soon-leave"
            >
              Take me off the list
            </button>
          )}
        </>
      ) : (
        <form onSubmit={submit} noValidate className="flex flex-col gap-3">
          {!user && (
            <label className="flex flex-col gap-1.5">
              <span className="text-[15px] font-semibold">Email address</span>
              <input
                type="email"
                inputMode="email"
                autoComplete="email"
                value={typed}
                onChange={e => { setTyped(e.target.value); setInvalid(false) }}
                aria-invalid={invalid || undefined}
                aria-describedby={invalid ? 'workflow-email-error' : undefined}
                className="h-12 rounded-xl border-[1.5px] border-foreground bg-ground px-4 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                data-testid="workflows-soon-email"
              />
              {invalid && (
                <span id="workflow-email-error" className="text-sm font-semibold text-destructive">
                  Enter an email address, like name@example.com.
                </span>
              )}
            </label>
          )}
          <Button type="submit" size="main" disabled={busy || state.kind === 'loading'} data-testid="workflows-soon-join">
            Tell me when it’s ready
          </Button>
          {user?.email && <p className="text-[15px]">We’ll use {user.email}.</p>}
        </form>
      )}

      {failed && (
        <p className="text-[15px] font-semibold text-destructive" role="alert" data-testid="workflows-soon-failed">
          That didn’t go through. Try again in a minute.
        </p>
      )}
      <p className="text-[15px]">Nothing is sent before there is news about Workflows, and every email has a link to take you off the list.</p>
    </section>
  )
}
