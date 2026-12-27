---
id: "f3pc-an-033"
exam: "Exam F3PC"
topic: "Stochastic Model"
learning_objective: "Economic capital modelling and aggregation of risks"
difficulty: medium
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Stochastic+Model
  - Concepts/Simulation+Modeling
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-chk-pc-new3
  content_hash: sha256:21026cba345220ec19ba43b1a71b259a63ffe42a625a17734c3f767476d212d0
  sources:
    - "CIA, Use of Models educational note (Jan 2017), section 4.6, sha256:45c5af8ea1cbe24ccff430365d8aa14be1b6d5be22be10744566267af0b5abb9 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=35195&fid=14694"
    - "CAS, Overview of Enterprise Risk Management (2003), p. 22, sha256:f433c8300785640b2f4fd168d3b38878d1bfbc9b9f8f74c08e43de8e98982efd — https://www.casact.org/pubs/forum/03sforum/03sf099.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3pc/f3pc-an-033.md
---

A stop-loss treaty pays the part of an insurer's annual losses above $\$70$ million, up to a maximum of $\$20$ million. A model produces ten equally likely annual losses, in $\$$ millions:

40, 45, 50, 55, 58, 62, 66, 72, 85, 107

## Part a (2 points)

Calculate the expected recovery from a deterministic run at the mean loss, and from the ten outcomes.

### Explanation

- **Deterministic:** the mean loss is $640/10 = \$64$ million. It is below $\$70$ million, so the recovery is **zero**.
- **Stochastic:** the recoveries are 2 (from 72), 15 (from 85) and 20 (from 107, at the maximum), and zero for the rest. The mean is $37/10 = \mathbf{\$3.7}$ **million**.

## Part b (2 points)

Explain why the two answers differ.

### Explanation

The recovery is not proportional to the loss. It is zero below $\$70$ million, rises to $\$20$ million and then stops. Losses below the mean cannot make up for the recoveries on losses above it. The recovery at the average loss is therefore different from the average recovery, and only a model that lets the loss vary can find the second.

## Part c (3 points)

The ten recoveries have a standard deviation of $\$7.39$ million. Calculate the number of runs needed for a standard error of $\$0.1$ million, and state one kind of error that extra runs would not reduce.

### Explanation

$$\frac{7.39}{\sqrt{n}} = 0.1 \quad\Rightarrow\quad n = 73.9^2 \approx \mathbf{5{,}460}$$

Extra runs reduce sampling error only. They do not reduce **model or parameter error**, such as a loss distribution whose tail is too light or a missing correlation between lines.
