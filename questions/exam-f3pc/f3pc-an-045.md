---
id: "f3pc-an-045"
exam: "Exam F3PC"
topic: "Climate Liability Risk"
learning_objective: "Risk measurement and assessment"
difficulty: hard
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Climate+Liability+Risk
  - Concepts/Concentration+Risk
  - Concepts/Reinsurance
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-chk-pc-new3
  content_hash: sha256:cb600d7844ab6a4d260e1731b24b27d1a10bbe743d9c09b75860c12afd87a73d
  sources:
    - "PRA, The impact of climate change on the UK insurance sector (Sept 2015), chapter 5, paragraph 5.35, p. 66, sha256:c9f7286c3fcdd1e3fa50d12c8feba8b596a9813a26c7443ffc821ddf7069e777 — https://www.bankofengland.co.uk/-/media/boe/files/prudential-regulation/publication/impact-of-climate-change-on-the-uk-insurance-sector.pdf?la=en"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3pc/f3pc-an-045.md
---

An insurer tests a scenario in which a court holds a company's directors liable for not disclosing climate risks. Its exposed policies are:

| Line | Policies | Limit each | Share sued | Average loss when sued |
| :--- | ---: | ---: | ---: | ---: |
| D&O | 60 | $\$5$ million | 20% | 70% of the limit |
| Professional indemnity | 30 | $\$2$ million | 10% | 50% of the limit |

A treaty pays $\$30$ million excess of $\$10$ million for each event.

## Part a (2 points)

Calculate the gross loss.

### Explanation

- D&O: $60(0.20) = 12$ claims at $0.70(5) = \$3.5$ million, or $\$42$ million.
- Professional indemnity: $30(0.10) = 3$ claims at $0.50(2) = \$1$ million, or $\$3$ million.

The gross loss is $\mathbf{\$45\text{ million}}$.

## Part b (3 points)

Calculate the net loss if all the claims are one event under the treaty, and if each claim is a separate event. Comment.

### Explanation

- **One event:** the treaty pays $\min(45 - 10, 30) = \$30$ million, so the net loss is $\$15$ million.
- **Separate events:** no claim exceeds $\$3.5$ million, so none reaches the $\$10$ million retention. The treaty pays nothing and the net loss is **$\$45$ million**.

The net loss triples on the wording of one definition. The insurer should find out how the treaty defines an event for claims with a common legal cause, and settle it with the reinsurers before a claim arises.

## Part c (2 points)

State two reasons why the insurer cannot estimate this loss from its own claims data.

### Explanation

- There is little or no history. In 2015 the PRA knew of no such claim that an insurer had paid.
- The claims are not independent. One court decision affects them all, so past years without a decision say little about the year in which one is made.

A long delay between the act and the claim is a third acceptable reason.

Source: Prudential Regulation Authority, *The impact of climate change on the UK insurance sector* (September 2015), chapter 5.
