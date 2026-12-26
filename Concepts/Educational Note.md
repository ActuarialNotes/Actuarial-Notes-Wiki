---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f1ret
  content_hash: sha256:f555a0756747c8168d64272ce5a2be6990d4d0fc5e81ac175bfede19ca764258
  sources:
    - "CIA, Educational Note, Setting the Accounting Discount Rate Assumption (December 2020), covering statement, that notes are not binding, sha256:12b0446427564068f323022ae99bf37f14c86b40e35b3826b13e68ece8577cca — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=35779&fid=15959"
    - "CIA, Rules of Professional Conduct (January 2024, document 223164), Rule 3 and the list of other guidance, sha256:dd0493d6eee5c5ffdd9300cced40dc61cab40dcd855d59ea9e69f393a36ee424 — https://www.cia-ica.ca/publications/223164e/"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Educational Note.md
---

![[Media/Figures/Educational_Note.svg|340]]

An **Educational Note** is guidance published by the [[Canadian Institute of Actuaries (CIA)]] describing how the [[Standards of Practice]] may be applied in a particular situation. It is not binding, so an actuary may depart from one, but must be prepared to explain why.

Educational notes sit third in the hierarchy of the CIA's guidance:

1. **Rules of Professional Conduct**, binding on conduct.
2. **Standards of Practice**, binding on practice.
3. **Educational notes**, non-binding guidance.
4. **Research and discussion papers**, informational only.

The standards prevail over any note. Confusing a note with a standard, in either direction, is a common error.

> [!example]- May the Appointed Actuary depart from this educational note? {Example}
> A CIA educational note on constructing the [[IFRS 17 Discount Rates|IFRS 17 discount curve]] describes a bottom-up approach with an illiquidity premium derived from a specified reference portfolio. An insurer's [[Appointed Actuary]] concludes that its liabilities are considerably less liquid than the reference portfolio assumes and uses a higher illiquidity premium. That raises the discount rate by $30$ basis points and reduces the [[Liability for Incurred Claims|LIC]] by $\$14$ million.
>
> > [!answer]-
> > - The note is not binding, so a departure is possible, and the burden of supporting it is on the actuary.
> > - [[IFRS 17]] requires the discount rate to reflect the liquidity characteristics of the insurance contracts, so if these liabilities really are less liquid, the standard, which outranks the note, requires a different premium.
> > - The claim needs evidence, such as the payout profile, the absence of surrender or acceleration options, and comparison with observable instruments of similar illiquidity.
> > - The [[Appointed Actuary's Report]] must state the departure, the reason and the $\$14$ million effect, and the financial statement [[Notes to Financial Statements|notes]] must disclose the methodology.
> > - The same reasoning must be applied every year, in both directions, or the selection is result-driven.
> > - The $\$14$ million is [[Materiality|material]] and moves the result in the insurer's favour, so the actuary should ask whether the reasoning would have been adopted had it moved the result the other way.
> > - The departure is acceptable only if it is supported, disclosed and applied consistently.

## Why educational notes matter

The standards are principles-based and deliberately do not prescribe methods. Educational notes fill that gap, on [[IFRS 17]] application, [[IFRS 17 Discount Rates|discount rate]] construction, the [[Risk Adjustment for Non-Financial Risk|risk adjustment]], the [[Premium Allocation Approach|PAA]], [[Reinsurance Accounting|reinsurance]] treatment, the [[FCT]], [[Runoff|run-off]] and wind-up valuations, [[Materiality|materiality]] and [[Subsequent Events|subsequent events]]. In a new area they are frequently the only detailed guidance available.

"Non-binding" describes their legal status, not the practical expectation. An actuary who ignores a directly applicable educational note without explanation will be challenged by the [[External Auditor|external auditor]], by [[OSFI]] and in any [[Peer Review|peer review]].

## Conflicting, outdated and draft notes

Notes issued at different times may not be fully consistent, and one written before a standard changed may be superseded in part. The actuary must work out which guidance is current.

Draft notes circulated for comment carry less weight than final ones. In a new area, as during the [[Transition to IFRS 17|transition to IFRS 17]], a draft note may be the best available statement of emerging practice, and using it with disclosure is defensible.

> [!trap] Treating "non-binding" as "optional"
> An educational note does not bind the actuary, but departing from a directly applicable one without a documented reason will not survive an auditor's or OSFI's review. Follow it, or explain and disclose the departure.
