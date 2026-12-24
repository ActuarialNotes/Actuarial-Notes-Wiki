---
id: "inv201-qfiqf-2021f-q12"
exam: "Exam INV-201"
originally_exam: "Exam QFIQF"
topic: "Static Hedging"
learning_objective: "Applications and Risks of Derivatives"
difficulty: hard
type: multi-part
year: 2021
session: Fall
wiki_link:
  - Concepts/Static+Hedging
  - Concepts/Option+Greeks
  - Concepts/Volatility+Smile
  - Concepts/Strangle
  - Concepts/Exotic+Option
  - Concepts/Butterfly+Spread
  - Concepts/Equity+Risk
points: 0
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:55361463290b489fc07913aea9a129d8d37bb547329626957ff8d2374cfbf2c9
  sources:
    - "SOA INV 201 curated past questions, Fall 2021, Question 12, PDF pp. 54-58, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf"
    - "SOA INV 201 curated past solutions, Fall 2021, Question 12, PDF pp. 116-125, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-inv-201/inv201-qfiqf-2021f-q12.md
---

For an exotic option E with the following payoff:

- m (S – 150)+ 50, if S > 150
- 2 (S – 100)+ 50, if S &lt; 100
- 50, otherwise,

where S is an underlying equity with no dividend; m is constant.

## Part a

(i) Sketch the payoff graph for option E using m = 2 .

(ii) Build a static hedging strategy with vanilla options to hedge the equity risk.

### Explanation

![Exhibit, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021f-q12-1.png)

ii) m \*(S – 150)+50, if 150 &lt; S ;

0 , otherwise

= m\* Max [ S – 150, 0 ] + [50 | 150 &lt; S]

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021f-q12-2.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021f-q12-3.png)

### Examiner Report

Candidates did okay for this question. Most candidates were able to sketch the payoff and identify the embedded vanilla options. However, some candidates failed to recognize that the long position in call was subjected to equity risk. Some candidates were also confused about static hedging strategy with option vs. dynamic hedging with underlying assets, or failed to use the opposite position to hedge the portfolio.

## Part b

(i) Define the following Greeks: Delta, Gamma, Vega, and Theta.

(ii) Sketch Delta graph for option E using m = 2 and justify your answers. (Hint: Build from vanilla options.)

(iii) Determine which figure corresponds to Gamma, Vega, and Theta, respectively.

![Exhibit, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021f-q12-4.png)

![Exhibit, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021f-q12-5.png)

![Exhibit, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021f-q12-6.png)

### Explanation

(i)

| Delta | change in option price with relatively small changes in | price of underlying asset |
|---|---|---|
| Vega | change in option price with relatively small changes in | volatility |
| Theta | change in option price with relatively small changes in | passage of time. |
| Gamma | change in Delta with relatively small changes in | price of underlying asset |

(ii)

![Exhibit, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021f-q12-7.png)

- Delta grades from 0 (out of the money) to +1 (in the money)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021f-q12-8.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021f-q12-9.png)

> [!note] Editor's note
> In part (ii), the last two points are for one option, not two. Option E with $m = 2$ is two calls less two puts, so its delta tends to 2 at both ends. Between them it falls to about 1.3, as the chart shows.

### Examiner Report

Candidates did well for the part b(i).

For b(ii), most candidates knew that delta has to be positive (/ negative) for long position in call (/put). However, some didn't demonstrate their knowledge on how delta would behave when approaching the strike price, or got confused with the sign. In addition, some candidates didn't provide justification to support their answer, in that case, only partial credit is given.

For b(iii), most candidates were able to identify the chart for theta and knew the sign for theta to be opposite from gamma and Vega. However, most candidates failed to recognize that gamma spikes up at ATM and Vega diminishes as time approaches the maturity date, and use it to differentiate the chart or use these as support for the graphs they identified as either gamma or Vega.

## Part c

Your coworker proposes to trade on the convexity of volatility skew with option E.

(i) Explain what the volatility skew is.

(ii) List three reasons why the volatility skew exists.

(iii) Explain why option E is not the suitable vehicle to trade on convexity of volatility skew.

### Explanation

(i)

Volatility skew is a form of volatility smile, describing the relationship between implied volatilities (BSM) and strikes, where that downside strikes have greater implied volatility than upside strikes. The graph of implied volatility vs. strike price is thus showing a skew type of shape

Reason to have volatility skew:

- Demand component. Investors who own equities may want to hedge against large losses, and willing to pay extra (/risk premium) for the protections/ insurance against the risks of extrem events.
- Risk premium to comensate option sellers for the negative vega convexity that they take on from selling the out of the money options. ie. When the levels of volaitlity increases, the trader's negative vega position also increases. Seller than need to buy at higher volatility to rebalance, which cost more.
- Out of the money options are likely less liquid than at/in the money options, and thus harder to hedge.
- The risk of the price of the underlying asset having sudden/immediate jump is much larger for a deeply out of the money option than what a seller would take with an at the money options.

(ii) Option E takes long vega position at strike price of \$150, and short vega position at \$100, which is equivalent to a risk reversal strategy. With all others being equal, traders can benefit from any increase in the implied volatility at the strike price of \$150 relative to the strike price of \$100.

To trade on volatiltiy convexity, traders need to long vega at OTM strikes on both sides, and short vega near the ATM strike (butterfly strategy), to benefit from the change in implied volatility becoming more (less) at OTM strike than ATM strike.

Option E is a vehicle to trade on the steepness/flateness of volatility skew, but not convexity.

### Examiner Report

Most candidates could explain what volatility skew is and identify the high demand for OTM put against downside risks is one of the key drivers for volatility skew. However, most candidates failed to identify the other drivers.

For part ii), only some of candidates were able to identify that option E was equivalent to risk reversal with cash position, and was unsuitable to trade on convexity of volatility skew.

## Part d

You are given the following for vanilla options on non-dividend paying stock.

| Underlying S | 100 | 100 | 100 | 100 |
|---|---|---|---|---|
| Strike K | 50 | 100 | 150 | 200 |

![Table, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021f-q12-10.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021f-q12-11.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021f-q12-12.png)

### Explanation

To trade on the convexity of volatility skew and benefit from increase in convexity, option E\* needs to long Vega at the OTM strike and short/neutralize Vega near the ATM strike.

Option E\* consists of

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021f-q12-13.png)

### Examiner Report

Many candidates didn't attempt the question, but for those who attempted the question, most knew to set k\* = 50 to build a butterfly strategy, and tried to find m to achieve Vega-neutral.

Most candidates assumed that m= 2 for part d), which is incorrect, but majority of the credit was still given if candidates performed the rest of the calculations correctly.

For candidates who didn't provide proper justification to support their answer, partial credit was given.

## Part e

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021f-q12-14.png)

### Explanation

(i)

Option E\*= 3 \* C(150) +3 \* P (50) – 2 \* P(100) – 2 \* C(100)

The inital price of Option E\*:

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021f-q12-15.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021f-q12-16.png)

> [!note] Editor's note
> After the fall to 80, the values of $N(d_1)$ and $N(d_2)$ for the 50 strike don't match the volatility of 27.7% given for it. With $d_1$ = 1.23 and $d_2$ = 0.61 they are 0.891 and 0.729. The put is then worth about 3.50, not 6.69, and the gain is about 10.9, not 20.5. Option E* still gains.

### Examiner Report

Most candidates didn't attempt the question, but for those who did, most knew that the gain for option E\* should be calculated by reflecting the stock price change, and comment on the effectiveness of the option taking position on volatility convexity.
