---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:8c500e3217375751eb5527997a4816ffe899d384ba1379c97e7825382763d38a
  sources:
    - "Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS), PDF pp.35, 38, 102, 431 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf (sha256 5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464)"
    - "Werner & Modlin, Basic Ratemaking (CAS, 5th ed., May 2016), PDF pp.109-111 — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf (sha256 6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c)"
    - "Clark, Basics of Reinsurance Pricing (CAS study note, rev. 2014), s.5A, PDF pp.44-45 — https://www.casact.org/sites/default/files/old/studynotes_clark_2014.pdf (sha256 1c4429fee538cc8d90157c1849ca689a3a2173a2670fc57f212d866b493e2c63)"
    - "SOA, General Insurance Operations (Study Note, May 2025), PDF p.22 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/study-note/2025-11-gi-201-study-note-gi-operations.pdf (sha256 8c08a87d1564bbc3745ba4bb69e18fdcf361c85eb2135ddbb4f94d84b4130bd2)"
    - "CIA educational note, Application of IFRS 17 Insurance Contracts (October 2021), PDF p.42 — https://www.casact.org/sites/default/files/2022-05/6C_CIA_IRFS_Ins_Contracts.pdf (sha256 65a95da09b5890eeb227c41adb727139c2e1ee5162b276c77d91d8b591247735)"
    - "IFRS 17 Insurance Contracts (IFRS Foundation, 2026 issued standards), B40 — https://www.ifrs.org/content/dam/ifrs/publications/html-standards/english/2026/issued/ifrs17.html (sha256 81fe96357c6c94d322df581daed3d3ade75c7273274b5fadd232aa4c5239cfdf)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Low-Frequency High-Severity Risk.md
---

A **Low-Frequency High-Severity Risk** is a risk that rarely produces a claim but produces a very large one when it does. A major earthquake and a large liability award are examples. Most years show no claim, so past experience is a poor guide to the cost of the risk.

If large events strike independently from year to year, the chance that a period of data contains none is

> $$P(\text{no event in } n \text{ years}) = (1-p)^n$$

- $p$ is the probability of at least one event in a year.
- $n$ is the number of years of data.

> [!example]- What does ten years of data say about this risk? {Example}
> A $\$50$ million loss has a $4\%$ chance of happening each year, so the expected cost is $0.04 \times 50 = \$2$ million a year.
>
> > [!answer]-
> > - The chance that ten years of data show no loss is $0.96^{10} = 66.5\%$. An average of that data would put the cost at zero.
> > - If exactly one loss occurred, the average would be $50/10 = \$5$ million a year, two and a half times the true cost.
> > - No outcome in ten years gives the right answer of $\$2$ million.

## What it means for data

- **The insurer's own data is not enough.** It has little [[Credibility|credibility]], so industry data, other outside data or a model has to supplement it.
- **A longer period is needed.** Ten to thirty years may be used for a hazard such as hail. Old data can still mislead if the insured property has since moved into the more exposed areas.
- **Large claims are tracked individually.** Claims departments often report each claim above a threshold. The actuary compares its size with the policy limit and the reinsurance limits.
- **Exposure data can matter more than claims data.** A [[Catastrophe Modelling|catastrophe model]] needs the location, construction and insured value of each property.

A [[High-Frequency Low-Severity Risk|high-frequency, low-severity risk]] is the opposite in each respect.

## Pricing and unpaid claims

Actual large losses are usually taken out of the data and replaced with an expected amount. For individual [[Large Loss|large losses]] this is an excess loss loading averaged over many years. For [[Catastrophe Risk|catastrophes]] it often comes from a model.

In estimates of unpaid claims, a single large claim can distort the development factors of the [[Chain Ladder Method|chain ladder method]], so these risks ordinarily need more extensive analysis. If claims larger than any in the data are possible, the estimate must be adjusted to allow for them.

The distribution of the total is strongly skewed. The mean sits above the usual result, because it includes rare and very costly outcomes. A [[Best-Estimate Reserve|best estimate]] under [[IFRS 17]] is that mean, so it must include unbiased probabilities of catastrophic losses under existing contracts.

## Managing the risk

The insurer can hold less of the risk by limiting how much business it writes in one area, by requiring higher deductibles for catastrophe losses, or by buying reinsurance such as [[Catastrophe Reinsurance|catastrophe reinsurance]]. What it keeps takes more capital to support, and the profit provision in the rates may be raised to pay for that capital.

> [!trap] Reading a run of good years as a lower cost
> In most years the losses are below the long-run average, and in a few they are far above it. Several years without a loss are the expected pattern and do not show that the risk has fallen.
