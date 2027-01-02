// The ways to get credit for one requirement (roadmap L36): a VEE's routes, or
// the CIA pathways that credit an ACIA module. Every sentence is the
// publisher's own (`data/examCredits.ts`), drawn with its source and the day it
// was read. Shown at the foot of a requirement's page and in the credit checker.

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { OUTLINE_TILE } from '@/components/ui/OutlineCard'
import { cn } from '@/lib/utils'
import { PATHWAY_RULES, veeRoutes, type CreditRoute, type CreditSource, type VeeId } from '@/data/examCredits'
import { ACIA_TRACKED, VEE_IDS, pathwaysFor } from '@/lib/examCreditClaims'
import { routeHeading } from '@/lib/creditGuide'
import { Fold } from '@/components/ui/Fold'


const readOn = (iso: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })

export function SourceLine({ source }: { source: CreditSource }) {
  return (
    <p className="mt-2 text-sm">
      <a href={source.url} target="_blank" rel="noreferrer" className="font-medium underline underline-offset-2">
        {source.label}
      </a>
      <span className="text-muted-foreground">, read {readOn(source.checked)}</span>
    </p>
  )
}

function RouteCard({ route }: { route: CreditRoute }) {
  const [open, setOpen] = useState(false)
  const conditions = route.conditions ?? []
  return (
    <li className="border-t border-border first:border-t-0" data-testid="credit-route">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(o => !o)}
        className="flex min-h-12 w-full items-center gap-2 py-2 text-left text-[15px] font-semibold"
      >
        <span className="flex-1">{routeHeading(route)}</span>
        <ChevronDown className={cn('h-4 w-4 shrink-0 transition-transform', open && 'rotate-180')} aria-hidden="true" />
      </button>
      <Fold open={open}>
        <div className="pb-3">
          <p className="text-[15px] leading-snug">{route.words}</p>
          {conditions.length > 0 && (
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-snug">
              {conditions.map(c => <li key={c}>{c}</li>)}
            </ul>
          )}
          <SourceLine source={route.source} />
        </div>
      </Fold>
    </li>
  )
}

/** A VEE's routes, by the body that grants them. */
export function VeeRouteList({ requirement }: { requirement: VeeId }) {
  const routes = veeRoutes(requirement)
  return (
    <ul className={cn(OUTLINE_TILE, 'flex flex-col px-4')}>
      {routes.map(route => <RouteCard key={route.id} route={route} />)}
    </ul>
  )
}

/** The ACIA rules that credit a module, and those that still ask for it. */
function PathwayList({ id }: { id: string }) {
  const { credits, requires } = pathwaysFor(id)
  const rules = (ids: string[]) => PATHWAY_RULES.filter(r => ids.includes(r.id))
  return (
    <div className="flex flex-col gap-4">
      {credits.length > 0 && (
        <section>
          <h3 className="mb-2 text-[15px] font-bold">Not required on</h3>
          <ul className="flex flex-col gap-2.5">
            {rules(credits).map(rule => (
              <li key={rule.id} className={cn(OUTLINE_TILE, 'px-4 py-3')} data-testid="credit-pathway">
                <p className="text-[15px] font-bold">CIA Pathway {rule.pathway}</p>
                <p className="mt-1 text-[15px] leading-snug">{rule.eligible}</p>
                <SourceLine source={rule.source} />
              </li>
            ))}
          </ul>
        </section>
      )}
      {requires.length > 0 && (
        <section>
          <h3 className="mb-2 text-[15px] font-bold">Required on</h3>
          <p className="text-[15px]">{rules(requires).map(r => `Pathway ${r.pathway}`).filter((v, i, a) => a.indexOf(v) === i).join(', ')}</p>
        </section>
      )}
    </div>
  )
}

/** Ways to get credit for one requirement, by its tracks id. */
export default function CreditWays({ id }: { id: string }) {
  if (VEE_IDS.includes(id)) return <VeeRouteList requirement={id as VeeId} />
  if (ACIA_TRACKED.includes(id)) return <PathwayList id={id} />
  return null
}
