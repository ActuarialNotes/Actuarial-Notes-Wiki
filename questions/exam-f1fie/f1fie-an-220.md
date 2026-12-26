---
id: "f1fie-an-220"
exam: "Exam F1FIE"
topic: "Lapse"
learning_objective: "Guaranteed investment products and annuities"
difficulty: hard
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Lapse
  - Concepts/Mortality
  - Concepts/Dynamic+Hedging
points: 9
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f1fie-b
  content_hash: sha256:826353f848bcff1b439259a7c052dea5b96aac82d2b107a03301de116df6aba3
  sources:
    - "Milliman, How effective is variable annuity guarantee hedging? (2016), p. 8, basis risk and gap risk, sha256:c150f51ce833e0e0c1410d184e53caa93b99101c1a0c485fd621d9651c1191fc — https://edge.sitecorecloud.io/millimaninc5660-milliman6442-prod27d5-0001/media/Milliman/importedfiles/uploadedFiles/insight/2016/variable-annuity-guarantee-hedging.pdf"
    - "Society of Actuaries, survey of variable annuity hedging programs (2007), valuation and attribution; rebalancing, sha256:aab666f6b40b7ff7365d789b9f43cd6e4ff4af182e1a02b8541ae46b040f639c — https://www.soa.org/globalassets/assets/files/research/projects/va-hedging-final-07.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1fie/f1fie-an-220.md
---

An insurer has 10,000 identical segregated fund contracts. Each guarantees a payment of at least $\$1{,}000$ in three years to a policyholder who is alive and still holds the contract. The fund is worth $\$900$ a contract and follows an equity index exactly.

The insurer hedges the guarantee's delta daily with index futures. For one contract that is certain to stay to maturity, its option model gives a guarantee value of $\$152.28$ and a delta of $-0.5133$ per $\$1$ of fund. The death benefit is valued separately. The insurer assumes that 1% of policyholders die each year and that 6% of the survivors lapse at the end of each year, independently of the market. The last lapses come at the end of year 3, just before the guarantee is paid.

## Part a (3 points)

Calculate the value of the guarantee for the whole block, and the futures position that hedges its delta. Treat $\$1$ of futures as moving one for one with $\$1$ of the index.

### Answer

Value of about 1.23 million dollars; sell about 3.72 million dollars of futures

### Explanation

The proportion of contracts still held at maturity is

$$\left[(0.99)(0.94)\right]^3 = 0.8059$$

- The value is ${}10{,}000 \times 0.8059 \times 152.28 = \$1{,}227{,}000$.
- The exposure to the index is ${}10{,}000 \times 0.8059 \times 900 \times (-0.5133) = -\$3{,}723{,}000$. The value of the guarantee rises when the index falls, so the insurer sells $\$3.72$ million of futures.

## Part b (3 points)

Fund values fell recently, and only 2% of survivors a year are now lapsing. Assume that this continues to maturity.

(i) Calculate the correct futures position.

(ii) Calculate the loss, from this error alone, if the insurer keeps the position from part a and the index falls 5%.

(iii) Explain why the lapse rate probably fell when it did.

### Explanation

**(i)** The proportion is now $\left[(0.99)(0.98)\right]^3 = 0.9132$. The insurer should sell ${}10{,}000 \times 0.9132 \times 900 \times 0.5133 = \$4{,}219{,}000$ of futures.

**(ii)** It is short of futures by about $\$496{,}000$. A fall of 5% costs ${}0.05 \times 496{,}000 = \$24{,}800$ more than the hedge pays. The larger number of contracts also makes the guarantee itself worth $\$163{,}000$ more, and no index position offsets that change.

**(iii)** The guarantee is well above the fund value. A policyholder who leaves receives only the fund and gives up a valuable guarantee, so more of them stay. Lapses therefore fall when the guarantee costs the insurer most.

## Part c (3 points)

At the end of a quarter the change in the guarantee's value differs from the gain on the hedge. Describe how the insurer could split the difference between its causes, and say how the causes should be managed.

### Explanation

The insurer revalues the guarantee one change at a time, replacing each modelled value with the actual one: the index and fund returns, implied volatility, interest rates, the number of deaths, the number of lapses, and finally any change in assumptions. The change in value at each step is the part due to that cause. What remains is unexplained and should be small.

| Cause | Management |
| :--- | :--- |
| Index moves between rebalancing dates, volatility, interest rates | Change how often the hedge is adjusted, or add options and swaps |
| Fund return different from the index | Better choice of futures, or limits on fund selection |
| Deaths | Random differences shrink as the block grows. A persistent difference calls for a new assumption |
| Lapses | No traded hedge. Use an assumption that depends on how far the guarantee is in the money, update it, and hold capital for the error |

Source: Milliman, [*How effective is variable annuity guarantee hedging?*](https://edge.sitecorecloud.io/millimaninc5660-milliman6442-prod27d5-0001/media/Milliman/importedfiles/uploadedFiles/insight/2016/variable-annuity-guarantee-hedging.pdf) (2016), for delta hedging and what it leaves, and Society of Actuaries, [survey of variable annuity hedging programs](https://www.soa.org/globalassets/assets/files/research/projects/va-hedging-final-07.pdf) (2007), for attribution analysis at insurers. The figures are illustrative.
