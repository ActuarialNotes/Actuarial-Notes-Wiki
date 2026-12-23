---
id: "f3pc-an-034"
exam: "Exam F3PC"
topic: "Stochastic Model"
learning_objective: "Economic capital modelling and aggregation of risks"
difficulty: medium
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Stochastic+Model
  - Concepts/Model+Risk
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-chk-pc-new3
  content_hash: sha256:e340de86ef8d4dd4ccf0bf402e929adde4199443c0835210e34f1456d320d75f
  sources:
    - "CIA, Use of Models educational note (Jan 2017), section 4.6, pp. 16-17, sha256:45c5af8ea1cbe24ccff430365d8aa14be1b6d5be22be10744566267af0b5abb9 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=35195&fid=14694"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3pc/f3pc-an-034.md
---

An insurer's new stochastic model of economic capital runs 5,000 scenarios. The chief actuary says: "We ran it twice and got $\$212$ million and $\$219$ million for the average of the worst 1% of results. It must contain an error. In any case, we have checked it by reading all of the output."

## Part a (3 points)

Respond to the claim that two different answers show an error.

### Explanation

Different answers are expected. The average of the worst 1% rests on only 50 of the 5,000 scenarios, so it is an estimate with its own variance. Two runs with different random seeds will usually differ. Neither is the true answer, and both are equally valid. More scenarios would bring the runs closer, although the difference would not vanish.

The same seed run twice with different answers would point to an error.

## Part b (4 points)

Nobody can usefully read 5,000 scenarios. Describe four checks that would give better assurance.

### Explanation

Any four:

- Review the input distributions: trend, mean, skewness and tails.
- Review the correlations between inputs, including whether they are stronger in the tail. Property and casualty lines are more closely linked in a catastrophe than in an average year.
- Work through a few chosen scenarios by hand, such as a middle case and a high-inflation case.
- Check that those scenarios fall where they should in the distribution of results.
- Look at the 50 worst scenarios, since they decide the answer, and ask whether their causes make sense.
- Compare the distribution of results with past experience.

Source: CIA, *Use of Models* educational note (January 2017), section 4.6.
