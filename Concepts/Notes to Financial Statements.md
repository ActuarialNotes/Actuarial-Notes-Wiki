---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-6u-us
  content_hash: sha256:f393759f4cd1bc840c7e3546d47445c62a95994e062a5da0ed86aa53569dca96
  sources:
    - "Commission Regulation (EU) 2023/1803, IAS 1 paragraphs 112 to 125, IAS 19 paragraphs 135 to 147, IFRS 17 paragraphs 117 to 120 and 130, sha256:277e50295f33dee5ca91bf71bb735764145f3d8c613f270ad02ac80d4c10d57c — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32023R1803"
    - "Odomirok et al., Financial Reporting Through the Lens of a Property/Casualty Actuary, Chapter 10, PDF pages 61 to 68, sha256:eee4cf26c25cc24d4802029ecc44bbc9b419f2bfa9d1859e6e808884a0ec04e6 — https://www.casact.org/sites/default/files/database/studynotes_odomirok-etal_financial-reportingv4.pdf"
    - "Commission Regulation (EU) 2023/1803, IFRS 17 paragraphs 97 to 101, 105A, 109, 114 to 132; IFRS 7 paragraphs 31 to 42; IAS 1 paragraphs 7, 30A and 31, sha256:277e50295f33dee5ca91bf71bb735764145f3d8c613f270ad02ac80d4c10d57c — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32023R1803"
    - "Insurance Companies Act (Canada), Department of Justice XML, s. 365(1), sha256:cbada01408adbdfa3a30b676e395f64f87ac7d5c9bd68ab7209b1eded9e077f1 — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-11.8.xml"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Notes to Financial Statements.md
---

![[Media/Figures/Notes_to_Financial_Statements.svg|340]]

The **Notes to Financial Statements** are the narrative and tabular disclosures accompanying an insurer's primary statements. Under [[IFRS 17]], whose measurement is judgement-intensive and entity-specific, the notes are where a reader learns what the numbers mean and whether two insurers' figures are comparable.

The main disclosures in [IFRS 17](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32023R1803), paragraphs 97 to 130, are:

1. Reconciliations from opening to closing balance of the [[Liability for Remaining Coverage|liability for remaining coverage]], the [[Loss Component|loss component]] and the [[Liability for Incurred Claims|liability for incurred claims]], and of the [[Contractual Service Margin|contractual service margin]] for contracts outside the [[Premium Allocation Approach|premium allocation approach]].
2. The [[Risk Adjustment for Non-Financial Risk|risk adjustment]]'s confidence level, and the approach used to determine it, which may say where diversification is recognised.
3. The approach used to determine [[IFRS 17 Discount Rates|discount rates]], such as bottom-up or top-down, and the yield curves used.
4. When the remaining contractual service margin is expected to reach profit or loss, in time bands. Under the premium allocation approach, the method chosen for [[Insurance Acquisition Cash Flows|acquisition cash flows]].
5. Claims development, comparing actual claims with earlier estimates. It need not go back more than 10 years.
6. How contracts were measured at [[Transition to IFRS 17|transition]], with the contractual service margin and insurance revenue shown separately for each transition approach.

Paragraphs 121 to 132 add the risks from insurance contracts: concentrations of risk, sensitivity to insurance and market risk, the credit quality of reinsurance assets, and a maturity analysis for liquidity risk. IFRS 7 asks for similar disclosures about financial instruments.

> [!idea] The idea
> The risk adjustment and the discount rates depend on the insurer's own judgments, which change its reported profit and equity. The notes say how each was determined.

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
> > - IFRS 17 requires each insurer to disclose the confidence level and the yield curves. It doesn't specifically require the level at which diversification is recognised, so another insurer's note may leave it out.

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

IFRS requires a disclosure only if the information is [[Materiality|material]], meaning that leaving it out, misstating it or obscuring it could reasonably be expected to influence the decisions of the statements' main users. Vague wording can obscure a material item, and so can surrounding it with immaterial detail. These rules are in [IAS 1](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32023R1803), paragraphs 7, 30A and 31.

## The appointed actuary and the notes

In Canada, the [[Appointed Actuary|appointed actuary]] of a federal insurer must value its actuarial and other policy liabilities at each year end ([Insurance Companies Act](https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-11.8.xml), section 365). Several notes explain figures from that valuation, including the reconciliations of the liabilities, the risk adjustment's confidence level and the claims development.
