---
id: "f1fie-an-210"
exam: "Exam F1FIE"
topic: "Event Risk"
learning_objective: "Fixed-income securities"
difficulty: medium
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Event+Risk
  - Concepts/Corporate+Bond
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:a4f18631ff22c06a1c33a4d1bd7ec6c2ad58931372d7037c06558d7af296bb57
  sources:
    - "Feldhütter and co-authors, paper on leveraged buyouts and bond spreads, introduction (21 basis points between protected and unprotected bonds), sha256:5abcaab91db861b43ef141d6a8b74510a2ad221e2af7cd01b5656b67dbfe72a2 — https://research-api.cbs.dk/ws/files/60082880/peter_feldh_tter_et_al_leveraged_buyouts_acceptedmanuscript.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1fie/f1fie-an-210.md
---

An insurer holds a 10-year corporate bond at par. It has a 5% annual coupon, and its yield is a Government of Canada yield of 3.80% plus a spread of 1.20%. The issuer agrees to a leveraged buyout, and its spread rises to 4.30%. The Government of Canada yield doesn't change.

## Part a (3 points)

Calculate the new price for a face value of 100. Compare the loss with the estimate from the bond's modified duration of 7.72, and explain the difference.

### Answer

New price about 79.29, a loss of 20.7%, against an estimate of 23.9%

### Explanation

The new yield is ${}3.80\% + 4.30\% = 8.10\%$, so the price is

$$5\left(\frac{1 - 1.081^{-10}}{0.081}\right) + 100(1.081)^{-10} = 79.29$$

The holder loses ${}20.7\%$. The duration estimate is ${}7.72 \times 3.10\% = 23.9\%$. The price curve is convex, so its slope at the old yield overstates the loss from a rise as large as 310 basis points.

## Part b (2 points)

A second bond of the same issuer is identical except that its holder can sell it back at 101 after a change of control that brings a rating below investment grade. Before the buyout it yielded 25 basis points less than the first bond.

Calculate the yearly probability of such a buyout at which the 25 basis points are a fair price for the covenant, using the loss it saves in part a.

### Answer

About 1.15% a year

### Explanation

The covenant saves ${}101 - 79.29 = 21.71$ per 100 of face value. If the yearly probability is $p$, the expected saving is ${}21.71p$, and the cost is ${}0.25$ a year:

$$p = \frac{0.25}{21.71} = 1.15\%$$

An investor who thinks a buyout is more likely than that should prefer the bond with the covenant. An investor who dislikes a single large loss would accept it at a lower probability too.

## Part c (2 points)

Give two events that could cause a similar loss on the second bond even though it has the covenant.

### Explanation

The covenant acts only when both its conditions are met. Any two of these would do:

- The company borrows heavily to pay a special dividend or to buy back its own shares. Its debt rises, but control doesn't change.
- It is bought and its debt increases, but the rating stays just above the line, so the put can't be used.
- A lawsuit, an industrial accident or a change in regulation damages it, with no change of control.
- The buyout happens and the company can't raise the money to buy the bonds back.

Source: Feldhütter and co-authors, [paper on leveraged buyouts and bond spreads](https://research-api.cbs.dk/ws/files/60082880/peter_feldh_tter_et_al_leveraged_buyouts_acceptedmanuscript.pdf), for the use of these covenants and their effect on yields. The figures are illustrative.
