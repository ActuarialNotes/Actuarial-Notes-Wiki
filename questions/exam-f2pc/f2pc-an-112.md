---
id: "f2pc-an-112"
exam: "Exam F2PC"
topic: "Homogeneity"
learning_objective: "Data"
difficulty: medium
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Homogeneity
  - Concepts/Credibility
points: 5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-chk-pc-new2
  content_hash: sha256:c71fbf2943daa5ba1191fdd8421d53e62e11e3e2bad22448db731782be110ad0
  sources:
    - "Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS), pp. 4-5, 29-31 and 39-42, sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2pc/f2pc-an-112.md
---

A Canadian insurer has always estimated its unpaid automobile liability claims with one triangle that combines personal and commercial vehicles. Commercial business has been growing quickly.

| | Personal | Commercial |
| --- | ---: | ---: |
| Reported claims at 12 months, past accident years (average) | \$90 million | \$10 million |
| Reported claims at 12 months, accident year 2025 | \$80 million | \$40 million |
| Development factor, 12 months to ultimate | 1.40 | 2.20 |

Each type's own development has been stable.

## Part a (2 points)

Estimate the ultimate claims of accident year 2025 with the combined triangle, assuming that its factor reflects the past mix. Then estimate them separately, and compare.

### Explanation

The combined factor is ${}(90 \times 1.40 + 10 \times 2.20)/100 = 1.48$.

- Combined: ${}(80 + 40) \times 1.48 =$ **\$177.6 million**.
- Separate: ${}80 \times 1.40 + 40 \times 2.20 = 112.0 + 88.0 =$ **\$200.0 million**.

The combined estimate is **\$22.4 million, or 11%, too low**. The past factor gives commercial vehicles a weight of 10%, but they are a third of the 2025 reported claims.

## Part b (1.5 points)

The commercial triangle has only a few hundred claims a year, and its age-to-age factors vary widely. Explain the conflict this creates, and suggest one way to manage it.

### Explanation

**Sample answer.** Splitting the data makes each group more alike, so its past development is a better guide to its future. It also leaves fewer claims in each group, and the commercial factors may then reflect chance. The actuary has to balance homogeneity against the credibility of the data.

One of these would help:

- Select commercial factors by credibility weighting the insurer's own factors with an industry benchmark.
- Use an expected claims method or Bornhuetter-Ferguson for the recent commercial years, so that the estimate depends less on the factors.
- Average the commercial factors over more years, after checking that nothing has changed in that time.

Returning to the combined triangle isn't a good answer while the mix is still changing.

## Part c (1.5 points)

A colleague wants to go further and split accident benefits into medical, disability income, death and funeral benefits, with a triangle for each. Explain when a split like this is not worth making.

### Explanation

**Sample answer.** The benefits do behave differently. Funeral claims are reported and paid quickly, while medical claims can last for years. That alone doesn't justify a separate triangle.

The split isn't worth making if the smaller groups have too few claims for a reliable pattern. It is also not worth the time if a small benefit is a stable share of the total, because the combined pattern then already reflects it. Funeral benefits are often both small and stable.

If a benefit's share starts to change, as in part a, the question should be asked again.

This follows Friedland, *Estimating Unpaid Claims Using Basic Techniques*, pp. 29–31.
