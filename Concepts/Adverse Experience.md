---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-26
  last_checked_by: agent:validate-agent
  content_hash: sha256:6ef949f5a52d857b9187b3fc02ebd8fa7d468581177ed9640e3eb7374509e28d
  sources:
    - "SOA, Fundamentals of Actuarial Practice (FAP) Descriptions and Objectives (2020), p. 18; sha256:e855d315b38ae73b89c8d2a4b04698ffaf1e0c45e9f2f7f36d7fc2192a374c11 — https://www.soa.org/globalassets/assets/files/edu/2020/fap-module-objectives.pdf"
    - "Maistry & Sharma, Experience Analysis and Its Feedback into the Actuarial Control Cycle (7th Global Conference of Actuaries, 2005), p. 4; sha256:9010df47d50440c20d5d0b439a4353ff7678cdbceea913b6f3a1c9532d7443f7 — https://actuariesindia.org/sites/default/files/2022-05/EA_ACC_GM_SS.PDF"
    - "American Academy of Actuaries, Premium Drivers issue brief (2026), pp. 7-8; sha256:01ec01eaf340d4da0219f7db006db40408f781380cfd3f52bff614760c092c30 — https://actuary.org/wp-content/uploads/2026/12/PremiumDrivers26.IB_.pdf"
    - "IAIS, Insurance Core Principles and ComFrame (December 2024), ICP 13.0.4, PDF p. 146; ICP 14.10, PDF p. 173; sha256:a380ef874c62e97932f4151abbb1b4f60623cb8b4171bf3769b2fcdbd32547f9 — https://www.iais.org/uploads/2025/06/IAIS-ICPs-and-ComFrame-December-2024.pdf"
    - "NAIC, Valuation Manual, January 1, 2025 edition (Indiana Department of Insurance copy), VM-01, non-guaranteed elements, PDF p. 27; sha256:d48f5ee7576b92c76d2e60f9dac51134d4240c32ff98653afbe6d8bb28191add — https://secure.in.gov/idoi/files/NAIC-Valuation-Manual-2025.pdf"
    - "Werner & Modlin, Basic Ratemaking (CAS), Ch. 7-8, PDF pp. 151-155; sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Adverse Experience.md
---

**Adverse Experience** is actual experience that is worse for the provider than the experience assumed. For an insurer, higher claims, lower investment returns and higher expenses are adverse.

The financial effect is measured against what was expected:

> $$\text{Loss from claims} = \text{Actual claims} - \text{Expected claims}$$

> [!example]- Expected claims were $\$8.0$ million and actual claims $\$9.2$ million. How adverse was the experience? {Example}
> - The loss from claims is $9.2 - 8.0 = \$1.2$ million.
> - The actual-to-expected ratio is $9.2/8.0 = 115\%$.

Whether experience is adverse depends on the product. More deaths than assumed are adverse for life insurance, and favourable for life annuities, where payments stop at death. Extra lapses can go either way. The insurer pays the surrender value and no longer needs the reserve, so it gains when the reserve is the larger of the two and loses when it is the smaller.

## Possible solutions

The response depends on the [[Source of Error|source of the deviation]] and on what the contract and the law allow. Common responses are:

| Response | What it does | Watch for |
| :--- | :--- | :--- |
| Raise prices | Brings in more premium on new or renewing business | Healthier members may leave |
| Redesign the product | Changes the benefits that future claims are paid on | Existing policies may keep their terms |
| Change the [[Underwriting\|underwriting]] | Changes who is insured, and on what terms | Policies already in force were accepted under the old rules |
| Strengthen reserves | Recognizes the higher expected liability | Future claims are unchanged |
| Reduce dividends or other non-guaranteed elements | Shares the cost with policyholders | Only values the insurer has the right to change |
| Buy [[Reinsurance\|reinsurance]] | Transfers part of the risk to a reinsurer | Adds credit risk, because the reinsurer may not pay |

> [!example]- How large a rate increase would restore this group plan's target loss ratio? {Example}
> Premium was $\$10$ million and claims $\$9.2$ million. The target loss ratio is 80%, and the actuary judges that all the excess will continue.
>
> > [!answer]-
> > - The premium needed is $9.2/0.80 = \$11.5$ million.
> > - The increase is $11.5/10 - 1 = 15\%$, before claims trend.
> > - The target allows $0.80 \times 10 = \$8$ million of claims, so the excess is $\$1.2$ million. If all of it were one large claim that won't recur, no increase would be needed.

## When a price increase makes it worse

A price increase can drive away the healthier members. The average cost of those who stay rises, so the price has to rise again, and more members leave. This is a form of [[Adverse Selection|adverse selection]]. The American Academy of Actuaries describes this feedback loop in the U.S. small group health market.

> [!trap] Strengthening reserves as the whole answer
> A higher reserve recognizes a cost. It doesn't change the price or the product that produced it.
