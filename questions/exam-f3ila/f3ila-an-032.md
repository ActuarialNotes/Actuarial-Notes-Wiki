---
id: "f3ila-an-032"
exam: "Exam F3ILA"
topic: "Rating Agency"
learning_objective: "Risk measurement and assessment"
difficulty: medium
type: multiple-choice
bloom: apply
wiki_link:
  - Concepts/Rating+Agency
answer: "C"
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3ila
  content_hash: sha256:35f5d02a3a947160aa8ae97e5756d3cb59d2df98e1d4a74d804fff247cc22361
  sources:
    - "AM Best, Understanding BCAR for US Property/Casualty Insurers (June 2026), Exhibit B.8, sha256:afebcec925e92aa7fde31a7afe71637a5d517d663c4c5337d000346cf718133e — https://www3.ambest.com/ambv/ratingmethodology/OpenPDF.aspx?rc=197686"
    - "AM Best, Life/Health Benchmarking (2024), p.6, the same scale for life and health insurers, sha256:d2acbf889dd6fac4c9651f745c3a6d72e3d86c96a1c813880314b65812bf80e9 — https://na-admin.eventscloud.com/file_uploads/bba6761bd1bb9b6c3f1baceb020aca31_2024-LifeHealthBenchmarking.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3ila/f3ila-an-032.md
---

AM Best's capital adequacy ratio is

$$\text{BCAR} = \frac{\text{Available capital} - \text{Net required capital}}{\text{Available capital}} \times 100$$

It is calculated at several confidence levels. Part of the assessment scale is:

| Assessment | BCAR |
| :--- | :--- |
| Strongest | above 25 at the 99.6% level |
| Very strong | above 10 and up to 25 at the 99.6% level |
| Strong | above 0 at the 99.5% level, and 10 or less at the 99.6% level |
| Adequate | above 0 at the 99% level, and 0 or less at the 99.5% level |

An insurer has available capital of \$500 million. Its net required capital is \$420 million at the 99% level, \$450 million at the 99.5% level and \$460 million at the 99.6% level.

What is its assessment?

- A) Strongest
- B) Very strong
- C) Strong
- D) Adequate

## Explanation

- At 99.6%: ${}(500 - 460)/500 \times 100 = 8$.
- At 99.5%: ${}(500 - 450)/500 \times 100 = 10$.

The score at 99.6% is 10 or less, and the score at 99.5% is above 0. The answer is **C**. The assessment is one factor in AM Best's view of balance sheet strength, and it isn't a rating by itself.

Source: AM Best, *Understanding BCAR for US Property/Casualty Insurers* (June 2026), Exhibit B.8 and the BCAR formula; AM Best, *Life/Health Benchmarking* (2024), page 6, which gives the same scale for life and health insurers.

**Why not the others**

- **A** — Needs more than 25 at the 99.6% level. The score there is 8.
- **B** — Needs more than 10 at the 99.6% level. The 10 is the score at the 99.5% level.
- **D** — Applies when capital falls short at the 99.5% level. Here it exceeds the requirement.
