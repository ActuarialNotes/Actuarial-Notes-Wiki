---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:15fd4cf9a69e8c3e95c02849c9e0f986882b4d119f78b3b28d6d27dbb517f2a4
  sources:
    - "CIA, Standards of Practice, sections 1440, 1620, 1700 and 2600, sha256:cc9fedc79c4d758a081d75d157071edef0b26dbcdc7968fe12b7700179344a6c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=713004&fid=713005"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Standards of Practice.md
---
![[Media/Figures/Standards_of_Practice.svg|340]]

The **Standards of Practice** are the rules the [[Canadian Institute of Actuaries (CIA)]] sets for how actuarial work in Canada must be done. Compliance is mandatory for CIA members, and the [[Insurance Companies Act]]'s requirement to value liabilities in accordance with [[Accepted Actuarial Practice]] gives them legal force for federally regulated insurers.

They sit in a hierarchy of professional obligation:

1. The CIA's **Rules of Professional Conduct**: integrity, competence, disclosure of conflicts and cooperation with other actuaries.
2. The **Standards of Practice**:
   - the **General Standards**, which apply to all practice;
   - the **Practice-Specific Standards**, including those for insurance contract valuation.
3. **[[Educational Note|Educational notes]]**: non-binding guidance on how to comply.

The standards are principles-based. They tell the actuary what must be considered and disclosed, not which development factor to select, so the burden of judgement, and of documenting it, falls on the actuary.

## General Standards

The General Standards cover the work an actuary does in any practice area: the appropriateness of the work to its use, the sufficiency and reliability of the **data**, the **assumptions and methods** and the basis for selecting them, [[Materiality|materiality]], [[Subsequent Events|subsequent events]], approximations, **reliance on others**, and **communication**. A report must state its user, its purpose and its limitations.

> [!example]- Claim data for one line can't be reconciled to the general ledger, with a $\$4$ million unexplained difference on $\$300$ million of liabilities. What does the data standard require? {Example}
> - The standard requires the actuary to assess whether the data are sufficient and reliable for the purpose.
> - The difference is $4/300 = 1.3\%$ of the liabilities, which is likely immaterial.
> - The actuary must still investigate it, form a conclusion and disclose it.
> - Ignoring it because it is small is not the same as concluding it is immaterial, and only the second satisfies the standard.

> [!example]- A court decision after the valuation date, before the report is signed, widens a benefit definition. Is the liability adjusted or only disclosed? {Example}
> - This is a [[Subsequent Events|subsequent event]].
> - The decision provides evidence of conditions that existed at the valuation date, so the liability must be **adjusted**, not merely disclosed.
> - A subsequent event that creates a new condition after the valuation date would be disclosed instead.

Reliance on another actuary's work, such as a reserve estimate for a small subsidiary prepared by its own actuary, is permitted. The actuary must be satisfied the work is appropriate for the purpose and must disclose the reliance in the [[Appointed Actuary's Report]] and the opinion. The [[Appointed Actuary|appointed actuary]] remains responsible for the opinion given.

## Practice-Specific Standards for P&C insurance

The Practice-Specific Standards for P&C insurance address the valuation of [[Insurance Contract Liabilities|insurance contract liabilities]] under [[IFRS 17]]: the measurement of [[Fulfilment Cash Flows|fulfilment cash flows]], the [[Risk Adjustment for Non-Financial Risk|risk adjustment]], [[IFRS 17 Discount Rates|discount rates]], and the [[Appointed Actuary|appointed actuary]]'s reports and opinions.

## Group life and health pricing

The standards have no practice-specific section on setting rates for group life and health insurance. Section 2600, on ratemaking, covers property and casualty insurance. An actuary who prices a group plan therefore works under the General Standards in Part 1000. The parts that matter most are:

- **1440 Data.** Reach a conclusion on whether the claims data are sufficient and reliable.
- **1620 Assumptions.** Select a best estimate for each assumption, and take account of anti-selection.
- **1640 Comparison of current and prior assumptions.**
- **1700 Reporting.** Say who the work is for, its purpose, and its limits.

Part 2000 applies when the insurer values the liabilities of its group contracts, and Part 6000 when an actuary values an employer's promise of health or life benefits after retirement.

> [!example]- Does an actuary breach the standards by pricing a group below cost? {Example}
> - An insurer may choose to sell below cost, and the standards don't set prices.
> - The actuary's best estimate of claims still has to be unbiased. A lower trend must not be selected to reach the wanted price.
> - The report shows the best-estimate rate and the discount separately, so the decision and its cost are clear.

## Deviation and enforcement

An actuary may depart from the standards where circumstances justify it, provided the deviation and its reason are stated. Silent deviation is a discipline matter. Enforcement runs through the CIA's discipline process and, for an [[Appointed Actuary|appointed actuary]], through [[OSFI]], which can find the work inadequate and require it to be redone.

> [!trap] Changing an assumption without saying so
> A tail factor selected materially differently from last year's, with no explanation in the report, is a clear failure of the communication standard. A material assumption change must be identified, its effect on the liability quantified and the reason given, so the reader can separate the effect of experience from the effect of the actuary's own judgement.
