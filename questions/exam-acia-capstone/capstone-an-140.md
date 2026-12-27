---
id: "capstone-an-140"
exam: "Exam ACIA-CAPSTONE"
topic: "Pro Rata Reinsurance"
learning_objective: "A4. Actuarial mathematics"
difficulty: medium
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Pro+Rata+Reinsurance
  - Concepts/Excess+of+Loss
  - Concepts/Types+of+Reinsurance
points: 8
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:a61c70f5c48440514afd1807945119be985430fdb9771cd2b3a842a0845f2532
  sources:
    - "Actuarial Community, Loss Data Analytics, section 10.4, sha256:0dcbdf4bb875807b9db33d06cff8a94770a74a940f660a89de13116ee829ed13 — https://openacttexts.github.io/Loss-Data-Analytics/ChapPortMgt.html"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-140.md
---

A small insurer writes home and small-business property policies. Its premium is growing by 30% a year and is straining its capital. Insured values run from \$200,000 to \$5 million. It is considering a 40% quota share, a surplus share, and an excess of loss treaty.

## Part a (2 points)

Under the 40% quota share, the insurer writes premium of \$50 million with a loss ratio of 65%. The reinsurer pays a ceding commission of 30% on the premium ceded. Calculate the net amount the insurer pays the reinsurer over the year, after losses recovered, in millions of dollars to one decimal place.

### Answer

1.0

### Explanation

- Premium ceded is ${}0.40 \times 50 = 20$.
- The commission returned is ${}0.30 \times 20 = 6$.
- Losses recovered are ${}0.40 \times 0.65 \times 50 = 13$.
- The net cost is ${}20 - 6 - 13 = 1.0$.

## Part b (6 points)

Compare the three treaties for this insurer, and recommend one or a combination.

### Explanation

**Sample answer**

- *Quota share.* The reinsurer takes 40% of all premium and losses, so the insurer needs less capital for its growth, and the commission helps with the cost of new business. The insurer gives up 40% of the profit on small, safe policies too. A single large loss is still 60% its own.
- *Surplus share.* The share ceded rises with the insured value, so the insurer keeps all of the small policies and evens out the large ones. It gives less capital relief if most policies are small, and it takes more work, since each policy has its own share.
- *Excess of loss.* The reinsurer pays only the part of a loss above the retention. It protects best against large losses and keeps most of the premium with the insurer. For that reason it does the least for the strain of growth.
- *Recommendation.* The main problem is capital, so the quota share is the core of the programme. Add excess of loss cover on the retained part, because a \$5 million loss would still cost the insurer \$3 million. A surplus share is a reasonable alternative if the large policies are the main concern.
- Review the quota share each year, since its cost in lost profit grows once capital is no longer short.

Source: Actuarial Community, [*Loss Data Analytics*](https://openacttexts.github.io/Loss-Data-Analytics/ChapPortMgt.html), section 10.4, on reinsurance. The figures and the recommendation are the solution's own.
