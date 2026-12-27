---
id: "f3pc-an-101"
exam: "Exam F3PC"
topic: "Risk Limit"
learning_objective: "ERM concept, framework, and process"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Risk+Limit
  - Concepts/Risk+Appetite
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-chk-pc-new2
  content_hash: sha256:5fad701eee406dd000124d652447c8972de6d9bdcc78a67b9fd8f597b607390b
  sources:
    - "Financial Stability Board, Principles for an Effective Risk Appetite Framework (2013), pp. 2-7, sha256:618d59232ee9734ffad3a414e2873997f1fcc6b6b6b58f57ecb8b7e90e0443d5 — https://www.fsb.org/uploads/r_131118.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3pc/f3pc-an-101.md
---

You are the chief risk officer of a Canadian P&C insurer. The board has set a risk appetite, and these limits apply at the insurer level. Passing a soft limit must be reported to the risk committee with a plan. A hard limit must not be passed.

| Measure | Soft limit | Hard limit | Current position |
| --- | ---: | ---: | ---: |
| Net 1-in-250-year earthquake loss | \$85 million | \$100 million | \$82 million |
| Share of ceded premium placed with any one reinsurer | 22% | 25% | 24% (Reinsurer X) |

Total ceded premium is \$250 million, of which \$60 million is with Reinsurer X and \$30 million is with Reinsurer Y. Both have the same credit rating.

The commercial property team wants to write a portfolio of condominium buildings in British Columbia. It would add \$12 million to the net 1-in-250-year earthquake loss. A quota share that cedes \$8 million of premium would cut the addition to \$6 million. Reinsurer X offers the lowest price for the quota share, and Reinsurer Y's price is slightly higher.

Assume that the additions to the earthquake loss can be added to the current position.

## Part a (2.5 points)

Calculate the position against both limits if the portfolio is written:

- (i) with no quota share
- (ii) with a quota share from Reinsurer X
- (iii) with a quota share from Reinsurer Y

### Explanation

| Option | Net earthquake loss | Reinsurer X's share | Reinsurer Y's share |
| --- | ---: | ---: | ---: |
| (i) No quota share | **\$94 million** | ${}60/250 =$ **24.0%** | ${}30/250 =$ 12.0% |
| (ii) Reinsurer X | **\$88 million** | ${}68/258 =$ **26.4%** | ${}30/258 =$ 11.6% |
| (iii) Reinsurer Y | **\$88 million** | ${}60/258 =$ **23.3%** | ${}38/258 =$ 14.7% |

- Every option passes the soft earthquake limit of \$85 million and stays inside the hard limit of \$100 million.
- Option (ii) passes the hard limit of 25% on one reinsurer.
- Reinsurer X's share is already past its soft limit of 22% today, and it stays there under options (i) and (iii).

## Part b (2 points)

Recommend one course of action, and state what must be reported.

### Explanation

**Sample answer.** Write the portfolio with the quota share from Reinsurer Y, if the price still allows the required return.

- Option (ii) isn't available, because it breaches a hard limit. The lower price doesn't change that.
- Option (i) uses 94% of the hard earthquake limit and leaves \$6 million for all other growth. Option (iii) uses 88% and also lowers the share of Reinsurer X.

Two soft limits are passed. I would report both to the risk committee, with the cause, the owner and the plan. For earthquake, the plan could be to hold further growth in the region until the next reinsurance renewal. For Reinsurer X, it could be to move part of its share to others at renewal.

Declining the portfolio can also earn full credit if the answer argues that passing a soft limit needs approval first, and that the return doesn't justify using it.

## Part c (1.5 points)

The commercial property manager says that limits set at the insurer level give her no useful guidance. Explain the problem, and suggest a limit for her team with two features that would make it work.

### Explanation

**The problem.** The insurer-level position depends on every team's business. She can't see how much of the \$100 million is hers to use, and the team that asks first gets the room.

**A limit for her team.** For example, a maximum of \$40 million of net 1-in-250-year earthquake loss from commercial property in British Columbia.

Two features from this list:

- It is linked to the insurer's tolerance, so that if all teams stay inside their limits, the insurer stays inside its own.
- It is measured often, with a report she can check before accepting a large account.
- It is specific to her portfolio and simple enough to apply to one account.
- It includes concentrations, such as the share of the limit in one city.

Another feature earns credit if the answer explains why it would help her, such as a soft level that triggers a discussion before the hard one.

If the team limits add up to more than the insurer's limit because the teams' losses won't all peak together, that assumption should be stated and tested. The features listed are in the Financial Stability Board's *Principles for an Effective Risk Appetite Framework* (2013), pp. 2–7.
