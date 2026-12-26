---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f1ret
  content_hash: sha256:46b7f74913e857820e25eeecd53c1a4fc183779ed917bc7d21abc5adb3fb3c18
  sources:
    - "Alberta Superintendent of Pensions, Interpretive Guideline 07: Solvency Reserve Account (March 2015), pp. 1-3, sha256:ae53fc0c95581c82ca2abb42078cc5198c5a7d9a1aecc4e63a596eb8734cd5a0"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Solvency Reserve Account.md
---

A **Solvency Reserve Account** (SRA) is a separate account in a pension fund that holds only the contributions an employer makes to pay off a [[Solvency Valuation|solvency]] deficiency. If the plan later has more than it needs, the employer can take some of that money back. Alberta and British Columbia allow them.

The account answers a problem of **asymmetry**. The employer pays for a deficiency, but in an ordinary fund it may have no right to the [[Surplus Ownership|surplus]] that appears if interest rates rise and the deficiency vanishes. An employer that expects this pays no more than the minimum. With an SRA it can fund faster and still recover an excess.

The amount an employer can withdraw starts from the **accessible excess**

> $$E = A - 1.05\,L$$

- $A$ is the plan's assets on the solvency basis, including the SRA.
- $L$ is the solvency liability.

> [!example]- How much can this employer withdraw this year? {Example}
> An Alberta plan has solvency assets of $\$137$ million, of which $\$15$ million is in its SRA, and solvency liabilities of $\$120$ million. The regulator consents to a withdrawal.
>
> > [!answer]-
> > - The accessible excess is $137 - 1.05 \times 120 = \$11$ million. The SRA holds more than that.
> > - Alberta releases 20% of it a year, so $0.20 \times 11 = \$2.2$ million can be taken now.
> > - The plan stays above 105% funded, so members keep a cushion.

## Alberta's rules

These points are in Alberta's Interpretive Guideline 07:

- Only solvency deficiency payments go into the account. [[Normal Cost|Normal cost]] and going-concern payments go to the main fund.
- Money can't be moved into it from the plan's other accounts.
- A withdrawal needs the Superintendent's consent and notice to members. The right exists even if the plan text says that surplus belongs to members.
- On [[Plan Termination|termination]], the employer can take what remains once every benefit is paid, again with consent.

## Compared with a letter of credit

| | Solvency reserve account | [[Letter of Credit\|Letter of credit]] |
|:--|:--|:--|
| Cash paid by the employer | Yes, at once | None, apart from the bank's fee |
| Who invests the money | The pension fund | The employer keeps it |
| Security for members | Assets in the fund | A bank's promise |
| If the deficiency disappears | Excess comes back slowly, with consent | The letter is reduced or expires |
| Limit | None on the size | 15% of solvency liabilities |

> [!trap] Treating the account as the employer's own money
> The SRA is part of the pension fund. If the plan winds up with a shortfall, the account pays benefits like every other asset.
