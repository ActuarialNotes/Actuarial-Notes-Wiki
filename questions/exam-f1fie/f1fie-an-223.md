---
id: "f1fie-an-223"
exam: "Exam F1FIE"
topic: "Static Hedging"
learning_objective: "Guaranteed investment products and annuities"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Static+Hedging
  - Concepts/Dynamic+Hedging
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:d24d7216911acb30e09756a1a39d2dc99bc63b5c8eb78cf7de22b521d3cd769d
  sources:
    - "Milliman, How effective is variable annuity guarantee hedging? (2016), p. 8, basis risk and gap risk, sha256:c150f51ce833e0e0c1410d184e53caa93b99101c1a0c485fd621d9651c1191fc — https://edge.sitecorecloud.io/millimaninc5660-milliman6442-prod27d5-0001/media/Milliman/importedfiles/uploadedFiles/insight/2016/variable-annuity-guarantee-hedging.pdf"
    - "Society of Actuaries, survey of variable annuity hedging programs (2007), valuation and attribution; rebalancing, sha256:aab666f6b40b7ff7365d789b9f43cd6e4ff4af182e1a02b8541ae46b040f639c — https://www.soa.org/globalassets/assets/files/research/projects/va-hedging-final-07.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1fie/f1fie-an-223.md
---

An insurer has 10,000 identical segregated fund contracts. Each guarantees a payment of at least $\$1{,}000$ in three years to a policyholder who is alive and still holds the contract. The fund is worth $\$900$ a contract and follows an equity index exactly.

The insurer expects 8,059 contracts to reach maturity. It is comparing two hedges.

- **Static:** buy from a bank 8,059 three-year put options on the fund, each with a strike of $\$1{,}000$, and hold them to maturity. The bank charges $\$175.26$ an option, which reflects a volatility of 22%.
- **Dynamic:** trade index futures daily to match the delta. At the 18% volatility that the insurer expects, its model values the guarantee at $\$152.28$ a contract with a delta of $-0.5133$ per $\$1$ of fund.

## Part a (2 points)

Calculate the cost of the static hedge and the extra amount paid compared with the model's value at 18%. State what the extra amount buys.

### Answer

About 1.41 million dollars, or 185,000 dollars more

### Explanation

The options cost ${}8{,}059 \times 175.26 = \$1{,}412{,}000$. At ${}152.28$ each they would cost $\$1{,}227{,}000$, so the insurer pays about $\$185{,}000$ extra.

For that, the insurer no longer depends on what volatility turns out to be. It also has no hedge to run each day, and sudden falls in the market are covered. The amount includes the bank's profit and its own cost of hedging.

## Part b (3 points)

The insurer chooses the dynamic hedge. Before it can trade, the index falls suddenly and each fund drops from $\$900$ to $\$800$. The model now values the guarantee at $\$210.22$ a contract.

Calculate the gain on the futures, the increase in the guarantee's value and the net loss for the block. Explain why there is a loss although the hedge was correct before the fall.

### Answer

Gain of about 414,000 dollars, increase of about 467,000 dollars, net loss of about 53,000 dollars

### Explanation

- The futures gain ${}8{,}059 \times 0.5133 \times 100 = \$413{,}700$.
- The guarantee's value rises by ${}8{,}059 \times (210.22 - 152.28) = \$466{,}900$.
- The net loss is about $\$53{,}000$.

Delta is the slope of the guarantee's value at one fund value. As the fund falls the slope becomes steeper, to about $-0.645$ here, so a position set for $-0.5133$ is too small for most of the move. With small daily moves the insurer would have sold more futures on the way down. A sudden fall gives no chance to do so.

## Part c (3 points)

Compare the two hedges on policyholder behaviour, counterparty exposure and flexibility. Recommend one hedge, or a combination, for a small insurer with a limited trading team.

### Explanation

| | Static | Dynamic |
| :--- | :--- | :--- |
| Policyholder behaviour | The number of options is fixed. If more than 8,059 contracts reach maturity, the rest are unhedged | The position can be changed as experience emerges, though past error isn't recovered |
| Counterparty exposure | Large and lasts three years, since it all depends on one bank unless collateral is posted | Small, because futures are cleared and settled daily |
| Flexibility | Options of this size and term are costly to sell back | High. Futures are cheap to trade |
| Main cost | Known at the start | Unknown, and high when the market moves sharply |

For a small insurer a combination is reasonable. It could buy options for the contracts it is most confident will remain, with collateral from the bank, and use futures for the difference between those and the actual number. That limits the damage from a sudden fall and leaves a daily task the team can manage.

A recommendation of either hedge alone is also acceptable if the answer deals with its main weakness: a changing number of contracts for the static hedge, and staff, systems and sudden falls for the dynamic one.

Source: Milliman, [*How effective is variable annuity guarantee hedging?*](https://edge.sitecorecloud.io/millimaninc5660-milliman6442-prod27d5-0001/media/Milliman/importedfiles/uploadedFiles/insight/2016/variable-annuity-guarantee-hedging.pdf) (2016), for dynamic hedging and the risks it leaves, and Society of Actuaries, [survey of variable annuity hedging programs](https://www.soa.org/globalassets/assets/files/research/projects/va-hedging-final-07.pdf) (2007), for insurers' use of semi-static hedges. The figures are illustrative.
