---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:f3b03d8a59ca8de5ff9d3d5eaf924bc13aa54226594f1809b937c1cded60cbfc
  sources:
    - "CIA, educational note 226088, Valuation of Group Life and Health Policy Liabilities, sections 4, 7.5.2.7, 8.5 to 8.7 and glossary, sha256:5fc19535ac3d2a9a1c870886388c66b9cd3139dc5e435c13f7eff91f95467725 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=837429&fid=837430"
    - "OSFI, LICAT 2025, chapter 6, sections 6.8.2 to 6.8.5, sha256:d12215b76b1ee74c4a891d3dece306e02555b81686509020e787c523c88c6680 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-6-insurance-risk"
    - "Income Tax Regulations, sections 1400 to 1404, sha256:ff82c110d48b1111c80d1db75b53c192892bcab9ccea4c22af90104f2342645f — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/C.R.C.,_c._945.xml"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Claims Fluctuation Reserve.md
---

A **Claims Fluctuation Reserve** (CFR) is money held by an insurer for one group policyholder to absorb years when claims are higher than expected. It is built from the policyholder's surpluses under [[Refund Accounting|refund accounting]], or from a deposit the policyholder makes.

The reserve has a limit, set by the size of the group, its benefits and its risk. Once the reserve reaches it, further surplus is refunded. With interest added first, the balance at the end of a year is

> $$F_t = \max\Big(0,\ \min\big(L_t,\ F_{t-1}(1+i) + S_t\big)\Big)$$

- $L_t$ is the limit, often a percentage of premium or of expected claims.
- $i$ is the rate of interest credited.
- $S_t$ is the surplus of the year, negative for a deficit and net of any deficit repaid.

The amount above the limit is refunded, and any shortfall below zero becomes a deficit carried forward. The money normally stays with the insurer until the contract ends. It is then returned after any deficit is paid.

> [!example]- What are the reserve and the refund at the end of this year? {Example}
> A reserve of $\$90{,}000$ earns 3%. Its limit is 8% of a $\$1{,}500{,}000$ premium, and the year's surplus is $\$45{,}000$.
>
> > [!answer]-
> > - The limit is $0.08 \times 1{,}500{,}000 = \$120{,}000$.
> > - Before the limit, the balance is $90{,}000 \times 1.03 + 45{,}000 = \$137{,}700$.
> > - The reserve closes at $\$120{,}000$, and $\$17{,}700$ is refunded.

## What each side gains

- The policyholder gets steadier costs, because a bad year is paid from the reserve and not by a jump in the rate. It also pays a lower risk charge.
- The insurer has money in hand if the contract ends in deficit, and needs less capital.
- The cost to the policyholder is that its money is tied up, and it can lose the reserve to a deficit.

## Effect on required capital

Under section 6.8.2 of OSFI's [[LICAT]] guideline, a reserve can reduce the insurance risk requirement for the policy if it is made by the policyholder, is available for claims payment, and is returnable to the policyholder on termination, net of what has been applied. If it pays excess losses from the first dollar and in full, the credit is

> $$\text{Credit} = \min\Big(F,\ \sum_k M_k\Big)$$

- $F$ is the amount of the deposit.
- $M_k$ is the policy's marginal requirement for each insurance risk $k$ the deposit reduces, net of reinsurance.

The credit lowers the Base Solvency Buffer, the denominator of the ratio. It is not added to Available Capital. A provision for refunds already due does not count, because that money belongs to the policyholder.

> [!example]- What does the reserve do to this insurer's Total Ratio? {Example}
> An insurer has Available Capital, Surplus Allowance and Eligible Deposits of $\$260$ million in total and a Base Solvency Buffer of $\$200$ million. A new reserve of $\$5$ million covers a policy whose marginal requirements add to $\$3.2$ million. Assume the whole credit reduces the buffer.
>
> > [!answer]-
> > - The credit is $\min(5,\ 3.2) = \$3.2$ million.
> > - The ratio moves from $260/200 = 130.0\%$ to $260/196.8 = 132.1\%$.
> > - The other $\$1.8$ million of the reserve earns no credit.

## Tax limits

Two limits of 25% apply, and they are measured on different amounts.

- **The policyholder.** What an employer can deduct for its contributions to the reserve is limited to 25% of expected claims for the year. An amount above that goes to an account on deposit.
- **The insurer.** In the base for the 15% [[Investment Income Tax|investment income tax]], the reserve counted for a group life policy is the least of a reasonable amount, 25% of the premium payable for the last 12 months, and the reserve the insurer reports (Income Tax Regulation 1401(1)(c.1)).

> [!example]- How much of this reserve is above the policyholder's limit? {Example}
> - Expected claims for the year are $\$1{,}200{,}000$, so the limit is $0.25 \times 1{,}200{,}000 = \$300{,}000$.
> - A reserve of $\$340{,}000$ is $\$40{,}000$ above it, and that amount is moved to an account on deposit.

> [!trap] Counting the reserve as the insurer's profit
> The reserve is a liability to the policyholder. The insurer can use it only for that policyholder's deficits, never for another group's claims.
