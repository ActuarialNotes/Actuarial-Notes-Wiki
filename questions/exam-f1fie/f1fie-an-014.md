---
id: "f1fie-an-014"
exam: "Exam F1FIE"
topic: "Global Financial Crisis"
learning_objective: "Introduction to credit and liquidity risk"
difficulty: hard
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Global+Financial+Crisis
  - Concepts/Mortgage-Backed+Security
  - Concepts/Structured+Finance
points: 10
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:8fedd05e14f60a90fb31f0617752ca25cb91571d0adacc448d21e9c5245bce98
  sources:
    - "Financial Crisis Inquiry Commission, The Financial Crisis Inquiry Report (2011), Conclusions, pp.xvii-xxv, sha256:4ff588a66237fda69da2e08b162003716a08bce95be2e2fad0ee8c2d2825ae7c — https://www.govinfo.gov/content/pkg/GPO-FCIC/pdf/GPO-FCIC.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1fie/f1fie-an-014.md
---

In 2006 a dealer pooled mortgages into mortgage-backed securities. The middle tranche of each deal absorbs its pool's losses from 4% to 9% of the pool. A collateralized debt obligation (CDO) then buys the middle tranches of 100 such deals. Its senior tranche, rated AAA, absorbs losses on the CDO's portfolio above 25%.

Assume that every pool has the same loss.

## Part a (4 points)

Calculate the loss on a middle tranche and on the senior CDO tranche, as a percentage of each, when mortgage losses are 3%, 5%, 7% and 9%. State the mortgage loss at which the senior tranche starts to lose.

### Explanation

The middle tranche loses $(L - 4)/(9 - 4)$ of its value, and the senior tranche loses $(M - 25)/(100 - 25)$, where $M$ is the middle tranche's loss.

| Mortgage loss | Middle tranche | Senior CDO tranche |
| ---: | ---: | ---: |
| 3% | 0% | 0% |
| 5% | 20% | 0% |
| 7% | 60% | 46.7% |
| 9% | 100% | 100% |

The senior tranche starts to lose when $M = 25\%$, which is a mortgage loss of ${}4 + 0.25(5) = \mathbf{5.25\%}$.

## Part b (3 points)

At a mortgage loss of 9%, the senior tranche loses everything, although it had 25% of protection below it. Explain why, and say what the rating must have assumed.

### Explanation

The 25% protects against some of the middle tranches failing while the others survive. Each middle tranche is thin, so it goes from no loss to a total loss within five points of mortgage losses. When all the pools lose together, all the tranches go together and the protection is used up at once.

The AAA rating must have assumed that losses on the pools were largely independent, so that buying from 100 deals would spread the risk. The mortgages were of similar quality, made at about the same time and exposed to one national housing market. The senior tranche was in effect a bet that house prices wouldn't fall everywhere.

## Part c (3 points)

Credit default swaps were used to build synthetic CDOs. Explain how this could make total losses larger than the losses on the mortgages. Name one other way in which credit default swaps contributed to the crisis.

### Explanation

A synthetic CDO holds no mortgages. It sells protection on existing securities, and any number of contracts can refer to the same one. If a security that several contracts refer to fails, each contract pays, so the losses paid can be several times the loss on the mortgages. Each payment is a gain to the buyer of protection, but the losers were concentrated and had borrowed.

One other way, for example:

- Protection on mortgage securities made investors willing to buy them, which kept the supply of new mortgages going.
- Sellers of protection, such as AIG, hadn't set aside capital for it. When they couldn't pay, their failure threatened everyone who had bought from them.

Source: Financial Crisis Inquiry Commission, *The Financial Crisis Inquiry Report* (January 2011) ([govinfo](https://www.govinfo.gov/content/pkg/GPO-FCIC/pdf/GPO-FCIC.pdf)), Conclusions, for the roles of tranching, ratings and derivatives. The figures are illustrative.
