---
id: "f2gb-an-011"
exam: "Exam F2GB"
topic: "Group Long-Term Disability Termination Study"
learning_objective: "Experience studies and predictive modelling"
difficulty: hard
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Group+Long-Term+Disability+Termination+Study
  - Concepts/Predictive+Analytics
  - Concepts/Credibility
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:f42bfc2c1e902a188dc008e7d693a07d4044c01d5a98114e0beb74c4c7845ff8
  sources:
    - "CIA, group long-term disability termination study, 2009-2015 (219012e), sha256:e273f3a86b3f0dd14059d0af138eb02451c4d11543516c8840db8f5dfcd2e0f0 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=35487&fid=15359"
    - "CIA, predictive analytic models for group disability terminations, May 2019 (219060e), sha256:f8463b029a5b910b200f196746fd57a1834303d015966c2e0750b5c3d075089d — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=35541&fid=15489"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2gb/f2gb-an-011.md
---

The Canadian Institute of Actuaries (CIA) has published a group long-term disability termination study and, from the same data, a predictive model that applies factors to the study's tables.

## Part a (3 points)

Contrast the two on the variables they use, how the effect of a variable is measured, and the work each suits best.

### Explanation

1 point each:

- **Variables.** The study's tables vary by region, gender, age at disability and duration. The model adds six more, such as cause of disability, province and industry.
- **Measurement.** The study also reports one-way ratios of actual to expected, which mix the effect of a variable with everything that goes with it. The model fits its factors together, so each shows its variable's effect with the others held constant.
- **Use.** The tables suit reserves for a broad block whose mix is like the study's. The model suits one policyholder's open claims, or a small block with an unusual mix of causes, provinces or industries.

## Part b (2 points)

A claim has a table termination rate of 2.40% a month. Its model factors are 0.95 for cause, 1.19 for province and 1.04 for industry. The other variables aren't known.

Calculate the model's monthly rate as a percentage to two decimals, and the probability that the claim is still open after six months at that rate.

### Explanation

Unknown variables have a factor of 1:

$$0.0240 \times 0.95 \times 1.19 \times 1.04 = 2.82\%$$

The probability that the claim is still open after six months is $(1 - 0.0282)^6 = 84.2\%$.

## Part c (1.5 points)

The study shows that Alberta claims ended at 120% of the table's rate. An analyst multiplies the rate in part b by 1.20 as well, since the claim is in Alberta. Comment.

### Explanation

- This counts the province twice. The model's factor of 1.19 already covers it.
- The 120% is a one-way ratio, so it also reflects the causes, industries and other features of Alberta claims, which have factors of their own.
- The analyst should use the model's factors with its table, and nothing else.

## Part d (1.5 points)

The model's authors grouped the data so that each category held enough claims to be credible. Explain why, and what an insurer should do if its own claims in one small category look different from the model.

### Explanation

- A factor from few claims is mostly chance, and would change every time the model was refitted. Merging similar categories gives a steadier factor, at the cost of hiding differences within the group.
- The insurer should measure its own actual-to-expected ratio against the model's rates and use it only to the extent of its credibility. With few claims, that means a small adjustment and a note to look again when there are more data.

Source: Canadian Institute of Actuaries, group long-term disability termination study, 2009–2015 ([CIA](https://www.cia-ica.ca/publications/219012e/)); Canadian Institute of Actuaries, predictive analytic models for group disability terminations, May 2019 ([CIA](https://www.cia-ica.ca/publications/219060e/)). The claim and its factors are invented.
