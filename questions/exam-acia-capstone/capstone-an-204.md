---
id: "capstone-an-204"
exam: "Exam ACIA-CAPSTONE"
topic: "Taxation of Investments"
learning_objective: "A3. Business, economics, and finance"
difficulty: hard
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Taxation+of+Investments
  - Concepts/Corporate+Taxation
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-cap-c3b
  content_hash: sha256:edd3066ed688093b6ab87f5b8d783f88360cb6e9ec19a27a0d80b150fe62287b
  sources:
    - "Canada Revenue Agency, T4012 T2 Corporation Income Tax Guide, ch. 3, section 112 dividends (read for this vault's Taxation of Investments page) — https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4012/t2-corporation-income-tax-guide-chapter-3-page-3-t2-return.html"
    - "PwC Tax Summaries, Canada: Income determination, dividend income and capital gains, sha256:96637b579ffd6c6ea2b145524cdd52ef563b7bb8ace83918d55b40cb77ac2b9a (read for this vault's Taxation of Investments page) — https://taxsummaries.pwc.com/canada/corporate/income-determination"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-204.md
---

Three investors can each choose one of three Canadian investments of equal risk for a year.

| Investment | Return before tax | Form of the return |
| :--- | ---: | :--- |
| Bond | 5.0% | Interest |
| Preferred shares | 4.2% | Dividends from a Canadian company |
| Growth shares | 4.6% | A capital gain, realized at the end of the year |

- The pension fund pays no tax on its investments.
- The public company, a manufacturer, pays tax at 26.5% and deducts dividends from Canadian companies in full.
- The individual pays 40% on interest and 24% on these dividends, after the dividend tax credit.

Half of a capital gain is taxed.

## Part a (4 points)

Calculate the after-tax return on each investment for the company and the individual.

### Explanation

| Investment | Company | Individual |
| :--- | ---: | ---: |
| Bond | 5.0 × 0.735 = 3.68% | 5.0 × 0.60 = 3.00% |
| Preferred shares | 4.20% | 4.2 × 0.76 = 3.19% |
| Growth shares | 4.6 × (1 - 0.5 × 0.265) = 3.99% | 4.6 × (1 - 0.5 × 0.40) = 3.68% |

## Part b (2 points)

State which investment each of the three should choose, and explain why the choices differ.

### Explanation

- The **pension fund** chooses the bond, at 5.0%. It pays no tax, so the highest return before tax is also the highest after tax.
- The **company** chooses the preferred shares, at 4.20%. The dividend was paid out of profit already taxed in the company that paid it, so the law lets the receiving company deduct it.
- The **individual** chooses the growth shares, at 3.68%, because only half of the gain is taxed.

The investments are the same. The after-tax ranking depends on the investor and on the form of the return.

## Part c (2 points)

The manager of the pension fund says a preferred share is a good holding for the fund because dividends are "tax-efficient". Assess the statement.

### Explanation

The statement is wrong for this fund. The advantage of a dividend belongs to a taxable holder, who can deduct it or claim a credit. Taxable investors accept a lower yield for that advantage, which is why the preferred share yields 4.2% against 5.0% on the bond at equal risk. The fund would give up 0.8 percentage points a year for a tax benefit it can't use. The share could still have a place for another reason, such as diversification.

Source: Canada Revenue Agency, [T4012 T2 Corporation Income Tax Guide, ch. 3, section 112 dividends](https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4012/t2-corporation-income-tax-guide-chapter-3-page-3-t2-return.html); PwC Tax Summaries, [Canada: Income determination, dividend income and capital gains](https://taxsummaries.pwc.com/canada/corporate/income-determination); Actuarial Notes, *Taxation of Investments*. The yields and the individual's rates are invented for the question.
