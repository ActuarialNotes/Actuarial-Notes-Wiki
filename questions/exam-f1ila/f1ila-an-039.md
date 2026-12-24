---
id: "f1ila-an-039"
exam: "Exam F1ILA"
topic: "Key Financial Measures"
learning_objective: "Financial management"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Key+Financial+Measures
  - Concepts/Financial+Statements
  - Concepts/Contractual+Service+Margin
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f2ila
  content_hash: sha256:1d8878b1abbe03c2dee02574faad976a11e0d8e4c083f677e13bf96c3a1d6bff
  sources:
    - "IFRS 17 Insurance Contracts as adopted by Commission Regulation (EU) 2021/2036, paragraphs 44, 80, 82, 101 and 104, sha256:c3fd00c0bff726d1886fffc0404815217cba23a84d155d681cfbf9fa631ec315 — https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:32021R2036"
    - "OSFI, Life Insurance Capital Adequacy Test (2025), chapter 2, section 2.1.1 (contractual service margins added to Tier 1), sha256:df03bcf3ac581595dce86499ca26d62ebb68b9527aeeae915d1eedff72658c41 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-2-available-capital"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1ila/f1ila-an-039.md
---

A Canadian life insurer reports under IFRS 17. Its chief executive says: "The insurance service result rose from \$190 million to a record. This was our strongest year." The figures for the year, in \$ millions, are:

| Income statement | |
| :--- | ---: |
| Insurance revenue | 1,240 |
| Insurance service expenses | 980 |
| Net expenses from reinsurance contracts held | 45 |
| Net investment income | 610 |
| Net insurance finance expenses | 520 |
| Other expenses | 110 |
| Income tax | 45 |

| Contractual service margin (CSM) in the notes | |
| :--- | ---: |
| Opening balance | 1,900 |
| New contracts | 160 |
| Interest | 45 |
| Changes in estimates | (95) |
| Released to profit | (210) |

Opening equity was 1,420. Other comprehensive income was a loss of 10, and dividends of 60 were paid. No shares were issued.

## Part a (2 points)

Calculate the return on average equity, as a percentage to one decimal place.

### Answer
10.3

### Explanation

- The insurance service result is ${}1{,}240 - 980 - 45 = 215$.
- The net investment result is ${}610 - 520 = 90$.
- Net income is ${}215 + 90 - 110 - 45 = 150$.
- Closing equity is ${}1{,}420 + 150 - 10 - 60 = 1{,}500$, so average equity is 1,460.

$$\frac{150}{1{,}460} = 10.3\%$$

## Part b (2 points)

Calculate the closing CSM, and the CSM from new contracts as a percentage of the CSM released.

### Explanation

The closing CSM is ${}1{,}900 + 160 + 45 - 95 - 210 = 1{,}800$.

The ratio is ${}160/210 = 76\%$. New contracts replaced about three quarters of the profit that was released.

## Part c (4 points)

Evaluate the chief executive's statement. Refer to where each figure appears in the statements and to the insurer's financial strength.

### Explanation

Points to make:

- The insurance service result did rise, by ${}215 - 190 = 25$, or 13%. One earlier year can't show that it is a record.
- The CSM released, 210, is nearly all of it. That profit comes mostly from contracts sold in earlier years.
- The estimates got worse by 95. This lowered the CSM, which is a liability shown in the notes, and hardly touched this year's profit.
- The CSM fell by 100, or 5%, so there is less profit to release later.
- Equity rose by 80 and the CSM fell by 100. LICAT counts both in Tier 1 capital, so the base of capital is slightly smaller.

**Sample answer.** The result did rise, but the figures don't support the rest of the statement. Calling it a record needs the results of more than one earlier year. The income statement shows an insurance service result of 215, up 13%, and a return on equity of 10.3%. The notes show a weaker year. Of the 215, 210 is CSM released, which was mostly earned by past sales. New contracts added only 160, and estimates of future cash flows worsened by 95. That loss isn't in this year's profit, because it reduced the CSM. It will appear as lower releases in the years to come.

The CSM fell from 1,900 to 1,800. Equity plus the CSM went from 3,320 to 3,300, although the insurer earned 150. Under LICAT the CSM counts as Tier 1 capital, so before other adjustments the insurer's capital is slightly lower than a year ago.

I would ask which assumptions changed and whether they will change again, why new contracts add less than is released, and how the LICAT ratios moved. A fair statement would be that current profit was higher while the store of future profit shrank.

Source: IFRS 17, paragraphs 44, 80, 82, 101 and 104, as adopted in [Commission Regulation (EU) 2021/2036](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32021R2036); OSFI, *Life Insurance Capital Adequacy Test (2025)*, [chapter 2](https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-2-available-capital). The figures are the question's own.
