---
id: "f2ila-an-004"
exam: "Exam F2ILA"
topic: "Claims Handling"
learning_objective: "Design and purpose of various product types, benefits, and features"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Claims+Handling
  - Concepts/Morbidity
  - Concepts/Rider
points: 5
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f2ila
  content_hash: sha256:5e0dc8cdd518b568860315fc41f4cc5f4eabbe57a4fe5312f68df83d73817b47
  sources:
    - "OSFI, Life Insurance Capital Adequacy Test 2025, Chapter 6, section 6.4, sha256:e41dfd08dce971d8cb540756a5e2099672f2dd601d7cf7dd8a37c3fbcf3ad528 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-6-insurance-risk"
    - "CIA educational note IFRS 17 Estimates of Future Cash Flows for Life and Health Insurance Contracts, section 3.3, sha256:9af25558fd2726ad60a7bb8b974296bab1e5b00e2eb7c2e878e167b189ee949b — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=36059&fid=16611"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2ila/f2ila-an-004.md
---

A waiver of premium rider waives an annual premium of \$2,400 while the insured is totally disabled. Pricing assumed an incidence of 3.0 per 1,000 lives a year and a value of 5.5 for a benefit of 1 a year paid during disability.

The marketing department wants to widen the definition of total disability, from being unable to work in any suitable occupation to being unable to work in one's own occupation. The actuary expects incidence to rise by 20%, and the value of a benefit of 1 a year to rise to 6.6.

## Part a (1 point)

Calculate the expected claim cost per policy for one year of cover under the wider definition, in dollars to two decimal places.

### Answer

57.02

### Explanation

Incidence becomes ${}0.0030 \times 1.20 = 0.0036$, so the claim cost is

$$0.0036 \times 2{,}400 \times 6.6 = \$57.02$$

The priced cost was ${}0.0030 \times 2{,}400 \times 5.5 = \$39.60$. The cost rises by 44%, because incidence and the length of claims each add 20%.

## Part b (2 points)

Explain why the wider definition lengthens claims as well as adding to their number.

### Explanation

Points to make:

- Under the narrower definition a claim ends when the insured can do another suitable job.
- Under the wider one it goes on until the insured can return to the same job, or dies.

**Sample answer.** More people qualify, because someone who can't do their own job may still be able to do another. Claims also end later. Under the old definition the benefit stops when the insured is able to do any suitable work. Under the new one it continues until the insured can go back to the job they had. Fewer claims end in each period, so the average claim is longer.

## Part c (2 points)

The claims manager says that the department can hold the cost at \$39.60 by looking harder at each claim. Evaluate this.

### Explanation

Points to make:

- Claims staff apply the definition in the contract. They can't refuse a claim that meets it.
- Good claims work can lower the cost through early contact, help with returning to work, and regular evidence of continuing disability.
- The saving needs evidence before it goes into the price.

**Sample answer.** I would not price on this basis. A claim that meets the policy's definition has to be paid, and refusing valid claims breaks the contract and invites complaints. Claims work can still make a real difference. Early contact and rehabilitation can shorten claims, and regular medical evidence ends those that no longer qualify. The department would have to remove about 31% of the new cost to return to \$39.60. I would price at \$57.02 and lower the assumption later if the experience supports it.

Source: Actuarial Notes, *Morbidity*, *Rider* and *Claims Handling*.
