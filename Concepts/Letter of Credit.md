---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f1ret
  content_hash: sha256:c996fea9e6f93cc33c7af1b3b9bd32cab535cf73ee100a5f494612dc4f43ab5a
  sources:
    - "Ontario, Pension Benefits Act, R.S.O. 1990, c. P.8, s. 55.2, sha256:3b3548ced9b61ec75d64cc5ceb06fb549189c36bcc3e4725152ca19b43ca8939 — https://www.ontario.ca/laws/statute/90p08"
    - "Ontario, R.R.O. 1990, Regulation 909, ss. 5.2 to 5.5, sha256:823c0c4c44d8b10b45c193e924bfad19417c12554c05c37dc77fd3b280c84391 — https://www.ontario.ca/laws/docs/900909_e.doc"
    - "Pension Benefits Standards Regulations, 1985 (Canada), ss. 9 and 9.1, sha256:8870c0b56d35d163a83c6a0257e15c477d5c5d17a1e0aa4928e17254730f73fb — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/SOR-87-19.xml"
    - "Québec, Supplemental Pension Plans Act, CQLR c. R-15.1, s. 42.1, sha256:becaf910a592d051b922edbcdd2c9936a1f28142ce587df7793c3397b98df92e — https://www.legisquebec.gouv.qc.ca/en/document/cs/R-15.1"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Letter of Credit.md
---

A **Letter of Credit** is a bank's promise to pay a stated sum on demand if a named event happens. In pension funding, an employer gives one to the plan's trustee in place of cash for a [[Solvency Valuation|solvency]] deficiency. The employer keeps its money and pays the bank a fee, while the plan can call on the bank if the employer fails.

An employer may prefer it to cash because solvency deficiencies can disappear when interest rates rise. Cash paid in is hard to get back, and becomes part of a [[Surplus Ownership|surplus]] that may belong to the members. A letter of credit can be reduced or left to expire.

> [!example]- What does the letter cost this employer, compared with paying cash? {Example}
> An employer owes $\$4$ million of solvency payments for the year. The bank charges 1.2% a year for a letter of credit. The employer can borrow at 6%, and the plan's assets are expected to earn 4%.
>
> > [!answer]-
> > - The letter costs $0.012 \times 4{,}000{,}000 = \$48{,}000$ a year, and no cash goes into the plan.
> > - Borrowing to pay cash costs $\$240{,}000$ a year in interest, but the plan earns $\$160{,}000$ on the money. The net cost is $\$80{,}000$.
> > - The letter is cheaper this year by $\$32{,}000$, and the employer isn't left with money it can't recover.
> > - The deficiency is still there. It must be secured again next year, unless better conditions remove it.

## Limits in pension law

Federal and Ontario law allow letters of credit under similar conditions. Ontario's are in section 55.2 of the *Pension Benefits Act* and Schedule 4 of Regulation 909. The federal ones are in section 9.1 of the *Pension Benefits Standards Regulations, 1985*.

- **What it can replace.** It can stand in for solvency special payments only. Normal cost and [[Going-Concern Valuation|going-concern]] payments are made in cash.
- **How much.** All letters together can't exceed 15% of the plan's solvency liabilities.
- **What it must say.** It is irrevocable and unconditional, and payable on demand even if the employer is insolvent.
- **Who issues it.** The federal rules want a financial institution that isn't affiliated with the employer, with a high credit rating.
- **Who holds it.** The trustee holds it, and it is not paid for from the pension fund.

Québec also has a 15% limit, measured on its funding basis (*Supplemental Pension Plans Act*, section 42.1). In Ontario a [[Jointly Sponsored Pension Plan|jointly sponsored]] or [[Multi-Employer Plan|multi-employer plan]] can't use one.

> [!example]- How large a letter can this employer use? {Example}
> A federally regulated plan has solvency liabilities of $\$180$ million. Its employer already has letters of credit for $\$21$ million, and owes $\$8$ million of solvency payments this year.
>
> > [!answer]-
> > - The limit is $0.15 \times 180 = \$27$ million.
> > - Another $27 - 21 = \$6$ million can be covered by a letter.
> > - The other $\$2$ million must be paid in cash.

## When the trustee calls it

The trustee must demand payment when the plan would otherwise lose its protection. Events in the Ontario regulation include the plan's [[Plan Termination|wind-up]] and the employer's bankruptcy (section 5.5). Under the federal rules, a letter that isn't renewed or replaced in time is also called.

## In the valuation

A letter of credit isn't an asset of the fund. Ontario's definitions leave it out of both going-concern and solvency assets. It is counted separately when the solvency deficiency is worked out, so the employer isn't asked to fund the same amount twice.

> [!trap] Counting a letter of credit in the transfer ratio
> A letter earns no return and pays no benefits until it is called. Adding it to the fund's assets overstates how well the plan is funded today.
