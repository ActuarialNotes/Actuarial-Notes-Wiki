---
id: "capstone-an-352"
exam: "Exam ACIA-CAPSTONE"
topic: "Exotic Option"
learning_objective: "A3. Business, economics, and finance"
difficulty: medium
type: matching
bloom: apply
wiki_link:
  - Concepts/Exotic+Option
  - Concepts/Payoff
answer: "1E 2A 3C 4D"
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-cap-c4b
  content_hash: sha256:e64023d145f274bccc46bd057e42507ce378728047f768b3eaf815d253c3746f
  sources:
    - "Chung, Exotic Options lecture notes, sha256:505bba5d62f6335be03b6134e26c45ff7c7f9e5b65752119fb37e7f3c09fc047 — https://chung-jiwoong.github.io/BUSS386/notes/B386_Lec13_Exotic.pdf"
    - "Bean, Actuarial Applications of Options and Other Financial Derivatives (SOA IFM-22-18), sha256:c373b3c8100f60a43036b2a45a4d13aa51e389eecf7aee24227a21667960c40e — https://www.soa.org/globalassets/assets/Files/Edu/2018/ifm-22-18-study-note.pdf"
    - "Bionic Turtle, slides on Hull, Exotic Options, sha256:6246034684e9647a27ee79031543dba3697f64117b345a949fa46c21d7e43de7 — https://frm-bionicturtle.s3.amazonaws.com/FRM/2020/Videos/PPTSlides/R19.P1.T3.Hull_Ch26_exotics-v5.pdf"
    - "Beane, MTH 326 notes, chapter 5, Exotic Options, sha256:e3def69fd38d6add46d1da9f60d9436b4895376d1d414116d1bd53bf4e0022b0 — https://drbeane.github.io/_pages/courses/mth326/Ch%2005%20-%20Exotic%20Options.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-352.md
---

A share trades at \$50 today. Over the next year its lowest price is \$42 and its highest price is \$64. It is worth \$52 after six months and \$58 at expiry. A second share is worth \$61 at expiry. Match each option to its payoff at expiry. One payoff is not used.

## Items
1. A lookback call that pays the final price less the lowest price
2. A forward-start call whose strike is set at the share price after six months
3. A rainbow call on the better of the two shares, with a strike of \$50
4. A shout call with a strike of \$50, where the holder shouted when the price was \$64

## Matches
- A) \$6
- B) \$8
- C) \$11
- D) \$14
- E) \$16

## Explanation

**Item 1: E.** The payoff is ${}58 - 42 = \$16$.

**Item 2: A.** The strike is \$52, so the payoff is ${}58 - 52 = \$6$.

**Item 3: C.** The better share ends at \$61, and ${}61 - 50 = \$11$.

**Item 4: D.** The shout locked in ${}64 - 50 = \$14$. The payoff at expiry is the larger of this and ${}58 - 50 = \$8$.

The payoff of \$8 (B) belongs to a regular call with a strike of \$50.

Source: Chung, *Exotic Options* lecture notes (https://chung-jiwoong.github.io/BUSS386/notes/B386_Lec13_Exotic.pdf); Bean, *Actuarial Applications of Options and Other Financial Derivatives* (SOA IFM-22-18) (https://www.soa.org/globalassets/assets/Files/Edu/2018/ifm-22-18-study-note.pdf); Bionic Turtle, slides on Hull, *Exotic Options* (https://frm-bionicturtle.s3.amazonaws.com/FRM/2020/Videos/PPTSlides/R19.P1.T3.Hull_Ch26_exotics-v5.pdf); Beane, MTH 326 notes, chapter 5, *Exotic Options* (https://drbeane.github.io/_pages/courses/mth326/Ch%2005%20-%20Exotic%20Options.pdf); Actuarial Notes, *Exotic Option*.
