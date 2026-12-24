---
id: "f3gb-an-002"
exam: "Exam F3GB"
topic: "Cross-Experience Rating"
learning_objective: "Reserving and claim liabilities"
difficulty: medium
type: free-entry
bloom: apply
wiki_link:
  - Concepts/Cross-Experience+Rating
  - Concepts/Interest-Crediting+Rate
  - Concepts/Claims+Fluctuation+Reserve
answer: "130.8"
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3gb
  content_hash: sha256:92cd4de920fb0a594620ec3405389500bddfbf9f989c4f2c1bae2dd9f04efa55
  sources:
    - "CIA, Valuation of Group Life and Health Policy Liabilities (Document 226088, September 2026), sections 4.3, 7.5.2.4 and 8.6, sha256:5fc19535ac3d2a9a1c870886388c66b9cd3139dc5e435c13f7eff91f95467725 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=837429&fid=837430"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3gb/f3gb-an-002.md
---

A group's life, long-term disability (LTD) and health benefits are cross-rated under one refund agreement. For the year, in \$000:

- Before interest, premium less incurred claims less retention is $+120$ for life, $-90$ for LTD and $+60$ for health. The LTD claims already include the interest needed on the LTD reserve.
- The insurer credits 3.2% on the average funds held. These are an LTD reserve of 4,000 and a claims fluctuation reserve of 400.
- Any surplus first raises the claims fluctuation reserve to its target of 500. The rest is refunded.

Calculate the refund, in \$000, to one decimal place.

## Explanation

Combine the benefits first, because the agreement refunds only the combined surplus.

- The balance before interest is ${}120 - 90 + 60 = 90$.
- The interest credited is ${}0.032 \times (4{,}000 + 400) = 140.8$.
- The combined surplus is ${}90 + 140.8 = 230.8$.
- The claims fluctuation reserve takes ${}500 - 400 = 100$.

$$
230.8 - 100 = 130.8
$$

The refund is **\$130,800**.

**Common wrong entries**

- **220.8** leaves out the LTD deficit, as if each benefit were rated alone.
- **230.8** forgets to fill the claims fluctuation reserve first.
- **2.8** credits interest on the claims fluctuation reserve only. The agreement credits the LTD reserve as well.

Source: CIA, [*Valuation of Group Life and Health Policy Liabilities*](https://www.cia-ica.ca/publications/226088e/) (Document 226088, September 2026), sections 4.3, 7.5.2.4 and 8.6. The figures are the solution's own.
