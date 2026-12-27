---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-c4check
  content_hash: sha256:6b0e0ab575d81937e56fe490ad45b01a82d209a59bbbdbf82605bad45e999ebb
  sources:
    - "Reserve Bank of Australia, RDP 2000-01, section 3, https://www.rba.gov.au/publications/rdp/2000/2000-01/predictions-of-the-efficient-market-hypothesis.html"
    - "Franzoni, Efficient Markets Hypothesis lecture slides (USI, 2026), https://people.lu.usi.ch/franzonf/EMH%202026.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Efficient Market Hypothesis.md
---

An **Efficient Market Hypothesis** (EMH) is the claim that prices already reflect the available information, so an investor can't use that information to earn more than a fair return for the risk taken. A price then changes only on news. News can't be predicted, so price changes can't be either.

The claim has three forms, by how much information is in the price:

| Form | Information already in prices | What can't earn an excess return |
| :--- | :--- | :--- |
| **Weak** | Past prices and trading volumes | Technical analysis, such as buying on chart patterns |
| **Semi-strong** | All public information, including accounts and news | Fundamental analysis of public information |
| **Strong** | All information, public and private | Inside information |

Each form includes the ones above it. If the strong form holds, so do the other two.

> [!idea] The idea
> Investors compete to use new information first, and their trades move the price until little profit is left in it.

> [!example]- Which form of the hypothesis does each of these findings contradict? {Example}
> 1. Shares that rose most in the past six months keep beating the market.
> 2. Shares keep rising for weeks after a company reports a surprisingly high profit.
> 3. Directors earn excess returns by trading before their company's news is published.
>
> > [!answer]-
> > - Finding 1 uses only past prices, so it contradicts the weak form, and with it the other two.
> > - Finding 2 uses public news, so it contradicts the semi-strong and strong forms. It says nothing against the weak form.
> > - Finding 3 uses private information, so it contradicts only the strong form.

## Evidence for each form

A Reserve Bank of Australia survey (2000) sums up the research on shares:

| Form | Evidence for | Evidence against |
| :--- | :--- | :--- |
| Weak | Share prices are close to a random walk. Yesterday's return on a United States index explained only about 12% of the variance of today's | Returns are slightly predictable: momentum in the short run, and weaker signs of reversal over three to five years |
| Semi-strong | Prices move quickly after mergers, stock splits and dividend changes. After fees, active funds on average don't beat the market | Prices adjust slowly to profit surprises, and value shares have done better than average |
| Strong | Professional managers, with all their resources, rarely beat the market for long | Some managers have done consistently better than their peers, though seldom by enough to make up for the average shortfall |

Every test of efficiency is also a test of the model that says what a fair return is. A strategy that beats the [[Capital Asset Pricing Model|CAPM]] may show an inefficient market, or a risk that beta misses. This is the **joint hypothesis problem**.

> [!example]- Does a fund that returned $11\%$ when the market returned $10\%$ contradict the hypothesis? {Example}
> The fund has a beta of $1.4$ and the risk-free rate was $3\%$.
>
> - A fair return for its risk was $3\% + 1.4(10\% - 3\%) = 12.8\%$.
> - The fund earned $1.8$ points less than that, so it is no evidence against the hypothesis.
> - One year of one fund could be luck in any case.

## Market anomalies

A **market anomaly** is a pattern in returns that an efficient market and the usual risk model don't explain.

| Anomaly | Pattern | Possible explanation in terms of risk |
| :--- | :--- | :--- |
| Momentum | Winners of the past 3 to 12 months keep doing better | Hard to explain by risk. Slow reaction to news is one account |
| Value | Shares with a low price relative to earnings, book value or cash flow do better over one to five years | Cheap companies may be riskier, though one study (1994) found their returns no more variable than other shares' |
| Size | Small companies have earned more than large ones | More small companies are in financial distress |
| Long-term reversal | Heavy losers do better over the following years | Losers may have become riskier |
| Profit announcement drift | Prices keep moving in the direction of a surprise for a long period | None widely accepted |

An anomaly may also be a pattern found by searching a lot of data. It may be too small to cover trading costs, or fade once investors know of it. [[Behavioral Finance|Behavioural finance]] explains others by investors' biases and by the limits on those who would trade against them.

> [!example]- Is a strategy that beats a fair return by $1.5\%$ a year worth following? {Example}
> It replaces the whole portfolio twice a year. Each replacement means one sale and one purchase, at a cost of $0.4\%$ each.
>
> - The yearly cost is $2 \times 2 \times 0.4\% = 1.6\%$.
> - After costs it earns $0.1\%$ less than a fair return, so the pattern can persist without offering a profit.

## What it means for an investor

- A broad index fund with low fees is hard to beat.
- The portfolio should still be diversified and matched to the investor's risk, tax position and liabilities.
- A company can't raise its value by changing how it presents information that is already public.

> [!trap] Reading efficiency as correct prices
> The hypothesis says that errors in prices can't be predicted from the information, not that every price turns out right. A share that falls 40% on unexpected news was not shown to be mispriced the day before.
