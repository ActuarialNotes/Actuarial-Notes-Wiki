---
id: "f2ila-an-034"
exam: "Exam F2ILA"
topic: "Policy Illustration"
learning_objective: "Actuarial requirements of product implementation and monitoring"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Policy+Illustration
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f2ila
  content_hash: sha256:0f72fe164f7aba0b35a12441ffef81fbe570ff0f40dbecb0d473c9bb12cd8de4
  sources:
    - "CLHIA, Guideline G6: Illustrations, sections 3, 7-9, 11, 13, 14, 16 and 17 (whole document read), sha256:78722ba7f5e72173feb5045df939eb5a9b0497e379619d93018f167122a35a94 — https://edge.sitecorecloud.io/canadianlif6db0-clhiae7ca-prodc652-d83e/media/Project/CLHIA/CLHIA/Documents/Public/Guidelines/en/G6.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2ila/f2ila-an-034.md
---

An advisor shows a client, aged 50, a presentation called "Your tax-free retirement". The client owns a universal life policy with a cash value of \$400,000. At the start of each of the next ten years, the client would borrow \$30,000 from a bank, with the policy as security. Interest is added to the loan. The bank lends up to 75% of the cash value.

| | Presentation | Less favourable rates, not shown |
| :--- | ---: | ---: |
| Growth of the cash value, after charges | 5% | 3% |
| Loan interest | 4% | 6% |

The presentation is two pages with no page numbers. It shows only the first column, and says that the loan is repaid from the death benefit. The policy's own illustration isn't mentioned.

## Part a (2 points)

Calculate the loan after ten years with the presentation's rates, to the nearest dollar, and show that the bank's limit is met.

### Answer
374591

### Explanation

$$
30{,}000 \times 1.04 \times \frac{1.04^{10} - 1}{0.04} = \$374{,}591
$$

The cash value is ${}400{,}000 \times 1.05^{10} = \$651{,}558$, and 75% of it is \$488,668. The loan is within the limit.

## Part b (2 points)

Calculate the extra security that the bank would need after ten years with the less favourable rates.

### Explanation

The loan is

$$
30{,}000 \times 1.06 \times \frac{1.06^{10} - 1}{0.06} = \$419{,}149
$$

The cash value is ${}400{,}000 \times 1.03^{10} = \$537{,}567$, and 75% of it is \$403,175. The client has to find ${}419{,}149 - 403{,}175 = \$15{,}974$ of other security, or repay part of the loan.

## Part c (3 points)

Evaluate the presentation against CLHIA Guideline G6, and state the changes you would require.

### Explanation

Points to make:

- This is a supplementary illustration. It must come with the policy's own illustration and carry a prominent warning that it is incomplete without it.
- It must state which clients the concept suits, its assumptions and its risks.
- The loan rate must be reasonable beside the policy's rate. A loan rate below the policy's growth rate for ten years favours the concept.
- It must show any extra security needed in each year.
- It must explain a loan rate above the one assumed, an early call of the loan, a longer life than expected and a loan above the bank's limit.
- Page numbers, the date, the names of the client, the advisor and the insurer, and a note on tax.

**Sample answer.** The presentation doesn't meet the guideline. It shows one result, based on a loan that costs less than the policy earns. With the loan rate and the growth rate each 2 percentage points worse, the client needs about \$16,000 of extra security by year 10, and nothing in the presentation says so.

I would require the policy's illustration to be attached, with the warning that the presentation is incomplete without it. The illustration itself has a primary and a less favourable scenario, and the presentation should use both, with loan rates that are consistent with them. It should show the loan, the cash value and any extra security in every year. It should also explain what happens if the bank calls the loan, if interest rates rise, or if the client lives longer than expected, since interest is added to the loan for as long as the client lives.

The title promises a tax result. The presentation should say that it rests on an interpretation of current tax law, isn't tax advice, and may not suit every client. Each page needs its number and the total number of pages, with the date, the client, the advisor and the insurer.

Source: Canadian Life and Health Insurance Association, [Guideline G6: Illustrations](https://edge.sitecorecloud.io/canadianlif6db0-clhiae7ca-prodc652-d83e/media/Project/CLHIA/CLHIA/Documents/Public/Guidelines/en/G6.pdf), sections 9, 13, 14, 16 and 17. The client and the rates are the question's own.
