---
verification:
  status: stale
  confidence: null
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk3
  content_hash: sha256:04e4360a6efde6d7c7891be6b8bf0c0354bf53c26295622a895bc229fbe16eba
  sources:
    - "IAS 1, paragraphs 112 to 125, and IAS 19, paragraphs 135 to 147, as adopted in Commission Regulation (EU) 2023/1803, sha256:006897affd8f6f6892c479e57cd1185433b7619484514e2e7223ea4c77bd445c — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32023R1803"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Notes to Financial Statements.md
---

![[Media/Figures/Notes_to_Financial_Statements.svg|340]]

The **Notes to Financial Statements** are the narrative and tabular disclosures accompanying an insurer's primary statements. Under [[IFRS 17]], whose measurement is judgement-intensive and entity-specific, the notes are where a reader learns what the numbers mean and whether two insurers' figures are comparable.

The IFRS 17 disclosures that matter most are:

1. Reconciliations from opening to closing balance of the [[Liability for Remaining Coverage|liability for remaining coverage]], the [[Loss Component|loss component]] and the [[Liability for Incurred Claims|liability for incurred claims]], and of the [[Contractual Service Margin|contractual service margin]] where one exists.
2. The [[Risk Adjustment for Non-Financial Risk|risk adjustment]]'s confidence level, and the level at which diversification is recognised.
3. The [[IFRS 17 Discount Rates|discount rate]] methodology (bottom-up or top-down) and the yield curves used.
4. The [[Coverage Units|coverage units]] driver and the [[Insurance Acquisition Cash Flows|acquisition cash flow]] policy election.
5. Claims development tables, showing how each accident year's estimate has moved.
6. The [[Transition to IFRS 17|transition]] approach, and a reconciliation of the contractual service margin by approach.

The risk disclosures under IFRS 7 and IFRS 17 add insurance risk concentration, sensitivity analyses to key assumptions, credit exposure by reinsurer rating, liquidity maturity profiles and market risk sensitivities.

> [!idea] The idea
> The risk adjustment, discount rate and coverage-unit choices are all levers on reported profit and equity, and only the notes reveal which choices were made.

Two insurers with identical portfolios can therefore report materially different results.

> [!example]- Are these two insurers' reported figures comparable? {Example}
> Two P&C insurers report similar books and similar equity. Their notes disclose:
>
> | | Insurer A | Insurer B |
> | :--- | :--- | :--- |
> | Risk adjustment confidence level | $85\text{th}$ percentile | $65\text{th}$ percentile |
> | Diversification recognised at | Entity level | Group level |
> | Discount rate | Bottom-up, with a $70$ basis point illiquidity premium | Top-down |
>
> > [!answer]-
> > - An $85\text{th}$ percentile carries a materially larger margin than a $65\text{th}$, so Insurer A holds a bigger liability and reports lower equity.
> > - A is not less profitable. It is more prudently stated, and it will release more into future profit as risk expires.
> > - B recognises diversification at group level, which produces a smaller risk adjustment than entity-level recognition for the same portfolio. B's margin is lower for two reasons.
> > - A's $70$ basis point illiquidity premium is disclosed and can be judged. B's top-down rate depends on its asset portfolio's yield less credit adjustments, so the analyst should look for the resulting rate itself in the note.
> > - The reported figures are not comparable as they stand. An analyst would restate B's risk adjustment to an $85\text{th}$-percentile equivalent before comparing equity, and compare the two discount curves at similar durations.
> > - Both restatements are possible only because the confidence level and the method are required disclosures.

## An ordinary company's notes

Under IFRS any company's notes, such as those of a pension [[Plan Sponsor|plan sponsor]], do four things:

1. **Say how the statements were prepared.** They name the accounting framework and describe the accounting policies that matter to a reader.
2. **Explain the lines.** Each line on the [[Balance Sheet#An ordinary company's balance sheet|balance sheet]] and the income statement refers to the note that breaks it down.
3. **Disclose the main judgments and estimates.** These include assumptions with a significant risk of a material change in the next year, such as the discount rate for pensions.
4. **Report what the statements leave out**, such as commitments and contingent liabilities.

The pension note is often one of the longest. It reconciles the obligation and the plan's assets from the start of the year to the end, and gives the assumptions and how sensitive the obligation is to them. The page on [[IAS 19#Disclosures|IAS 19]] lists its contents.

> [!example]- What does the pension note tell a lender that the balance sheet doesn't? {Example}
> Two companies each show a net pension liability of $\$20$ million. The notes show an obligation of $\$50$ million at the first company and $\$900$ million at the second. Each note says that the obligation rises by 14% if the discount rate falls by 1%.
>
> > [!answer]-
> > - The first obligation would rise by $0.14 \times 50 = \$7$ million, and the second by $0.14 \times 900 = \$126$ million.
> > - The second company carries far more risk for the same line on the balance sheet, unless its plan's assets would rise as well.
> > - The lender should look in the note for the plan's assets by class and any strategy that matches them to the obligation.

These rules are in [IAS 1](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32023R1803), paragraphs 112 to 125, and IAS 19 in the same regulation, paragraphs 135 to 147.

## Statutory notes in the United States

[[Statutory Accounting Principles]] require notes with each insurance company's [[NAIC Annual Statement|Annual Statement]]. Five of them often need an actuary's direct input:

1. **Reinsurance.** Discloses credit risk, such as unsecured recoverables from any one reinsurer above 3% of the insurer's policyholder surplus, recoverables in dispute and amounts written off as uncollectible. It also covers [[Commutations#Commutations in the United States|commutations]], retroactive reinsurance and contracts accounted for as deposits.
2. **Change in incurred losses and loss adjustment expenses.** Gives the amount of the change in the estimates for prior accident years, the lines of business behind it and the reason.
3. **[[Premium Deficiency|Premium deficiency reserves]].** Gives the reserve and whether investment income was considered. When the reserve is recorded within the unearned premium reserve, only this note shows that it exists.
4. **Discounting of unpaid losses.** Says whether reserves carry a tabular or non-tabular discount, and on what basis.
5. **[[Asbestos]] and environmental reserves.** Describes the exposure and the reserving method, with five years of reserves, incurred losses and payments.

> [!example]- What does the prior-year note add to this insurer's result? {Example}
> An insurer reports net income of $\$3$ million. Its notes say that loss and loss adjustment expense reserves for prior accident years developed favorably by $\$5$ million during the year.
>
> > [!answer]-
> > - Lower estimates for prior accident years reduce this year's incurred losses, so the $\$5$ million raised pre-tax income.
> > - Without the change, pre-tax income would have been $\$5$ million lower.
> > - The current business may be less profitable than the net income suggests.
> > - The reader should check earlier years. Favorable development every year may mean the insurer sets its reserves conservatively.

The notes are described in Chapter 10 of [[CAS Financial Reporting]].

## Materiality

Disclosure is required where it is [[Materiality|material]] to a user's understanding. An insurer cannot bury a significant judgement in boilerplate, and the [[External Auditor|external auditor]] and the regulator both test this.

## The appointed actuary and the notes

The [[Appointed Actuary|appointed actuary]]'s work underlies several notes directly: the liability reconciliations, the risk adjustment confidence level, the development tables and the sensitivity analyses. The actuary is therefore responsible for far more of the notes than of the primary statements.
