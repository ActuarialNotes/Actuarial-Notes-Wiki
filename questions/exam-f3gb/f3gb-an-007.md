---
id: "f3gb-an-007"
exam: "Exam F3GB"
topic: "Group Long-Term Disability Termination Study"
learning_objective: "Reserving and claim liabilities"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Group+Long-Term+Disability+Termination+Study
  - Concepts/Disabled+Life+Reserve
  - Concepts/Reserve
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3gb
  content_hash: sha256:2588db0ab0c6fd75ccfa7237a976b0779c6bf8300fcedf2914a50e76f9815851
  sources:
    - "CIA, Group Long-term Disability Termination Study (Document 219012, January 2019), p. 45, sha256:e273f3a86b3f0dd14059d0af138eb02451c4d11543516c8840db8f5dfcd2e0f0 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=35487&fid=15359"
    - "CIA, Valuation of Group Life and Health Policy Liabilities (Document 226088, September 2026), section 7.1.1, sha256:5fc19535ac3d2a9a1c870886388c66b9cd3139dc5e435c13f7eff91f95467725 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=837429&fid=837430"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3gb/f3gb-an-007.md
---

An insurer compares its long-term disability terminations over the past three years with those expected from the Canadian Institute of Actuaries' (CIA) 2009 to 2015 termination tables. The study also gives an actual-to-expected ratio for each cause of disability across the industry. The tables don't vary by cause.

| Cause | Insurer's actual terminations | Expected from the CIA tables | Industry ratio by cause |
| :--- | ---: | ---: | ---: |
| Mental disorders | 420 | 410 | 100% |
| Musculoskeletal | 297 | 330 | 91% |
| Cancer | 192 | 150 | 122% |
| Nervous system | 41 | 80 | 53% |

## Part a (1 point)

Calculate the insurer's overall actual-to-expected ratio, as a percentage to one decimal place.

### Answer

97.9%

### Explanation

$$
\frac{420 + 297 + 192 + 41}{410 + 330 + 150 + 80} = \frac{950}{970} = 97.9\%
$$

## Part b (2 points)

Recalculate the ratio after allowing for the insurer's mix of causes.

### Answer

101.5%

### Explanation

Multiply the terminations expected from the tables by the industry ratio for the cause:

- Mental disorders: ${}410 \times 1.00 = 410.0$
- Musculoskeletal: ${}330 \times 0.91 = 300.3$
- Cancer: ${}150 \times 1.22 = 183.0$
- Nervous system: ${}80 \times 0.53 = 42.4$

The adjusted expected number is 935.7, and the ratio is ${}950/935.7 = 101.5\%$.

## Part c (3 points)

A manager proposes to lower all the table's termination rates by 2% for the disabled life reserve, "because our claims end more slowly than the industry's". Evaluate the proposal. Say what it would do to the reserve, and what you would do instead.

### Explanation

**Sample answer**

**Effect.** Lower termination rates keep claims open longer in the projection, so the reserve would rise for every claim.

**The reason given isn't supported.** The insurer's claims end at about the industry's speed once cause is allowed for (Part b). The overall ratio is below 100% because the insurer has many musculoskeletal and nervous system claims, which end slowly for everyone.

**One factor for every claim is a poor fit.** It would raise the reserve on cancer claims, which end faster than the tables, and would not raise it nearly enough on nervous system claims, which end at about half the table rate.

**What I would do instead**

1. Vary termination rates by cause, using the industry's ratios by cause as a starting point.
2. Give the insurer's own experience a weight that depends on its volume. The nervous system ratio rests on only 41 terminations.
3. Check the same ratios by duration, since a cause can end fast early and slowly later.
4. Ask whether the reserve is meant for this mix. If the mix is stable the total reserve may change little, but the amount for each group will change, and that matters for refund accounting.

**What earns credit:** the direction of the reserve; using Part b to show that mix explains the ratio; a remedy by cause; a point on credibility or duration.

Source: CIA, [*Group Long-term Disability Termination Study*](https://www.cia-ica.ca/publications/219012e/) (Document 219012, January 2019), p. 45, total terminations by cause of disability. CIA, [*Valuation of Group Life and Health Policy Liabilities*](https://www.cia-ica.ca/publications/226088e/) (Document 226088, September 2026), section 7.1.1. The insurer's figures are the question's own.
