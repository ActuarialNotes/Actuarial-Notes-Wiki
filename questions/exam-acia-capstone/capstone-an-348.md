---
id: "capstone-an-348"
exam: "Exam ACIA-CAPSTONE"
topic: "Funding"
learning_objective: "A3. Business, economics, and finance"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Funding
  - Concepts/Asset-Liability+Management
  - Concepts/Option+Trading+Strategy
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-cap-c3b
  content_hash: sha256:9c8e7ccb88ac8cc22d37160e4b24fd5ce88c43404531873e81c30867a09f2fc9
  sources:
    - "Options Industry Council, Collar (Protective Collar), sha256:f08576c7231cbd62bdd0a773e9f73b60f15defb3c66dd9fed5df933a5c00480b — https://www.optionseducation.org/strategies/all-strategies/collar-protective-collar"
    - "Bean, Actuarial Applications of Options and Other Financial Derivatives (SOA IFM-22-18), sha256:c373b3c8100f60a43036b2a45a4d13aa51e389eecf7aee24227a21667960c40e — https://www.soa.org/globalassets/assets/Files/Edu/2018/ifm-22-18-study-note.pdf"
    - "Berends and King, Derivatives and collateral at U.S. life insurers (Chicago Fed, Economic Perspectives 1Q 2015), sha256:24bbe840461a92e87ba977e8587aa2fe5c28cbb8d9e8ae3270dca1f4c5abcf94 — https://www.chicagofed.org/-/media/publications/economic-perspectives/2015/1q2015-part2-berends-king-pdf.pdf?sc_lang=en"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-348.md
---

A Canadian pension plan has assets of \$500 million, of which \$300 million is in shares. Its liabilities are worth \$520 million. The sponsor fears that a fall in shares would raise its required contributions over the next year, and it doesn't want to sell the shares. A dealer offers one-year options on the \$300 million share portfolio:

- a put with a strike of \$270 million for \$9 million
- a call with a strike of \$330 million, which the plan could sell for \$9 million

## Part a (3 points)

Calculate the value of the share portfolio after one year, net of any premium and ignoring interest on it, if it is worth \$220 million, \$300 million or \$380 million. Do so for buying the put alone and for a collar that buys the put and sells the call.

### Explanation

In millions of dollars:

| Shares | Put alone | Collar |
| ---: | ---: | ---: |
| 220 | ${}270 - 9 = 261$ | 270 |
| 300 | ${}300 - 9 = 291$ | 300 |
| 380 | ${}380 - 9 = 371$ | 330 |

The premiums of the collar cancel.

## Part b (3 points)

Recommend one of the two strategies to the sponsor. Refer to the plan's contributions.

### Explanation

The collar is a reasonable choice for a sponsor who mainly wants stable contributions.

- Both strategies stop the shares from falling below \$270 million before premiums, which limits the rise in the deficit and in the special payments that follow.
- The collar costs nothing now, while the put uses \$9 million of plan assets when the plan is already short by \$20 million.
- The cost of the collar is the gain above \$330 million. A surplus may be of limited use to the sponsor, because contributions can only fall to zero and the surplus may be shared with members.

A sponsor who is counting on share gains to close the deficit could prefer the put. That answer earns full credit if it is argued from the plan's position.

## Part c (2 points)

The plan's liabilities would rise if interest rates fell. Explain why the collar doesn't protect the funded status against this, and name an option that would.

### Explanation

- The collar's payoff depends on share prices. If rates fall, the liabilities rise in value whether or not shares move, and the collar pays nothing for that.
- An option that gains when rates fall would help. Examples are a receiver swaption, which gives the right to receive a fixed rate, an interest rate floor or a call on long bonds. The plan has to manage its assets and liabilities together.

Source: Options Industry Council, *Collar (Protective Collar)* (https://www.optionseducation.org/strategies/all-strategies/collar-protective-collar); Bean, *Actuarial Applications of Options and Other Financial Derivatives* (SOA IFM-22-18) (https://www.soa.org/globalassets/assets/Files/Edu/2018/ifm-22-18-study-note.pdf); Berends and King, *Derivatives and collateral at U.S. life insurers* (Chicago Fed, 2015) (https://www.chicagofed.org/-/media/publications/economic-perspectives/2015/1q2015-part2-berends-king-pdf.pdf?sc_lang=en); Actuarial Notes, *Funding* and *Asset-Liability Management*.
