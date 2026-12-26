---
id: "f2ila-an-002"
exam: "Exam F2ILA"
topic: "Homogeneity"
learning_objective: "Data"
difficulty: medium
type: multiple-select
bloom: analyze
wiki_link:
  - Concepts/Homogeneity
  - Concepts/Data+Quality
answer: "A, C"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f2ila
  content_hash: sha256:ae01781bda40f6aba0e14e4ecdf4de9e99e69a02977cffb3e4ebe9b2a345d65b
  sources:
    - "CIA Standards of Practice, April 2026, subsection 1440, sha256:cc9fedc79c4d758a081d75d157071edef0b26dbcdc7968fe12b7700179344a6c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=713004&fid=713005"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2ila/f2ila-an-002.md
---

Your company has bought a block of term policies. You plan to combine its claims with your own to set a mortality assumption for a new product sold to healthy adults. Which findings are reasons to analyze the two blocks separately, or to adjust the data first? Select every option that applies.

- A) The bought block's non-smoker class accepts applicants who stopped smoking 12 months ago, and yours requires 36 months
- B) The two blocks have different numbers of policies in force
- C) The bought block records face amount net of reinsurance, and yours records the full amount
- D) In the same class and policy year, the number of deaths differs a little between the blocks
- E) The bought block has more policies in Ontario, where both blocks show the same mortality as elsewhere

## Explanation

The answer is **A and C**.

**A** gives one label to two groups with different expected mortality. Recent quitters raise the bought block's non-smoker rates, so the class isn't homogeneous across the blocks.

**C** makes the exposure inconsistent. A study by amount would understate the exposure of the bought block, so the amounts have to be put on one basis first.

**B** affects how much weight each block carries. A small block can be combined with a large one when their expected mortality is alike.

**D** is what chance produces. Homogeneity is about expected mortality, and groups with the same expected mortality still have different numbers of deaths.

**E** is a difference that doesn't affect mortality in this data, so splitting by it would only make each group smaller.

Source: Actuarial Notes, *Homogeneity*; Canadian Institute of Actuaries, *Standards of Practice*, subsection 1440, https://www.cia-ica.ca/publications/226011e/
