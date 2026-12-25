---
id: "cas6u-an-074"
exam: "Exam 6U"
topic: "Reinsurance Strategy"
learning_objective: "Reinsurance Accounting Principles"
difficulty: hard
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Reinsurance+Strategy
  - Concepts/Quota+Share
  - Concepts/IRIS+Ratios
points: 4.5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-6u-2012fb
  content_hash: sha256:30b585657f1ad10440531eb0c59eaff4a4b676b4e6e92fcc1a9d4fcdd86be5e6
  sources:
    - "Cedar and Thompson, Reinsurance Accounting and Strategy for the Actuary (CAS, 2020), sections 3 and 5, sha256:97c981bafe132e26ee5647f37d6a2e3a10ee95251c4deaa17dbe26abbe63f88f — https://www.casact.org/sites/default/files/2021-03/6U_Cedar.pdf"
    - "NAIC, IRIS Ratios Manual, 2025 Edition, Ratio 4, sha256:cc671d43a356fea8e40c3b339891ad923a82f569848b69e569cae2694f0beeec — https://content.naic.org/sites/default/files/publications-iris-manual-2025.pdf"
    - "Odomirok et al., Financial Reporting Through the Lens of a Property/Casualty Actuary (CAS, 2020), surplus aid, PDF pp. 141 and 435; ceding commission, PDF p. 317; ceded DAC under GAAP, PDF p. 318, sha256:d35e87ed0e674d7e0d52b225dcc1683f6553073e1c89f106f05f5cb80cea8aa7 — https://www.casact.org/sites/default/files/2021-03/6C_CAS_Financial_Reporting.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-6u/cas6u-an-074.md
---

Redwood Casualty is growing faster than its capital. At December 31:

- Statutory surplus is \$120 million.
- Net written premium is \$400 million a year, with no reinsurance in place.
- Unearned premium is \$200 million.
- Acquisition costs are 30% of premium, and the expected loss and LAE ratio is 64%.

Management wants premium to surplus of no more than 2.0. An unaffiliated reinsurer offers a quota share of any size on the in-force unearned premium and on next year's writings, with a 28% ceding commission. Ignore tax and growth in premium.

## Part a (2 points)

Calculate the smallest quota share percentage that meets management's target, measuring surplus just after the cession of the unearned premium.

### Explanation

**Sample answer**

Let $p$ be the share ceded. The commission is below the acquisition cost, so all of it goes to statutory surplus at once.

- Surplus after the cession is ${}120 + 0.28 \times 200p = 120 + 56p$.
- Net written premium is ${}400(1 - p)$.

$$400(1 - p) \le 2.0\,(120 + 56p)$$

$$160 \le 512p$$

The smallest share is ${}160/512$, or **31.25%**.

Check: net written premium is \$275.0 million, and surplus is \$137.5 million, a ratio of 2.00.

## Part b (1 point)

Calculate the expected underwriting profit that Redwood gives up in the next year under this quota share.

### Explanation

**Sample answer**

Ceded premium is ${}0.3125 \times 400 = \$125$ million. The reinsurer pays 64% in losses and 28% in commission, and expects to keep the rest:

$$125 \times (1 - 0.64 - 0.28) = \$10 \text{ million}$$

## Part c (1.5 points)

A director says the treaty "has made us \$17.5 million stronger". Evaluate the statement.

### Explanation

**Sample answer**

The \$17.5 million is the commission on the ceded unearned premium, ${}0.28 \times 62.5$. The statement gives it too much weight.

- It is an effect of statutory accounting. Statutory rules expense acquisition costs when premium is written, and the commission refunds part of that expense. GAAP defers those costs instead, as an asset shown net of the ceded part.
- It is a matter of timing. The commission would otherwise have been earned as the premium was earned.
- Regulators look for it. IRIS ratio 4 compares surplus aid with surplus. Here it is ${}17.5/137.5 = 12.7\%$, inside the usual limit of 15%, but close to it.

The treaty does transfer part of the risk on the ceded business, and it lowers net leverage. That is what Redwood buys with the expected \$10 million a year.

Source: Cedar and Thompson, [Reinsurance Accounting and Strategy for the Actuary](https://www.casact.org/sites/default/files/2021-03/6U_Cedar.pdf) (2020), sections 3 and 5; CAS, [Financial Reporting Through the Lens of a Property/Casualty Actuary](https://www.casact.org/sites/default/files/2021-03/6C_CAS_Financial_Reporting.pdf) (Odomirok, 5th ed.), pages 140, 316 and 317; NAIC, [IRIS Ratios Manual](https://content.naic.org/sites/default/files/publications-iris-manual-2025.pdf) (2025), Ratio 4. The insurer is invented.
