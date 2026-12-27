---
id: "f2pc-an-110"
exam: "Exam F2PC"
topic: "Contract Boundary"
learning_objective: "IFRS17 financial reporting"
difficulty: hard
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Contract+Boundary
points: 5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-chk-pc-new2
  content_hash: sha256:4e055b426a06e76410289bb73e59372bc675db1d5e370daea95a23cb425922d1
  sources:
    - "CIA educational note, IFRS 17 - Actuarial Considerations Related to Liability for Remaining Coverage in P&C Insurance Contracts (June 2022), pp. 13-14 and 40, sha256:a7e5ecea716dc20bffcc88045f20c950e71400ac3de3bfb1544736dac46a0333 — https://www.casact.org/sites/default/files/2023-05/6C_CIA_Educational_Note_IFRS_17_Actuarial_Considerations_Related_to_Liability.pdf"
    - "IASB staff, TRG for IFRS 17 agenda paper 05 (September 2018), paragraphs 14-15 and Example 3, pp. 6-7 and 16-17, sha256:d05980735238623e47c64a7a9db67ad85d28806629ce1224940c5babfb5512dc — https://www.ifrs.org/-/media/feature/meetings/2018/september/trg-insurance/ap05.pdf"
    - "IFRS 17 Insurance Contracts (IFRS Foundation, 2026 issued), paragraphs 2, 24, 33-35, 103 and B61-B66, sha256:25eef30a7e3b2fe68d57a1e3058da659e71f506d0818bb1d623941d02c25c1e2 — https://www.ifrs.org/content/dam/ifrs/publications/html-standards/english/2026/issued/ifrs17.html"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2pc/f2pc-an-110.md
---

A Canadian insurer buys a 24-month quota share reinsurance contract that starts on January 1, 2026. It covers policies issued during the 24 months. The insurer expects to cede \$8 million of premium each quarter on policies issued in that quarter.

Either party can stop the cession of new business, for any reason and at no cost, by giving three months' notice. Business already ceded stays covered until it expires.

The insurer measures the contract under the general measurement model of IFRS 17.

## Part a (2 points)

Calculate the ceded premium within the contract boundary at initial recognition on January 1, 2026, and explain your answer.

### Explanation

Only policies issued and ceded by March 31, 2026 are inside the boundary, so the ceded premium is **\$8 million**.

Cash flows are inside the boundary if they come from substantive rights and obligations. On January 1, the insurer is committed to pay premium, and the reinsurer to provide cover, only for business ceded in the next three months. After that, either can stop new cessions or insist on new terms.

The policies ceded in the first quarter may run into 2027. All of their expected premiums and recoveries are inside the boundary, because business already ceded stays covered until it expires.

## Part b (1 point)

State how the business ceded from April 1 to June 30, 2026 is treated if nobody gives notice.

### Explanation

It is outside the boundary of the contract recognized on January 1. For measurement it is treated as a **new reinsurance contract, recognized on April 1, 2026**, with its own estimates of cash flows.

The CIA's educational note on the liability for remaining coverage (June 2022, p. 40) describes this treatment for a 24-month contract with a three-month notice period.

## Part c (2 points)

The reinsurer proposes a six-month notice period instead. Calculate the ceded premium inside the boundary at January 1, 2026. Then explain why the actuary must look beyond the wording of the notice clause.

### Explanation

With six months' notice, neither party can avoid the cessions of the first two quarters, so the boundary takes in **\$16 million**.

**Beyond the wording.** IFRS 17 looks at whether a party has the practical ability to end or reprice its obligation, and a legal right alone may not give it. The actuary should ask whether:

- a fee or penalty would make giving notice too costly (this contract has none)
- the insurer could find replacement reinsurance on reasonable terms
- the insurer needs the cover to stay within its capital or risk limits

If such facts mean that a party couldn't really use the clause, the notice period doesn't shorten the boundary. The conclusion depends on judgment, so the reasons should be documented. The same page of the educational note discusses a six-month period and these limits on practical ability.
