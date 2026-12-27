---
id: "f2gb-an-023"
exam: "Exam F2GB"
topic: "Predictive Analytics"
learning_objective: "Experience studies and predictive modelling"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Predictive+Analytics
points: 9
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:467f08482f0d219db302debb8a3ba7d29285c82a3003e8affde168035013a3e4
  sources:
    - "Goldburd, Khare, Tevet and Guller, Generalized Linear Models for Insurance Rating, confusion matrix, sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2gb/f2gb-an-023.md
---

An insurer builds a model that scores short-term disability claims on the chance that they will become long-term disability (LTD) claims. In a test on 1,000 past claims that were not used to build it, 120 became LTD claims. The model had flagged 200, and 78 of those became LTD claims.

Early rehabilitation costs \$900 for each claim it is offered to. It prevents 10% of the LTD claims it reaches, and an average LTD claim costs \$60,000.

## Part a (2 points)

Calculate the share of LTD claims that the model found, and the share of flagged claims that became LTD claims.

### Explanation

- It found ${}78/120 = 65\%$ of the LTD claims.
- Of the claims it flagged, ${}78/200 = 39\%$ became LTD claims, against 12% of all claims.

## Part b (3 points)

Compare the net saving from offering rehabilitation to the 200 flagged claims with that from offering it to 200 claims chosen at random.

### Explanation

| | Flagged | Random |
| :--- | ---: | ---: |
| LTD claims reached | 78 | 24 |
| LTD claims prevented | 7.8 | 2.4 |
| Saving | \$468,000 | \$144,000 |
| Cost | \$180,000 | \$180,000 |
| Net | \$288,000 | -\$36,000 |

The same program loses money without the model and earns money with it.

## Part c (2 points)

A manager proposes to use the scores to decide which claims to refuse. Evaluate this.

### Explanation

Points to make:

- The score predicts how long a claim will last. It says nothing about whether the person meets the contract's definition of disability, which is what decides a claim.
- 61% of flagged claims did not become LTD claims, so it would harm many people whose claims are short and valid.
- Refusing a claim because of a score, especially one that uses age, sex or diagnosis, raises questions under human rights and privacy law, and of good faith.

## Part d (2 points)

Give two reasons why the net saving in part b might not be repeated in the second year of use.

### Explanation

Any two:

- The 10% may be an average over all claims, and flagged claims may be harder or easier to help.
- Once claims are managed because of the score, the outcomes change. A model refitted to them would see fewer long claims in the groups it used to flag.
- The mix of claims, employers or the job market changes, and the model's fit fades unless it is checked.
- Case managers may not be able to handle 200 offers in time.

Source: Actuarial Notes, *Predictive Analytics*. The figures are invented for the question.
