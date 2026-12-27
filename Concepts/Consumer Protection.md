---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:31605975e6f20e1b01b1bdcd425c85dcf68ae5e4b0ff1f4c8a7fa8ce284643bb
  sources:
    - "China, Measures for the Administration of the Insurance Protection Fund (CBIRC, MOF and PBOC Order 2022 No. 7, in force 12 December 2022, State Council Gazette, in Chinese), Articles 20 to 23, sha256:c97624eb7847ea0a0d487606cfb8994f54854cb11823fa1f6827c30db6e61710 — https://www.gov.cn/gongbao/content/2023/content_5738947.htm"
    - "Norton Rose Fulbright, Insurance Regulation in Asia Pacific (2025), China pp. 10-11, sha256:9e1c6a6166f49b5e188ca686b0c5f6a95c02d4cbe00b7c5d73ba75517a74584d — https://www.nishimura.com/sites/default/files/articles/file/911.pdf"
    - "IAIS, Insurance Core Principles and ComFrame (December 2024), ICP 18 and 19, pp. 282 to 310, sha256:a380ef874c62e97932f4151abbb1b4f60623cb8b4171bf3769b2fcdbd32547f9 — https://www.iais.org/uploads/2025/06/IAIS-ICPs-and-ComFrame-December-2024.pdf"
    - "Klein, Principles for Insurance Regulation (Geneva Papers, 2012), CAS copy, p. 177, sha256:c24f8301afee4ddff880386791c751b1e267e2b1ff79e9059656d99e3fb46155 — https://www.casact.org/sites/default/files/2021-05/6I_Klein.pdf"
    - "IAA Risk Book, Distribution Risks (March 2025), p. 17, sha256:29dcddd759cf5e60a038328564d905909efa29e1eec487bb1a3588ee0c6996b8 — https://actuaries.org/app/uploads/2025/08/IAARiskBook_DistributionRisk_2025_03.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/Concepts/Consumer Protection.md
---

**Consumer Protection** is the set of laws and supervisory powers that protect people who buy insurance from an insurer's failure and from unfair treatment by insurers and intermediaries. It covers the sale, the price, the policy wording, the claim and what happens if the insurer cannot pay.

## Why it is needed

Insurance leaves the buyer unusually exposed:

- **Payment comes first.** The customer pays the premium now for a promise that may be tested years later.
- **Information is uneven.** The insurer knows more about its finances and about what the policy excludes. Individuals are more exposed than businesses, groups and reinsurance buyers.
- **The seller may have other interests.** Commission can reward a sale that does not suit the customer.
- **Other people depend on the policy.** An injured third party never chose the insurer.

These are **market failures**. High prices alone are not one, because they may only reflect high claim costs. Regulation is justified where it can fix the failure at a cost below the benefit.

## What the rules are for

| Purpose | Rules that serve it |
| --- | --- |
| Keep the promise payable | Licensing, [[Solvency Regulation|solvency regulation]], protection funds |
| Give the customer usable information | Clear wording, fair advertising, disclosure of the seller's status and pay |
| Prevent unsuitable sales | Licensed and trained sellers, product review, limits on commission |
| Treat customers fairly in pricing | Limits on [[Unfair Discrimination|unfair discrimination]] and [[Proxy Discrimination|proxy discrimination]] |
| Settle disputes | Prompt claims handling, complaint procedures, an ombudsman |

A supervisor can approve each product before launch, or set principles and leave the insurer's board to meet them. Approval suits compulsory cover, new or complex products, and customers who are less able to judge a policy.

> [!example]- Which rule would have protected each customer? {Example}
> 1. A seriously ill man is sold a standard life annuity that pays only while he lives.
> 2. A homeowner learns after a flood that flood damage is excluded on page 40.
> 3. A small insurer with large unpaid claims goes bankrupt.
>
> > [!answer]-
> > - Customer 1: a rule on suitable sales. The annuity did not fit his health, and the seller should have asked about it.
> > - Customer 2: a rule on clear disclosure before the sale. It is worth more than an explanation when the claim is refused.
> > - Customer 3: solvency regulation, which lowers the chance of failure, and a protection fund, which pays part of the claims after it.

## Protection when an insurer fails

A **policyholder protection fund** pays some or all of the claims an insolvent insurer cannot. In the United States this is the job of [[Guaranty Funds|guaranty funds]].

In China the fund steps in when a liquidated insurer's assets do not cover what it owes. Under the rules in force since December 2022, it pays a property, liability, short-term health or short-term accident claim in full up to RMB 50,000. Above that, it pays 90% of the excess for an individual and 80% for an institution. For an unpaid claim of $C$, the payment is

> $$\text{Payment} = \min(C,\ 50{,}000) + r \times (C - 50{,}000)^+$$

- $r$ is $0.90$ for an individual and $0.80$ for an institution.
- $(C - 50{,}000)^+$ is the part of the claim above RMB 50,000, and is $0$ if there is none.

> [!example]- What does China's fund pay on these three claims from a failed non-life insurer? {Example}
> 1. An individual is owed RMB 30,000.
> 2. An individual is owed RMB 250,000.
> 3. A company is owed RMB 250,000.
>
> > [!answer]-
> > - Claim 1 is below RMB 50,000, so the fund pays all **RMB 30,000**.
> > - Claim 2 pays $50{,}000 + 0.90 \times 200{,}000 =$ **RMB 230,000**.
> > - Claim 3 pays $50{,}000 + 0.80 \times 200{,}000 =$ **RMB 210,000**.

Paying only part of a large claim leaves the customer with a reason to check the insurer's strength, which keeps some [[Market Discipline|market discipline]].

For a life or annuity contract the fund works differently. The policies move to another insurer, and the fund supports the transfer up to 90% of an individual's benefits or 80% of an institution's.

> [!trap] Applying the 90% or 80% to the whole claim
> The percentage applies only to the part above RMB 50,000. On claim 2, $0.90 \times 250{,}000$ gives RMB 225,000, which is RMB 5,000 too low.
