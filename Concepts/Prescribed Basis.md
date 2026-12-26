---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-26
  last_checked_by: agent:validate-agent
  content_hash: sha256:bfcad5d1e2ff287b725adf749a70acb74220c25c6210ab1eeb953bf3f8bbb273
  sources:
    - "SOA, Fundamentals of Actuarial Practice (FAP) Descriptions and Objectives (2020), p. 9; sha256:e855d315b38ae73b89c8d2a4b04698ffaf1e0c45e9f2f7f36d7fc2192a374c11 — https://www.soa.org/globalassets/assets/files/edu/2020/fap-module-objectives.pdf"
    - "NAIC, Valuation Manual, January 1, 2025 edition (Indiana Department of Insurance copy), Overview of Reserve Concepts (PDF p. 11); VM-20 §2.A, §3.B-C, §7.G, §9.A-B (PDF pp. 38-39, 44-45, 49-57, 72-74, 85-88); sha256:d48f5ee7576b92c76d2e60f9dac51134d4240c32ff98653afbe6d8bb28191add — https://secure.in.gov/idoi/files/NAIC-Valuation-Manual-2025.pdf"
    - "IAIS, Insurance Core Principles and ComFrame (December 2024), ICP 15.1.6-15.1.10, PDF p. 175; sha256:a380ef874c62e97932f4151abbb1b4f60623cb8b4171bf3769b2fcdbd32547f9 — https://www.iais.org/uploads/2025/06/IAIS-ICPs-and-ComFrame-December-2024.pdf"
    - "ASB, ASOP No. 41, Actuarial Communications (2010), §4.2; sha256:7b3cb1144736290c1a53075f869c8b6514af8c5c24008798e1449a6d9dce1999 — https://www.actuarialstandardsboard.org/wp-content/uploads/2014/02/asop041_120.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Prescribed Basis.md
---

A **Prescribed Basis** is a set of methods and assumptions for an actuarial calculation that is laid down by law, regulation or a standard. The actuary applies it rather than choosing the assumptions. The SOA's Fundamentals of Actuarial Practice module uses the term for [[Reserve|reserving]].

The alternative is a **principles-based** approach. The U.S. Valuation Manual defines a principle-based valuation of reserves as one that uses at least one method or assumption determined by the insurer, within the manual's requirements. It contrasts this with a valuation that uses only prescribed assumptions and methods.

| | Prescribed basis | Principle-based valuation in the U.S. |
| :--- | :--- | :--- |
| Methods and assumptions | All set by the rule | One or more set by the insurer, within the rule |
| The company's own experience | Used only if the rule says so | Used where it is relevant and credible |

> [!example]- Under the U.S. Valuation Manual's VM-20, which parts of a life insurance reserve are on a prescribed basis? {Example}
> - The net premium reserve is, because its interest, mortality and lapse assumptions are prescribed.
> - The deterministic and stochastic reserves are principle-based. They use the company's own experience where it is credible, with margins. Some of their inputs are still prescribed, such as the economic scenarios and asset default costs.
> - The final reserve is the net premium reserve plus any excess of the larger of the other two over it. A group of policies that passes the exclusion tests can leave out one or both of the modelled reserves ([[Principles-Based Reserving]]).

## Effect on the reserve

The prescribed assumptions needn't match what the actuary expects, so the reserve can come out above or below the actuary's own estimate.

> [!example]- How far apart are the two values of this single payment? {Example}
> A payment of $\$1{,}000{,}000$ is due in 10 years. The prescribed interest rate is 3%, and the actuary expects to earn 5%.
>
> > [!answer]-
> > - On the prescribed basis the reserve is $1{,}000{,}000/1.03^{10} = \$744{,}094$.
> > - On the actuary's own basis it is $1{,}000{,}000/1.05^{10} = \$613{,}913$.
> > - The prescribed basis holds $\$130{,}181$ more.

## Rules and principles in supervision

The International Association of Insurance Supervisors makes the same contrast for rules on insurers' investments. Rules are easier to enforce, because there is less room to interpret them. Principles give the insurer more flexibility, but leave more room for different interpretations.

When an assumption or method is prescribed by law, [[ASOP 41 - Actuarial Communications|ASOP No. 41]] asks a U.S. actuary to say so in the report.

> [!trap] Using a prescribed reserve for another purpose
> A prescribed basis serves the purpose of the rule behind it. The Valuation Manual's reserve requirements, for example, are meant to be conservative, to protect policyholders. A price or a best estimate needs assumptions chosen for that use.
