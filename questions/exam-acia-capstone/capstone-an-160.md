---
id: "capstone-an-160"
exam: "Exam ACIA-CAPSTONE"
topic: "Total Return"
learning_objective: "A2. Financial mathematics"
difficulty: medium
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Total+Return
points: 7
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:3514c4731e59367161a4a5afd030001aa18d75f2d3690d81d938a16871296986
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-160.md
---

At the start of a year, an investor buys a ten-year government bond at its face value. It pays an annual coupon of 3.4% at the end of each year. At the end of the first year, just after the coupon, bonds with nine years left yield 4.1%, effective annually.

## Part a (3 points)

Calculate the bond's total return for the year, as a percentage to two decimal places. Use a minus sign for a loss.

### Answer

-1.78

### Explanation

- For each \$100 of face value, the price at the end of the year is ${}3.4\,a_{\overline{9}|4.1\%} + 100(1.041)^{-9} = 94.82$.
- The change in price is −5.18% and the coupon adds 3.40%, so the total return is −1.78%.

## Part b (2 points)

Prices in general rose by 2.1% in the year. Calculate the bond's real total return, as a percentage to two decimal places.

### Answer

-3.80

### Explanation

${}\frac{1 - 0.0178}{1.021} - 1 = -3.80\%$. Subtracting the two rates gives −3.88%, which is only an approximation.

## Part c (2 points)

A newspaper compares this bond's total return with the change in a stock price index over the same year. Explain what is wrong with the comparison.

### Explanation

**Sample answer**

A price index leaves out the dividends paid by its companies, while the bond's figure includes its coupon. The comparison understates the return on the stocks. The newspaper should use a total return index, in which the dividends are included.

Source: Damodaran, [*Historical Returns on Stocks, Bonds and Bills*](https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/histretSP.html), which gives annual returns on U.S. stocks with dividends included, and on ten-year Treasury bonds. The figures are the solution's own.
