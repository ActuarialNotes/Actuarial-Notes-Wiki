---
id: "f3ila-an-012"
exam: "Exam F3ILA"
topic: "Risk Taxonomies"
learning_objective: "Risk categories and risk identification"
difficulty: medium
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Risk+Taxonomies
  - Concepts/Risk
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3ila
  content_hash: sha256:5ad87a00edd482eeaf2278555fbfdcc0c4fb2e4550e7b7f02f220e58e916cd4a
  sources:
    - "SOA, Actuarial Glossary (2022), Risk; Uncertainty, sha256:9e6976838bc6d827be402fba326a3f977bc566bc5700470e9208ec59a93bf953 — https://www.soa.org/4a537f/globalassets/assets/files/edu/actuarial-glossary.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3ila/f3ila-an-012.md
---

A life insurer's manual uses *risk* for outcomes whose probabilities can be estimated from data, and *uncertainty* for those whose probabilities can't.

## Part a (3 points)

Classify each exposure under the manual's terms, with a reason.

1. The number of deaths next year among 500,000 policyholders whose mortality has been studied for 30 years.
2. The lapse rate in year 20 of a product first sold two years ago.
3. The effect on claims of a disease that doesn't exist yet.

### Explanation

- **1: risk.** Long experience on a large group gives a usable probability for each number of deaths.
- **2: mostly uncertainty.** No policy has reached year 20. Data on similar products helps, so a judgment can be made, but it isn't a probability read from data.
- **3: uncertainty.** Neither the chance of the event nor its effect can be estimated from data.

A given exposure can also move from one class to the other as experience builds up.

## Part b (3 points)

A data centre failure stops the insurer from processing surrenders for a week. Newspapers report it, and many clients leave. Explain how the event could be placed in three different categories of a risk taxonomy.

### Explanation

- **Operational risk**, by cause: a system failed.
- **Reputational risk**, by the way the loss spread: clients lost confidence after the reports.
- **Insurance risk (lapse)** or **liquidity risk**, by effect: policies ended early, and cash had to be paid.

## Part c (2 points)

Recommend a rule for the insurer's taxonomy that avoids counting this event three times.

### Explanation

Classify each event **by its cause**, and record the other categories as effects of it. The data centre failure is then one operational event, with lost clients and cash paid as consequences. One owner is responsible for it.

Classifying by effect can also be defended, if it is applied to every event. The rule has to be written down so that business units don't choose differently.

Source: SOA, *Actuarial Glossary*, entries "Risk" and "Uncertainty". The manual's wording and the classification are the question's own.
