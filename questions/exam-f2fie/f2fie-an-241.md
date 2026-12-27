---
id: "f2fie-an-241"
exam: "Exam F2FIE"
topic: "Contingent Convertible"
learning_objective: "Alternative assets"
difficulty: medium
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Contingent+Convertible
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f2fie-b
  content_hash: sha256:35303fe1b84286a1ffa86ba94111cbd6f8dcdb957b26d2c522c5b2dda9de7c22
  sources:
    - "OSFI, Capital Adequacy Requirements (2026), Chapter 2, section 2.2, sha256:e24001f602ec986996c166440436560b6acceac8e3f04bdb1671a965fbf490f3 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/capital-adequacy-requirements-car-2026-chapter-2-definition-capital"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2fie/f2fie-an-241.md
---

An insurer holds \$5 million face value of a bank's contingent convertible notes. When the regulator declares that the bank isn't viable, the notes convert to common shares at the higher of the market price and a floor of \$7.50.

## Part a (3 points)

The trigger is met with the shares at \$3.30. Calculate the number of shares the insurer receives and the percentage of face value it loses.

### Answer

About 666,667 shares, a loss of 56%

### Explanation

- The conversion price is the floor, \$7.50, because it is above \$3.30.
- Shares: ${}5{,}000{,}000/7.50 = 666{,}667$
- Value: ${}666{,}667 \times 3.30 = \$2.2$ million, a loss of ${}1 - 2.2/5 = 56\%$

## Part b (2 points)

Explain who would bear the loss if there were no floor, and why the floor is in the terms.

### Explanation

**Sample answer**

Without a floor the insurer would receive about 1.52 million shares worth \$5 million at the market price. The old shareholders would bear the loss, because their share of the bank would shrink.

A floor limits how many shares can be issued. Without it a falling price would mean more and more new shares, which would push the price down further. The limit also makes the holders of the notes share the loss.

**What earns credit:** dilution of the old shareholders, and a limit on the number of shares.

## Part c (2 points)

The insurer's risk report puts the notes in the bank's subordinated debt category, "ranking ahead of common shares". Evaluate this treatment.

### Explanation

**Sample answer**

It is right until the trigger is met. After conversion the insurer is a common shareholder, and the notes' ranking no longer helps it. The trigger is met only when the bank is close to failing, so the ranking disappears in the case where it would matter.

The report should show the loss on conversion as a stress, and add the notes to the insurer's exposure to that bank's shares.

**What earns credit:** the loss of ranking on conversion, and a better way of reporting the risk.

Source: OSFI, [*Capital Adequacy Requirements (2026), Chapter 2 – Definition of Capital*](https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/capital-adequacy-requirements-car-2026-chapter-2-definition-capital), section 2.2, on conversion terms and limits. The figures are the solution's own.
