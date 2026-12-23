---
id: "ret201-retrpirm-2023s-q4"
exam: "Exam RET-201"
originally_exam: "Exam RETRPIRM"
topic: "Asset-Liability Management"
learning_objective: "Retirement Plan Investment and Risk Management"
difficulty: hard
type: multi-part
year: 2023
session: Spring
wiki_link:
  - Concepts/Asset-Liability+Management
  - Concepts/Investment+Strategy
  - Concepts/Pension+Risk+Transfer
  - Concepts/Market+Risk
  - Concepts/Plan+Sponsor+Risk
points: 9
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:e800fcfcb18151ca3b97c724e20fea5f35cff647fb6ca250e8fc56b5a42fc271
  sources:
    - "Exam RET 201 curated past exam questions, pp. 114-115, sha256:a2c68b75d7785854b2169e6910a364fad4fb2a155087e89f60bf6a492b77ebf8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-201-questions.pdf"
    - "Exam RET 201 curated past exam solutions, pp. 200-205, sha256:09544e5a92b574dd9e42834a6eb1a2efff883a9aa14a655b2621453b4436bb46 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-solutions.pdf"
    - "Exam RET 201 curated past exam workbook, tab RPIRM-Spring23-Q4, sha256:411dc08ecbc2d59120e6f492a54092f7eb1a8436029234458c8395a128c731a0 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-excel.xlsx"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-ret-201/ret201-retrpirm-2023s-q4.md
---

You are given the following about Company ABC's frozen defined benefit pension plan:

| | Active members | Terminated vested members | Retired members | Total |
|---|---|---|---|---|
| Number | 1,500 | 1,000 | 5,000 | 7,500 |
| Plan termination liabilities | \$30,000,000 | \$10,000,000 | \$150,000,000 | \$190,000,000 |
| Liability duration (years) | 20 | 18 | 12 | |

You are also given:

| Fixed income assets | \$80,000,000 |
|---|---|
| Equity assets | \$100,000,000 |
| Hedge ratio | 43% |
| Duration of fixed income assets | 14 |

Company ABC's CFO is considering the following de-risking options:

(i) Adopting a glide path that will have an allocation of 100% in liability-hedging assets when the plan is 100% funded on a termination basis.

(ii) Purchasing an annuity buy-out for retired members and keeping the current asset allocation for the remaining assets.

(iii) Purchasing an annuity buy-in for retired members and adopting a glide path for the remaining assets that will have an allocation of 100% in liability-hedging assets when the plan is 100% funded on a termination basis.

Compare and contrast how the following economic event would have affected the three de-risking options:

- A 200-basis point increase in interest rates; and
- A 25% drop in equity markets.

### Explanation

(i) Adoption of glide path with 100% liability-hedging allocation at 100% funded status.

The plan is not currently 100% funded before the event, so there is no immediate impact on asset allocation.

From the question data provided:

Initial Funded Status = 180M / 190M = 95%

Post-event liability:

| Active: | 20,833,333 |
|---|---|
| TV: | 7,181,844 |
| Retiree: | 119,579,082 |
| Total: | 147,594,259 |

Sample liability adjustment (shown for Active): 30M \* [(1+(20yrs/100))^(-2% \* 100)]

Post-event assets:

Fixed Income: 61,557,402 = 80M \* [(1+(14yrs/100))^(-2% \* 100)]

Equity Assets: 75,000,000 = 100M \* 75%

**Total: 136,557,402**

**New Funded Ratio = 136,557,402 / 147,594,259 = 92.5%**

Plan liability duration post-event =

% Active liab. x Active duration ((20.8m/147.6m) \* 20) + % TV liab. x TV duration ((7.2m/147.6m) \* 18) + % Retiree liab. x Retiree duration ((119.6m/147.6m) \* 12) = 13.42 years

Plan's Hedge Ratio post-event:

[61,557,402 \* 14yrs] / [147,594,259 \* 13.42yrs] = 44%

Contribution required to terminate OR funded status deficit:

New Liab. – New Assets = 147.6m – 136.6m = 11.0m

- Although the 200 bps increase in interest rates has a large decreasing effect on liabilities, the corresponding decrease in fixed income assets combined with the negative equity market shock results in an overall 2.5% funded status decrease and minimal impact on hedge ratio. This means that the plan does not reach the 100% funded threshold needed for the fixed income allocation to move fully to liability-hedging assets
- Should the sponsor wish to contribute additional funds to reach 100% funded status and be fully-funded on a termination basis, the deficit has now increased by 1m from 10m to 11m. Alternatively, the plan could consider re-risking slightly to improve upside outcomes, although the plan is already heavily allocated to equities compared to many plans in a similar funded status position
- Had the 200bps interest rate increase been the only impact, the plan would have experienced a significant improvement in funded status and would have reached the 100% trigger on the glide path. However, the current approach is very risky because, had only the equity shock occurred, the plan would have experienced a very large decrease in funded status that may trigger regulatory required contributions and/or other unwanted events

(ii) Retiree buy-out prior to market event

The buy-out will completely remove all 150m of Retiree liability from the plan. Because the liabilities are stated on a termination basis, we can assume that 150m in assets will also be removed from the plan

Post buy-out liability (before market event):

| Active: | 30,000,000 |
|---|---|
| TV: | 10,000,000 |
| Retiree: | 0 |
| Total: | 40,000,000 |

Liability duration post buy-out (before market event):

% Active liab. x Active duration ((30m/40m) \* 20) + % TV liab. x TV duration ((10m/40m) \* 18) + % Retiree liab. x Retiree duration (0) = 19.5 years

Post buy-out assets (before market event):

180m total assets – 150m buy-out assets = 30m in assets remaining in the plan. Assuming assets are taken pro-rata, this leaves 30m/180m = 16.7% of each asset type

Fixed Income: 13,333,333

Equity Assets: 16,666,667

**Total: 30,000,000**

Liability post market event:

40m \* [(1+(19.5yrs/100))^(-2% \* 100)] = 28,015,178

Post market event assets:

Fixed Income: 10,259,567

Equity Assets: 12,500,000

**Total: 22,759,567**

**New Funded Ratio = 22,759,567 / 28,015,178 = 81.2%**

Contribution required to terminate OR funded status deficit:

New Liab. – New Assets = 28.0m – 22.7m = 5.3m

- Because the buy-out decreased the dollar value of liability that was sensitive to interest rates during the market event, the contribution required to terminate the plan after the market event is lower than the contribution required in scenario (i)
- Because the plan liability duration after the buy-out is significantly higher than the duration of the original plan (due to the lower duration retirees being settled with the insurance company), the interest rate impact from the market event decreases the liability sufficiently to offset the market event impact on fixed income assets AND equities. Thus the plan funded status improves from 75% post buy-out to 81% post buy-out and market event (unlike scenario 1 where the market event decreased funded status)
- The plan sponsor will now need to consider how to manage funded status going forward given the percentage drop from 95% (before all events) to 81%. The sponsor may wish to make the relatively smaller (5.3m) contribution needed to terminate the plan, or, may need to evaluate whether the equity allocation and risk profile is appropriate to achieve the ongoing goals of the plan and satisfy any regulatory requirements

(iii) Retiree buy-in prior to market event + glide path

Unlike a buy-out, the retiree liability will remain in the plan, however, any change in the liability value will be fully protected by the annuity contract. The plan will still consider the buy-in annuity "asset value" as part of plan assets, however, the plan will no longer control the investment of those assets.

Post buy-in liability (before market event):

| Active: | 30,000,000 |
|---|---|
| TV: | 10,000,000 |
| Retiree: | 150,000,000 |
| Total: | 190,000,000 |

Liability duration post buy-in (before market event):

% Active liab. x Active duration ((30m/180m) \* 20) + % TV liab. x TV duration ((10m/180m) \* 18) + % Retiree liab. x Retiree duration ((150m/180m) \* 12) = 13.6 years

Post buy-in assets (before market event):

Similar to part (ii), the non buy-in assets will be 30m, split between fixed income and equities.

Fixed Income: 13,333,333

Equity Assets: 16,666,667

Buy-in Asset: 150,000,000

**Total: 180,000,000**

Liability post market event:

None of the liability characteristics have changed relative to part (i) because the retiree liability has remained in the plan, so the calculation is the same

| Active: | 20,833,333 |
|---|---|
| TV: | 7,181,844 |
| Retiree: | 119,579,082 |
| Total: | 147,594,259 |

Post market event assets:

The Fixed Income and Equity assets move the same way they moved in part (ii) as they have the same starting values as part (ii). The buy-in asset will always be equal to the retiree liability.

Fixed Income: 10,259,567

Equity Assets: 12,500,000

Buy-in Asset: 119,579,082 (equal to retiree liability)

**Total: 142,338,649**

**New Funded Ratio = 142,338,649 / 147,594,259 = 96.4%**

Contribution required to terminate OR funded status deficit:

New Liab. – New Assets = 147.6m – 142.3m = 5.3m

- With the retiree liability fully protected by the annuity contract, the dollar value of funded status at-risk from the market impact is significantly decreased. Thus the funded status remains fairly steady after the market event (moving from 95% to 96.4%) and the 100% glide path trigger is not reached
- Due to the buy-in asset having a duration equal to the Retiree liability, the effective asset duration is significantly increased, and the corresponding hedge ratio would also be higher. This explains why the buy-in approach provides the best percentage funded status outcome (which may be helpful from a regulatory perspective). However, it is important to note that the \$ funded status after the market event is the same after the buy-in as it was under the retiree buy-out, and thus the sponsor's decision around ongoing asset & liability management is very similar to the decision in part (ii)
- Unlike a buy-out, liabilities covered through a buy-in are still subject to PBGC premiums, which is why many sponsors prefer a buy-out approach

### Examiner Report

This question was intended to test candidates' understanding of how various de-risking opportunities might affect a DB plan under a significant market shock. The expectation was that candidates would consider both the interest rate increase and 25% equity shock together as a single market event. However, many candidates misunderstood the wording of the question and considered the events separately.

Because the wording of the question was determined to be slightly ambiguous, it was possible to achieve full credit for the question regardless of whether candidates considered the two events together or separately. What was most important was that candidates understood how each of the de-risking options would affect the plan's response to a change in interest rates and a change in equity markets (whether considered together or separately).

The distribution of scores for this question skewed slightly lower than some other questions, primarily due to a lack of sufficiently detailed responses. Given that this question was worth 9 of the 40 total exam points, candidates would have been expected to provide quite a bit of qualitative and quantitative detail within their response. However, many responses tended to be on the shorter side and lacked appropriately detailed calculations.

Finally, the graders noted that many candidates used a simplified arithmetic methodology for duration adjustment, rather than the more standard geometric adjustment. While full credit was provided for both approaches, it is generally preferred that candidates use the geometric approach for exam questions.

Although the question asks candidates to "compare and contrast," there were a significant number of comparison permutations if candidates misinterpreted the question (and considered the interest rate and equity shocks separately). Credit was therefore provided for appropriate qualitative analysis regardless of whether the answer was presented in a "compare and contrast" format.
