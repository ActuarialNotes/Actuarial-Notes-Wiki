---
id: "capstone-an-153"
exam: "Exam ACIA-CAPSTONE"
topic: "Stochastic Reserving"
learning_objective: "A4. Actuarial mathematics"
difficulty: hard
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Stochastic+Reserving
  - Concepts/Chain+Ladder+Method
  - Concepts/Unpaid+Claims
points: 13
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-cap-c2b
  content_hash: sha256:78720898ff4900eb9a5b386aedc17347876f1bcac3f276249e0f39b50a942745
  sources:
    - "Loss Data Analytics, chapter 11, Loss Reserves, sha256:040c5904f5d17dccd17772da19b8d45cf2a23fbec75661549d5168e6e611e939 — https://openacttexts.github.io/Loss-Data-Analytics/ChapLossReserves.html"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-153.md
---

A triangle of cumulative paid claims, in thousands of dollars, is modelled with Mack's distribution-free chain-ladder model. Claims are fully developed at development year 3.

| Accident year | 0 | 1 | 2 | 3 |
| --- | ---: | ---: | ---: | ---: |
| 1 | 2,100 | 3,180 | 3,560 | 3,640 |
| 2 | 2,350 | 3,410 | 3,850 | |
| 3 | 2,280 | 3,520 | | |
| 4 | 2,600 | | | |

In the model, the variance of the next cumulative amount is ${}\sigma_j^2 C_{ij}$, where ${}C_{ij}$ is the amount for accident year $i$ at development year $j$.

## Part a (4 points)

Calculate the total chain-ladder reserve for the four accident years, in thousands of dollars to the nearest thousand.

### Answer

2504

### Explanation

The volume-weighted factors are

- ${}\hat f_0 = 10{,}110/6{,}730 = 1.50223$
- ${}\hat f_1 = 7{,}410/6{,}590 = 1.12443$
- ${}\hat f_2 = 3{,}640/3{,}560 = 1.02247$

| Accident year | Paid to date | Ultimate | Reserve |
| --- | ---: | ---: | ---: |
| 1 | 3,640 | 3,640.0 | 0.0 |
| 2 | 3,850 | 3,936.5 | 86.5 |
| 3 | 3,520 | 4,046.9 | 526.9 |
| 4 | 2,600 | 4,490.5 | 1,890.5 |
| Total | | | 2,503.9 |

## Part b (3 points)

Estimate ${}\sigma_1^2$, the variance parameter for development from year 1 to year 2, to three decimal places.

### Answer

0.150

### Explanation

The individual factors are ${}3{,}560/3{,}180 = 1.119497$ and ${}3{,}850/3{,}410 = 1.129032$. Two factors are observed, so the divisor is ${}2 - 1 = 1$:

$$
\hat\sigma_1^2 = 3{,}180(1.119497 - 1.124431)^2 + 3{,}410(1.129032 - 1.124431)^2 = 0.150
$$

## Part c (3 points)

Use 0.150 for ${}\sigma_2^2$ as well. The estimated mean squared error of prediction for accident year 2 is

$$
\hat C_{2,3}^2\,\frac{\hat\sigma_2^2}{\hat f_2^2}\left(\frac{1}{C_{2,2}} + \frac{1}{C_{1,2}}\right)
$$

Calculate its square root, in thousands of dollars to one decimal place.

### Answer

34.7

### Explanation

- The first term, for process variance, is ${}3{,}850^2(0.150)/3{,}850 = 577.5$.
- The second, for the error in the estimated factor, is ${}3{,}850^2(0.150)/3{,}560 = 624.5$.
- The square root of their sum, 1,202.0, is 34.7. That is 40% of the reserve of 86.5.

## Part d (3 points)

Explain what the model adds to the chain-ladder method, and give one weakness of the figure in part c.

### Explanation

**Sample answer**

- The chain-ladder method gives one figure for the reserve and says nothing about its accuracy. Mack's model gives the same reserve and also a standard error, split into process variance and the error in the estimated factors.
- Only one accident year has reached development year 3, so ${}\sigma_2^2$ can't be estimated from its own data. The value is an assumption, and the answer depends directly on it.
- The model also assumes that accident years are independent and that later claims develop as earlier ones did. A change in claim settlement or inflation isn't in the standard error.

Source: Actuarial Community, [*Loss Data Analytics*](https://openacttexts.github.io/Loss-Data-Analytics/ChapLossReserves.html), section 11.3.2, on Mack's distribution-free chain-ladder model. The data are the solution's own.
