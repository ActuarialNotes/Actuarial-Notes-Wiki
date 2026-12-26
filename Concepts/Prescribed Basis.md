---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:355812aa7738338ac3e71be08255b372cc7a2bfff0dbe59d214b106d9ddf0add
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Prescribed Basis.md
---

A **Prescribed Basis** is a set of methods and assumptions for an actuarial calculation that is laid down by law, regulation or a standard. The actuary applies it rather than choosing the assumptions. It is most often met in [[Reserve|reserving]] for regulatory purposes.

The alternative is a **principles-based** approach, in which the rules state what the result must achieve and the actuary selects suitable assumptions.

| | Prescribed basis | Principles-based |
| :--- | :--- | :--- |
| Assumptions | Set by the rule | Chosen by the actuary or company, within limits |
| Fit to the company's own risks | The same basis for everyone | Reflects its own products and experience |
| Comparison between companies | Easier | Harder, because the assumptions differ |
| Work and review | Less modelling | More modelling, documentation and review |

> [!example]- Under the U.S. Valuation Manual's VM-20, which parts of a life insurance reserve are on a prescribed basis? {Example}
> - The net premium reserve is, because its mortality, interest and lapse rates are prescribed.
> - The deterministic and stochastic reserves are modelled on the company's own assumptions with margins, so they are principles-based.
> - The final reserve combines them, with the net premium reserve as a floor ([[Principles-Based Reserving]]).

## Effect on the reserve

A prescribed basis can give a reserve above or below the actuary's own estimate, because one set of assumptions can't fit every company.

> [!example]- How far apart are the two values of this single payment? {Example}
> A payment of $\$1{,}000{,}000$ is due in 10 years. The prescribed interest rate is 3%, and the actuary expects to earn 5%.
>
> > [!answer]-
> > - On the prescribed basis the reserve is $1{,}000{,}000/1.03^{10} = \$744{,}094$.
> > - On the actuary's own basis it is $1{,}000{,}000/1.05^{10} = \$613{,}913$.
> > - The prescribed basis holds $\$130{,}181$ more.

> [!trap] Using a prescribed reserve for another purpose
> A basis prescribed for a regulatory return isn't automatically suitable for pricing or for an internal decision. The purpose of the calculation decides the basis.
