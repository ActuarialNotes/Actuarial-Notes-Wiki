---
id: "f3ret-an-026"
exam: "Exam F3RET"
topic: "Plausible Adverse Scenario"
learning_objective: "Mathematics of financial risks"
difficulty: hard
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Plausible+Adverse+Scenario
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3ret
  content_hash: sha256:62642e8630aafe429f621e533fd62795148068b3b65a4ee004f60f95ab10df25
  sources:
    - "CIA, Standards of Practice (April 2026), paragraphs 3260.10-3260.13, sha256:cc9fedc79c4d758a081d75d157071edef0b26dbcdc7968fe12b7700179344a6c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=713004&fid=713005"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3ret/f3ret-an-026.md
---

A multi-employer plan receives contributions fixed at \$3.20 for each hour worked. Members are expected to work 10 million hours a year. Benefits earned each year cost \$1.90 for each hour. The plan has a going concern deficit of \$100 million, and the contributions left over pay it down. The interest rate is 5%, and payments are made at the end of each year.

The actuary includes a plausible adverse scenario in which hours fall to 8 million a year.

## Part a (1.5 points)

Calculate the amount available each year to pay down the deficit, before and in the scenario.

### Explanation

Each hour leaves ${}3.20 - 1.90 = \$1.30$.

- Expected: ${}1.30 \times 10 = \$13.0$ million a year
- Scenario: ${}1.30 \times 8 = \$10.4$ million a year

## Part b (2 points)

Calculate the number of years needed to pay off the deficit in the scenario, to one decimal place.

### Answer

13.4

### Explanation

The payments have a present value of 100 when ${}10.4 \times \dfrac{1 - 1.05^{-n}}{0.05} = 100$, so

$$n = \frac{-\ln(1 - 100 \times 0.05/10.4)}{\ln 1.05} = \mathbf{13.4}$$

With 10 million hours it is 10.0 years. A 20% fall in hours adds more than a third to the time, because interest on the deficit doesn't fall with the hours.

## Part c (2.5 points)

Explain why the Canadian standards name this risk for this kind of plan, and why the actuary would also want an asset scenario. Say what the scenario doesn't do.

### Explanation

Points to make:

- When contributions are fixed, no employer makes up a shortfall. Fewer hours mean less money to pay for a deficit from the past.
- The standards list a lower contribution base for plans with fixed contributions, with lower interest rates, a fall in assets and longer lives.
- A recession can cut hours and asset values together.

**Sample answer.** In this plan, the contribution per hour can't rise when hours fall, so the benefits are at risk. A single-employer sponsor would pay more. That is why the standards name the contribution base for plans with fixed contributions. I would also show a fall in assets, and the two together, because a downturn in the industry would bring both. The scenario has no stated probability. It doesn't change the funding recommended in the report, and it isn't a forecast of hours.

Source: Actuarial Notes, *Plausible Adverse Scenario*; Canadian Institute of Actuaries, *Standards of Practice*, paragraphs 3260.10 to 3260.13, https://www.cia-ica.ca/publications/226011e/
