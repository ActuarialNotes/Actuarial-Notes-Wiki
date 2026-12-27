// The Assumptions Bank's sets → the figures the tools engine installs. One
// function for both places that install them: the app (`lib/toolBank.ts`) and
// the connector, through its export (`lib/knowledgeBase.ts`).
//
// Apart from `assumptionBank.ts` so the tools' chunk doesn't carry that
// module's YAML parser. Imports are types only, and relative: the vite config
// reaches this through `knowledgeBase.ts`.

import type { AssumptionSet } from './assumptionBank'
import type { BankFigure } from './tools/bank'

/**
 * Every figure of every set, as the engine takes it: a fact and a blank row
 * carry no number, so neither is a figure. The set's fact check rides with
 * each one; the engine leaves out a set with an open critical finding.
 */
export function toBankFigures(bank: readonly AssumptionSet[]): BankFigure[] {
  return bank.flatMap(set =>
    set.rows
      .filter(row => row.decimal != null)
      .map(row => ({
        id: row.id,
        label: row.label,
        kind: row.kind,
        unit: row.unit,
        value: row.decimal!,
        raw: row.raw,
        set: set.id,
        title: set.title,
        publisher: set.publisher,
        edition: set.edition,
        effective: set.effective,
        supersededBy: set.supersededBy,
        jurisdiction: set.jurisdiction,
        locator: row.locator,
        document: set.document,
        resource: set.source,
        verdict: set.verification?.status ?? 'unverified',
        openCritical: set.verification?.openCritical ?? 0,
        ...(set.shortName ? { shortName: set.shortName } : {}),
        ...(set.line ? { line: set.line } : {}),
        ...(row.basis ? { basis: row.basis } : {}),
        ...(row.meaning ? { meaning: row.meaning } : {}),
        ...(set.lead ? { lead: set.lead } : {}),
        ...(row.fits ? { fits: row.fits } : {}),
        ...(set.pageOffset ? { pageOffset: set.pageOffset } : {}),
      })),
  )
}
