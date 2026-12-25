---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:713e1b63e502da8513fd6fa92fb33d8270715dc7160e249a0b6975c523429002
  sources:
    - "IAS 1, paragraphs 27 and 28, and IAS 19, paragraphs 57 to 63, as adopted in Commission Regulation (EU) 2023/1803, sha256:277e50295f33dee5ca91bf71bb735764145f3d8c613f270ad02ac80d4c10d57c — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32023R1803"
    - "Ontario Regulation 909 under the Pension Benefits Act, section 76, sha256:823c0c4c44d8b10b45c193e924bfad19417c12554c05c37dc77fd3b280c84391 — https://www.ontario.ca/laws/regulation/900909"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Accrual Accounting.md
---

**Accrual Accounting** is the method that records income when it is earned and costs when they are incurred, whenever the cash moves. **Cash accounting** records them when the cash is received or paid. IFRS requires the accrual basis for every financial statement except the cash flow statement. For a pension fund the two are linked by

> $$A^{\text{accrual}} = A^{\text{cash}} + R - P$$

- $A^{\text{cash}}$ is the value of the investments and cash the fund holds.
- $R$ is what the fund is owed: contributions due, interest and dividends earned but not received, and proceeds of sales not yet settled.
- $P$ is what the fund owes: benefits due but not paid, fees, and purchases not yet settled.

> [!example]- What are this pension fund's assets on each basis? {Example}
> At December 31 a pension fund holds investments and cash of $\$48.0$ million. The employer's December contribution of $\$0.5$ million arrives in January. Bond interest of $\$0.3$ million has been earned but not received. Lump sums of $\$0.6$ million for members who left in December, and fees of $\$0.1$ million, have not been paid.
>
> > [!answer]-
> > - On the cash basis the assets are $\$48.0$ million.
> > - On the accrual basis they are $48.0 + (0.5 + 0.3) - (0.6 + 0.1) = \$48.1$ million.
> > - If the lump sums had been missed, the assets would be $\$48.7$ million. The members have left, so the liabilities would no longer include them, and the plan would look better funded than it is.

## Why it matters for a pension plan

- **The assets must match the liabilities.** A valuation compares assets and obligations on one date. If a member's lump sum is left out of the liability, it has to come off the assets.
- **Contributions belong to a year.** A contribution for this year received next year is this year's asset. The member data for the same year already include the service it pays for.
- **The law may require it.** Ontario's Regulation 909 requires a pension plan's financial statements to use the accrual basis. The statement of net assets shows income not yet received and amounts payable.

The report from the fund's custodian or trustee may be on a cash basis. The actuary then adds the receivables and takes off the payables before using it.

## The employer's accounts

The employer's pension expense is accrued as employees work. It isn't the cash contributed. Under [[IAS 19]] the difference changes the net liability on the balance sheet:

> $$NL_1 = NL_0 + \text{Expense} + \text{Loss in OCI} - \text{Contribution}$$

- $NL_0$ and $NL_1$ are the net liability at the start and the end of the year.
- $\text{Loss in OCI}$ is the year's remeasurement loss in other comprehensive income, negative for a gain.

> [!example]- What is the effect on this employer if it stops contributing for a year? {Example}
> An employer has a net pension liability of $\$20$ million. Its pension expense for the year is $\$6$ million, and there are no remeasurements. It usually contributes $\$6$ million. This year the law lets it contribute nothing.
>
> > [!answer]-
> > - Profit is still charged $\$6$ million. The [[Contribution Holiday|contribution holiday]] doesn't reduce the expense.
> > - The net liability rises to $20 + 6 = \$26$ million.
> > - Cash is $\$6$ million higher than usual, which is the other side of the larger liability.

> [!trap] Counting a benefit twice or not at all
> A lump sum approved before year-end and paid after it must be in the liability or in the payables, and never in both.
