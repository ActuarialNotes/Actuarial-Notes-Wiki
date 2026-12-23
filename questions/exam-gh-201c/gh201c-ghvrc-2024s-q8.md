---
id: "gh201c-ghvrc-2024s-q8"
exam: "Exam GH-201C"
originally_exam: "Exam GHVRC"
topic: "Key Financial Measures"
learning_objective: "Financial Statements"
difficulty: hard
type: multi-part
year: 2024
session: Spring
wiki_link:
  - Concepts/Key+Financial+Measures
  - Concepts/Regulatory+Capital
  - Concepts/Long-Term+Insurance+Coverage
  - Concepts/IFRS
points: 11
verification:
  status: stale
  confidence: null
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:1488ba50d86005a35aa63fa7ae4eb3b2b3dbee57931e7ed83c459543ccd3f4b9
  sources:
    - "SOA Exam GH 201-C curated past questions, GH VRC, Spring 2024, Q8, pp. 78-79, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf"
    - "SOA Exam GH 201-C curated past solutions, GH VRC, Spring 2024, Q8, pp. 146-150, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf"
    - "SOA Exam GH 201-C curated workbook, tabs GH VRC Spring 24 #8, GH VRC Spring 24 #8 SOLUTION, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx"
    - "OSFI, Life Insurance Capital Adequacy Test 2025, sections 1.1, 6.4 and 6.6, sha256:4953dacbdecc6e2b248447bfe65ebfef59788988c6cb02f905f12eabebd459f5 — https://www.osfi-bsif.gc.ca/sites/default/files/documents/2025-licat-guideline-ligne-directrice-tsav-en.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-gh-201c/gh201c-ghvrc-2024s-q8.md
---

You are the actuary at XYZ responsible for the valuation of Life Insurance Capital Adequacy Test (LICAT).

You are given the following information on a closed block of Group Long-Term Disability (LTD) policies as of December 31, 20X1:

| Item | Value |
|---|---|
| Number of disabled lives in the closed block | 100, all age 45 |
| Best estimate probability of claim termination | 1% per month, no morbidity improvement |
| Monthly benefit | \$2,000 per month, up to age 65. Payable at the end of the month. No indexation and no offset |
| Maintenance expenses | \$75 per month, increasing 0.2% per month |
| Spot discount rate | 5.30% |

The SOA's workbook for this question is [here](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx), tab *GH VRC Spring 24 #8*.

## Part a (2 points)

(i) List and describe the risk components that are considered when calculating the morbidity risk.

(ii) Explain how the risk components in (i) apply to your block of business.

### Explanation

(i)

- Level Risk – misestimation of the level of Best Estimate Assumptions.
- Trend Risk – misestimation of the future trend of Best Estimate Assumptions.
- Volatility Risk – due to random fluctuations. The volatility risk component is calculated as a one-time shock to first-year incidence rates for all active lives that are exposed to morbidity risk.
- Catastrophic Risk – due to a one-time, large-scale event. The catastrophe risk component is calculated as a one-time shock to first year incidence rates for all active lives that are exposed to morbidity risk.

(ii)

- Level Risk – For disabled lives, the shock for level risk is a permanent decrease in Best Estimate Assumptions for the morbidity termination rate at each age.
- Trend Risk – In this case, an assumption for morbidity improvement is not used, therefore the risk charge for trend risk is zero.
- Volatility Risk – In this case, there is no volatility risk since there are no active lives
- Catastrophic Risk – In this case, there is no catastrophic risk since there are no active lives.

### Examiner Report

The question was asking candidates understanding of the LICAT and its components. It also tested candidates' knowledge on IFRS17, more specifically the Risk Adjustment. Most candidate did not perform well on this question. Most candidate successfully answer part (a). Some candidates have successfully calculated the morbidity risk and expense risk, while others demonstrated some understanding but were not able to accurately provide full answers.

Only a few candidates demonstrated understanding of the difference between IFRS4 and IFRS17 on part (c) and few candidates could provide a correct answer for part (d).

Successful candidates provided descriptions for all four risks.

Successful candidates demonstrated their understanding about risks associated with the closed block of disability benefit where only the level risk was applicable in this case.

## Part b (4 points)

Calculate the value of total components for the following risks in LICAT as of December 31, 20X1:

(i) Morbidity risk

(ii) Expense risk

State any assumptions and show your work.

### Explanation

(i) Morbidity risk

- Level risk: a 25% decrease in the termination rate, from 1% to 0.75% per month. The present value of benefits for one life rises from \$133,923.12 to \$158,215.85, a difference of \$24,292.73.
- Volatility risk = 0 and catastrophe risk = 0, since both are one-time shocks to first-year incidence for active lives.
- Trend risk = 0, because no morbidity improvement is used.
- Morbidity risk for 100 lives = **\$2,429,272.69**

(ii) Expense risk

- Expenses rise by 20% in the first year and 10% after it. The present value for one life rises from \$5,721.63 to \$6,376.92.
- Expense risk for 100 lives = **\$65,529.26**

The SOA's full working is in [its workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx), tab *GH VRC Spring 24 #8 SOLUTION*.

### Examiner Report

Some candidates were able to correctly calculate the risks while others demonstrated some understanding but failed to provide full answer. A few candidates failed to notice the benefit are monthly and mistakenly applied annualized calculation. Partial points were given for these candidates.

## Part c (4 points)

Under IFRS 4, you selected a margin for the termination rates that is within the range recommended from the CIA Standard of Practice. Your boss has asked if you could use the same margin for the risk adjustment for non-financial risk under IFRS 17.

(i) Describe the requirements for selecting Provisions for Adverse Deviation (PfADs) under IFRS 4.

(ii) Describe the requirements to determine the risk adjustment for non-financial risk under IFRS 17.

(iii) Describe the considerations for using PfADs to determine the risk adjustment for non-financial risk.

### Explanation

(i)

- Measurement objective: Amount required to provide for the impact of uncertainty.
- Scope: Pfads covers Financial and non-financial risks.
- Method: Assumptions that are more conservative than best estimate (often MfADs). Margin approach is often used.
- Diversification benefit: Reflected due to requirement that assumptions/liabilities be appropriate in aggregate. In practice, often given no explicit consideration or considered only within a line of business.

(ii)

- Measurement objective: Compensation required by entity to bear uncertainty.
- Scope: Non-financial risk only, no asset related MfADs, such as asset default, investment expenses or reinvestment risk (C3).
- Method: various at entity discretion. Cost of capital, percentile or margin approach can be used.
- Diversification benefit: Reflected, based on diversification that the entity considers when setting compensation requirements. Diversification between financial risks and non-financial risks ignored. Entity's view of diversification may be different than diversification reflected in PfADs.

(iii)

- Is the current level of PfAD consistent with the compensation the entity requires for bearing uncertainty? If using CIA PfADs to determine the IFRS 17 risk adjustment for non-financial risk, adjustment would be needed if the entity-specific view of the compensation required to bear uncertainty is different from that of typical Canadian entities.
- Are the diversification benefits included in current PfADs consistent with those that would be reflected in IFRS 17? If using CIA PfADs to determine the IFRS 17 risk adjustment for non-financial risk, adjustment might be needed to achieve the objectives of IFRS 17.
- How would the confidence inherent in the current PfADs be determined? IFRS 17 requires disclosure of the confidence level of the risk adjustment for non-financial risk.
- IFRS 17 requires reinsurance contracts held to be measured as separate contracts. How would the PfAD appropriate to the net liability be split between the direct and ceded contracts? Under current CIA requirements for life, the PfADs for non-economic assumptions are set at a level appropriate for the liability net of reinsurance, and there is no requirement to split them between the direct contract and the reinsurance ceded contract.
- Are any adjustments needed for pass-through features? In IFRS 17, to the extent that the compensation an entity requires takes account of the existence of the pass-through features. Therefore, if using CIA PfADs to determine the IFRS 17 risk adjustment for non-financial risk, adjustment would be required if the entity ignores (some or all) pass-through features in determining the compensation it requires for bearing uncertainty.

### Examiner Report

On part (i), successful candidate demonstrated their understanding of Pfads from the following four perspectives: objective, scope, method and diversification benefit.

On part (ii), successful candidate demonstrated their understanding of RA from the following four perspectives: objective, scope, method and diversification benefit.

On part (iii), successful candidate demonstrated their understanding of the consideration for using Pfads to RA. Keywords are highlighted. If a candidate listed the questions, as illustrated below, but did not provide discussion, full marks were provided.

## Part d (1 point)

Explain how the selected risk adjustment for non-financial risk will impact your LICAT ratio.

### Explanation

- The Risk Adjustment has no impact on the LICAT ratio.

![Exhibit, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gh201c-ghvrc-2024s-q8-1.png)

- The amount of the Surplus Allowance used in the calculation of the Total and Core Ratios is equal to the risk adjustment. Although the risk adjustment increases liabilities and therefore decreases available capital, the surplus allowance (risk adjustment) is added back so there is no impact on the numerator.
- The Base Solvency Buffer is calculated using best estimate assumptions (no risk adjustment) so there is no impact on the denominator.

> [!note] Editor's note
> The risk adjustment has no effect on the Total Ratio only. The Core Ratio adds back 70% of the surplus allowance, so a larger risk adjustment lowers it.

### Examiner Report

None of the candidate was able to demonstrate that risk adjustment will not impact the final LICAT ratio. Partial marks were provided if they wrote something related to the points listed below.
