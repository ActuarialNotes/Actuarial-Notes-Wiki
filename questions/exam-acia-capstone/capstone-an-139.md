---
id: "capstone-an-139"
exam: "Exam ACIA-CAPSTONE"
topic: "Pro Rata Reinsurance"
learning_objective: "A4. Actuarial mathematics"
difficulty: medium
type: fill-in
bloom: apply
wiki_link:
  - Concepts/Pro+Rata+Reinsurance
answer: "0|90000|562500"
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:c9ef501dc86fc87edc0fb9b5c2b5ed6893ec8a1956e874f20404f85c3e3b040b
  sources:
    - "Actuarial Community, Loss Data Analytics, section 10.4.3.1, sha256:0dcbdf4bb875807b9db33d06cff8a94770a74a940f660a89de13116ee829ed13 — https://openacttexts.github.io/Loss-Data-Analytics/ChapPortMgt.html"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-139.md
---

An insurer has a surplus share treaty with a retained line of \$200,000 and capacity for 5 lines.

| Property | Insured value | Loss |
| --- | ---: | ---: |
| K | \$150,000 | \$60,000 |
| L | \$800,000 | \$120,000 |
| M | \$1,600,000 | \$900,000 |

In dollars, the reinsurer pays {{1}} of the loss on K, {{2}} of the loss on L and {{3}} of the loss on M.

## Explanation

The treaty can take up to ${}5 \times 200{,}000 = 1{,}000{,}000$ of insured value on one property.

- **K** is below the retained line, so nothing is ceded and the reinsurer pays **\$0**.
- **L** cedes ${}600{,}000/800{,}000 = 75\%$. The reinsurer pays ${}0.75 \times 120{,}000 =$ **\$90,000**. It pays even though the loss is below the retained line.
- **M** would cede ${}1{,}400{,}000$, but the capacity is ${}1{,}000{,}000$, so the share is ${}1{,}000{,}000/1{,}600{,}000 = 62.5\%$. The reinsurer pays ${}0.625 \times 900{,}000 =$ **\$562,500**.

**Common mistakes**

- Paying nothing on L because the loss is below \$200,000 treats the retained line as an excess of loss retention.
- Ceding 87.5% of M, for \$787,500, leaves out the capacity.

Source: Actuarial Community, [*Loss Data Analytics*](https://openacttexts.github.io/Loss-Data-Analytics/ChapPortMgt.html), section 10.4.3.1, on surplus share treaties.
