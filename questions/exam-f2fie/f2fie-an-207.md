---
id: "f2fie-an-207"
exam: "Exam F2FIE"
topic: "Alpha and Beta Separation"
learning_objective: "Equities"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Alpha+and+Beta+Separation
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:0099efc7a8baa2f276c95ab3983dcd32b70de762405a5f28b6b73a3d9b9fefb6
  sources:
    - "Cambridge Associates, Portable Alpha (2005), sha256:322a1c74591748a9398a28867147bdf3fedb337593610d28d6d7a678bb9d2813 — https://publishedresearch.cambridgeassociates.com/wp-content/uploads/2014/12/Portable-Alpha-2005.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2fie/f2fie-an-207.md
---

A plan has \$200 million for U.S. large-company shares, a market where its past active managers added nothing after fees. It considers a portable alpha program:

- buy \$200 million of index futures, with \$16 million of cash held as margin
- give the other \$184 million to a market-neutral manager

Assume that the index returns 7.0%, the manager 6.8% after fees and cash 3.9%, and that the futures price implies financing at 4.1%.

## Part a (3 points)

Calculate the plan's return in this case and the amount by which it beats the index.

### Answer

Return 9.47%, or 2.47% above the index

### Explanation

- Futures: ${}7.0 - 4.1 = 2.9\%$ on the full \$200 million
- Manager: ${}0.92(6.8) = 6.256\%$
- Margin: ${}0.08(3.9) = 0.312\%$
- Total: ${}2.9 + 6.256 + 0.312 = 9.468\%$, which is 2.468% above the index

## Part b (3 points)

In the program's second year the index falls 30% in two months. The market-neutral manager loses 9% and stops withdrawals. Calculate the loss on the futures in dollars, ignoring financing, and explain the problem the plan now has.

### Explanation

**Sample answer**

The futures lose ${}0.30(200) = \$60$ million, which has to be paid in cash as the index falls. The margin account holds \$16 million, so the plan must find at least \$44 million more. The money it meant to use is with a manager that has stopped withdrawals.

If the plan can't raise the cash elsewhere, its futures position is closed at the low point and it misses any recovery. It has also lost ${}0.09(184) = \$16.6$ million with the manager. A fund that loses 9% when the index falls may not have been market neutral, so part of the "alpha" was probably hidden beta or liquidity risk.

**What earns credit:** the \$60 million loss, the shortage of cash against the margin account, and what the manager's loss says about its neutrality.

## Part c (2 points)

Recommend two changes that would make the program safer.

### Explanation

**Sample answer**

1. Hold a larger cash and short-term bond reserve, sized to a fall such as 30% to 40% in the index. This lowers the expected gain, because less money is with the manager.
2. Use several uncorrelated alpha managers with frequent withdrawal dates and limits on leverage, and test their returns for beta in months when the index fell sharply.

**What earns credit:** two changes, each tied to a weakness shown in Part b.

Source: Cambridge Associates, [*Portable Alpha*](https://publishedresearch.cambridgeassociates.com/wp-content/uploads/2014/12/Portable-Alpha-2005.pdf) (2005). The figures are the solution's own.
