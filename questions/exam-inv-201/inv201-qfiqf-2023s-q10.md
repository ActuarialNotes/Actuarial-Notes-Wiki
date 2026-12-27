---
id: "inv201-qfiqf-2023s-q10"
exam: "Exam INV-201"
originally_exam: "Exam QFIQF"
topic: "Target Volatility Fund"
learning_objective: "Applications and Risks of Derivatives"
difficulty: hard
type: multi-part
year: 2023
session: Spring
wiki_link:
  - Concepts/Target+Volatility+Fund
  - Concepts/Equity-Linked+Insurance
  - Concepts/Embedded+Option
points: 0
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:a64aeabffe274b05ee8343059d86d33a664f5fb747fed257952c6c0cf31de3ab
  sources:
    - "SOA INV 201 curated past questions, Spring 2023, Question 10, PDF pp. 66-69, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf"
    - "SOA INV 201 curated past solutions, Spring 2023, Question 10, PDF pp. 138-146, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-inv-201/inv201-qfiqf-2023s-q10.md
---

For its proposed GMMB rider offering, QFI Life is assessing 3 volatility management strategies with investments referencing an equity (S).

| | | |
|---|---|---|
| GMMB | Guaranteed | 100% deposit |
| | Term | 2 Years |
| Reference Equity (S) | Current Price ($S_{0}$) | 100 |
| | Current Volatility ($\sigma _{0,0}$) | 20% |
| | Dividend (d) | 0% |
| Other Assumptions | Death Rate (q) | 0% |
| | Lapse Rate (l) | 0% |

Volatility Management Strategies

1) Asset Transfer Program:

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023s-q10-1.png)

## Part a

Describe the principal objectives for an insurer in designing an equity-based guarantee.

### Explanation

- Write profitable business:

Do the volatility management strategies reduce the hedge cost (risk-neutral value) of the guaranteed?

- Stabilize ALM and hedging performance

Do the volatility management strategies improve the key hedge ratio, in particular Vega?

How well do volatility management strategies minimize hedge P&L losses during crisis?

Can our risk management and hedge program effectively mirror the changing fund position? (i.e. less basis risk)

- Optimize capital requirement

Do the volatility management strategies reduce Statutory reserve requirement (and volatility of reserve)?

### Examiner Report

The question is mainly trying to test the candidates understanding of the principles of volatility management strategies and ability to apply them when designing and managing a product with equity guarantee.

Most candidates could list out the principal objectives for an insurer in designing an equity-based guarantee, but failed to demonstrate their understanding of these objectives with descriptions, especially for stabilizing ALM and hedging performance.

## Part b

Your co-worker, Robin asks your help to build a prototype for risk-neutral scenario

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023s-q10-2.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023s-q10-3.png)

Calculate the guarantee cost at the end of year 1 (t=1) for the GMMB rider under each of the 3 volatility management strategies. (Initial deposit = \$100)

### Explanation

Asset Transfer Program

Rebalance at t = 1:

Guaranteed Ratio (G%) = 1- 81.87/100 = 18.13%

Allocation in equity (S) = 1 – G% = 81.87%

Allocation in cash = 18.13%

Equity: 0.8187 unit of Equity S (\$67.03 =0.8187 \* \$81.87)

Cash: \$14.84 (sold 0.1813 unit of Equity S = 0.1813 \* \$81.87)

Payoff at t = 2:

Node 2, u:

The investment value

= 0.8187 unit of equity S + cash = \$149.18 \* 81.87% + \$14.87= \$136.98

GMMB payoff = Max (100-136.98, 0) = 0

Node 2, d:

The investment value

= 0.8187 unit of equity S + cash = \$44.93 \* 81.87% + \$14.87 = \$51.62

GMMB payoff = Max (100-51.62, 0) = \$48.37

Guaranteed cost at the end of year 1 (t=1)

= NPV (Guaranteed Payoff) - Rider Fee

= (0 \* 37.02% + 48.37 \* 62.98%) \* exp(-2%) - 0 = \$29.86

- Capped Volatility Fund ($\sigma _{\mathrm{capped}}$ = 60%)
- Rebalance at t = 1:
- Allocation in equity (S) = $\sigma _{\mathrm{capped}}$/ $\sigma _{s1}$ = 60%/60% = 100%
- Allocation in cash = 0 %
- Equity: 1 unit of Equity S (\$81.87 =1 \* \$81.87)

Payoff at t = 2:

Node 2, u:

The investment value

= 1 unit of equity S + 0 cash = \$149.18

GMMB payoff = Max (100-149.18, 0) = 0

Node 2, d:

The investment value

= 1 unit of equity S + cash = \$44.93

GMMB payoff = Max (100-44.93, 0) = \$55.07

Guaranteed cost at the end of year 1 (t=1)

= NPV (Guaranteed Payoff) - Rider Fee

= (0 \* 37.02% + 55.07 \* 62.98%) \* exp(-2%) - 0 = \$33.99

VIX- Index Fee

Fee charged at t = 1:

Rider Fee = Max [0 bps, 200bps \*(60% - 20%)] = 80 bps

Investment value \*80bps = \$81.87 \* 80bps = 0.655

Rebalance at t = 1:

Sold 0.008 unit of equity S for the charged rider fee.

1- [(81.87 – 0.655)/ 81.87] = 1- 0.992 = 0.008

Payoff at t = 2:

Node 2, u:

The investment value

= 0.992 unit of equity S = \$149.18 \* 0.992 = 147.99

GMMB payoff = Max (100-147.99, 0) = 0

Node 2, d:

The investment value

= 0.992 unit of equity S = \$44.93 \* 0.992

GMMB payoff = Max (100-44.57, 0) = \$55.43

Guaranteed cost at the end of year 1 (t=1)

= (0 \* 37.02% + 55.43 \* 62.98%) \* exp(-2%) – 0.655

= 34.22 - 0.655 = \$33.56

### Examiner Report

For Asset Transfer Program, some candidates were able to determine the percentage of portfolio that needed to be allocated in cash, given the volatility level. However, many failed to rebalance the portfolio based on the portfolio value at t=1.

For Capped volatility fund, many candidates knew that the portfolio remained 100% in equity as the level of volatility was still within the threshold at 60%.

For VIX-Indexed Fee, some candidates calculated the rider fee in bps correctly, but were unable to get to the correct dollar amount. These candidates failed to realize that the rider fee was charged at the beginning of the year (as stated in the question), and thus fee only incurred at t=1.

Very few candidates attempted to calculate the guaranteed cost by taking weighted averaged of the guaranteed payoff under the risk neutral probabilities and calculating the present value at t=1.

## Part c

Robin simulates 10,000 scenarios and analyzes the 2 key metrics for each of the volatility management strategies but forgets to label the results. (Initial deposit = \$100)

| Strategies | Guarantee Cost (t=0) | Hedge P&L (Cumulative) |
|---|---|---|
| 100% Static allocation in Equity (S) | 12.30 | Loss of 4.6% |
| B | 10.01 | Loss of 1.2% |
| C | 12.45 | Loss of 5.0% |
| D | 12.14 | Loss of 1.5% |
| E | 12.18 | Loss of 4.1% |

Identify the 4 volatility management strategies from the table above including no volatility management strategy.

### Explanation

Strategy C: no volatility management strategy (or leverage on volatility).

  - Higher guaranteed cost and hedge loss than the strategy of 100% static allocation in equity,

Strategy B: Asset Transfer Program.

  - Highest reduction on guaranteed cost and hedge loss than the other strategies
- Actively reallocate the fund (from equity to cash) when the portfolio becomes in-the-money at the defined trigger level.
- More active risk-control than capped volatility and VIX-Indexed fee strategies.
- As volatility spikes and equity value falls, the strategy is heavily invested in cash, leading the volatility level to be near expectation and stabilizing cash flow despite market fluctuation

Strategy D: Capped Volatility Fund Strategy

  - Mild reduction on guaranteed cost (vs. 100% static allocation in equity)
- Only activate when the equity volatility exceeds the cap level.
- Given the cap at 60% (vs. the current at 20%), the strategy is expected to eliminate only a small portion of volatility cost.
  - Lower hedge loss between D and E.
- The volatility cap creates a protection against the "tail spike" in volatility, which can reduce the frequency and severity of the ultra-large returns, mitigating the hedge breakage

Strategy E: VIX-Indexed Fee Strategy

  - Mild reduction on guaranteed cost and hedge loss (vs. 100% static allocation in equity)
- The allocation in equity remains at 100%
- The rider fee increases with the level of volatility, providing some offsets to guaranteed cost and hedge loss; however, given the fee level, the magnitude is expected to be small.
- No protection against the "tail spike" in volatility and thus less effective than Asset Transfer Program or Capped Volatility in reducing the hedge loss.

### Examiner Report

Many candidates were able to identify strategy C and strategy B to be no volatility strategy and Asset Transfer Program respectively, but failed to provide justifications.

Lots of candidates failed to differentiate between D and E by recognizing that Capped Volatility could create protection against "tail spike" in volatility, and thus more effectively reducing the hedge P&L than VIX- Index Fee.

## Part d

Robin re-simulates the guaranteed cost under the two scenarios below:

| Strategies | Guarantee Cost (t=0) Volatility = 10% | Volatility = 40% |
|---|---|---|
| Asset Transfer Program | 4.38 | 10.35 |
| Capped volatility fund | 7.55 | 20.91 |
| VIX-Indexed Fee | 7.35 | 21.50 |

(i) Calculate the Vega under each of the 3 volatility management strategies (Hint: use finite difference approximation).

(ii) Explain how low Vega can benefit the hedge program.

(iii) Propose a volatility management strategy from the insurer's perspective based on the results in part (c) and (d) (i).

### Explanation

(i)

Asset Transfer Program:

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023s-q10-4.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023s-q10-5.png)

> [!note] Editor's note
> In part (i), one vega should be (10.35 - 4.38) / (40% - 10%) = 19.90, not 20.23. The ranking of the strategies is the same.

### Examiner Report

For part i), many candidates could correctly calculate the Vega given the provided data.

For part ii), most candidates knew that Vega was the sensitivity to the change in volatility, but failed to demonstrate their understanding on how low Vega could benefit the hedge program.

For part iii), only some candidates recognized that Asset Transfer Program is the strategy that best addresses the insurer's principal objectives in manufacturing an equity-based guarantee.

## Part e

QFI's target market are high-net-worth clients, who are interested in, and willing to pay for upside investment potential. Your manager, Joe considers implementing the asset transfer program strategy.

Critique whether Joe's proposal meets the needs of the clients in the target market.

### Explanation

The target clients value the upside investment potential and are willing to pay extra fees for it.

The three metrics used to measure the upside investment potential are:

i) Return and volatility profile

- Higher return relative to realized volatility is preferred
- Volatility management strategies do not alter the overall investment proposition much from a static 100% equity allocation strategy

ii) Equity allocation over time

- Higher allocation in equity has better "upside investment potential"

iii) Cumulative fee paid

- Additional fee paid for the volatility management strategy could reduce account value accumulation or decrease the guaranteed value.

Asset Transfer Program is the most active risk-control strategy among the three, rebalancing with cash based on the in-the-moneyness of the fund.

For i):

  - Asset Transfer Program is expected to have the return and volatility profile changed the most from a static 100% equity allocation fund.
  - VIX-Indexed Fee and Capped volatility fund likely offer a more similar return and volatility profile as a static 100% equity allocation fund.

(The former has 100% allocation in equity, and for the later, rebalancing is only activated when equity volatility exceeds the cap at 60%.)

For ii):

  - Asset Transfer Program is expected to have the lowest equity allocation over time, due to the active risk control.
  - VIX-Indexed Fee is expected to have the highest equity allocation over time.

For iii):

  - VIX-Indexed Fee is the only strategy that would incur extra rider fee.
  - Given the result in b) (volatility spikes up to 60%), the extra rider fee doesn't have material impact to the account value accumulation over the rider term (2 years).
  - The target clients are willing to pay extra fees for the upside potential. Therefore, the fee saving of Asset Transfer Program over VIX-Indexed Fee may not add much value to the target clients.

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023s-q10-6.png)

### Examiner Report

Most candidates could recognize that Asset Transfer Program had the lowest equity allocation over time but failed to assess Joe's proposal based on the other two metrics.
