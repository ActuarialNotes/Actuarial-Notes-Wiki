---
id: "cp351-qfiirm-2021s-q2"
exam: "Exam CP-351"
originally_exam: "Exam QFIIRM"
topic: "Stress Testing"
learning_objective: "Tools and Strategies to Manage ALM Risks"
difficulty: hard
type: multi-part
year: 2021
session: Spring
wiki_link:
  - Concepts/Stress+Testing
  - Concepts/Copula
  - Concepts/Rank+Correlation
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:8e3d9fc6fcf4255b6fbea0ba47a148b9eefcc1b7d640903d3e6f7c0ad541e1a5
  sources:
    - "CP 351 curated past exam questions (version 2026-1), p.54-56, sha256:294df5ee4ab8f2a8cdb68535dd84a645de4e972e8f6c870a1bfff1daacc9a51d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-351-questions.pdf"
    - "CP 351 curated past exam solutions, p.80-82, sha256:9b75259780f5668a525a4feb4ab8f8f6761b26434f521077276f0b626341bb8d — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-solutions.pdf"
    - "CP 351 curated past exam workbook, tab QFI IRM S21 Q2b; QFI IRM S21 Q2c, sha256:5d28bb3f45dae8baae552e175276cbc027f70f7075e8bc5ebe4a20476b4be79e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-351/cp351-qfiirm-2021s-q2.md
---

You are a client risk manager at an asset management firm, where you are responsible for assisting clients in using risk metrics and other methods to uncover the market risks of their portfolios. One client is concerned about risks present in their CDO portfolio, which they currently model using a Gaussian copula.

## Part a (1.5 points)

(i) Explain two limitations of using the Gaussian copula for risk management of CDOs.

(ii) Describe an alternative approach to quantify the risk of a CDO portfolio using stress testing.

### Explanation

(i) Two limitations:

1. The Gaussian copula model exhibits no tail-dependence/default clustering; however, credit behavior of entities in CDOs can exhibit high tail dependence/default clustering.

2. Lack of modeling economic factors causing defaults weakens the ability to do stress testing.

(ii) Calibrate to a copula with tail dependence (t-copula, etc.) and analyze tail values of the stress test.

### Examiner Report

Candidates performed well on this part of the question. Most candidates provided at least two limitations with sufficient explanation to earn full credit. Some candidates defined a stress test as opposed to providing an alternative approach as the question requested and did not earn full credit.

## Part b (3 points)

This client also invests in two corporate bond portfolios, X and Y. They are concerned that large losses in one portfolio may frequently occur simultaneously with large losses in the other.

To assist the client, you gather a 9 month sample of loss data for each portfolio and calculate the Pearson correlation coefficient and Kendall's $\tau$, shown in the table below.

| $Month_i$ | $Loss_X$ | $Loss_Y$ |
|---|---|---|
| 1 | 30 | 390 |
| 2 | 9 | 230 |
| 3 | 400 | 400 |
| 4 | 28 | 280 |
| 5 | 3 | 301 |
| 6 | 10 | 308 |
| 7 | 22 | 302 |
| 8 | 0 | 0 |
| 9 | 35 | 398 |

| Risk Measure | Value |
|---|---|
| Pearson correlation coefficient | 0.398 |
| Kendall's $\tau$ | 0.722 |
| Spearman correlation coefficient | |

(i) Calculate the sample Spearman correlation coefficient.

(ii) Calculate the concordance for the first pair $(x_1, y_1)$.

(iii) Assess your client's concern using the risk measures above. Justify your response.

### Explanation

(i) Rank the values for x and y:

![Exhibit, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp351-qfiirm-2021s-q2-5.png)

Calculate the sample Pearson calculation on the ranks:

![Exhibit, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp351-qfiirm-2021s-q2-6.png)

(ii) Total concordance for the first pair can be found following the table

![Exhibit, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp351-qfiirm-2021s-q2-7.png)

(iii) The Pearson correlation coefficient measures the linear relationship between the losses, which can yield misleading dependency conclusions and is not appropriate to address the client's concerns. Spearman's correlation and Kendall's τ are rank correlation coefficients and better suited. They are both high, indicating high dependency and reinforcing the misleading potential of Pearson correlation which indicated a weak dependency. The high value of Kendall's τ from the sample suggests the losses are highly concordant, meaning large losses in one portfolio are associated with large losses in the other. Therefore, the client's concern is valid.

### Examiner Report

Candidate performance was fair on this question. Most candidates were able to calculate the Spearman correlation coefficient, however many candidates struggled to assess the client's concern using the risk measures.

## Part c (2.5 points)

The client manages their combined portfolio risks with a 95% CTE loss limit of \$200M. The client wishes to perform a reverse stress test. The joint dependency structure of the annual change in portfolio value $(N, M)$ is assumed to follow a Gumbel copula. You are also provided the following information:

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp351-qfiirm-2021s-q2-9.png)

- $p_{\mathrm{loss}}^{n}$ = Pr[N &lt; 0] = $p_{\mathrm{loss}}^{m}$ = Pr[M &lt; 0] = 1/ $e^{2}$
- $\mathrm{Loss}_{n}$ = $\mathrm{Loss}_{m}$ = \$100 Million ; losses are constant and independent

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp351-qfiirm-2021s-q2-10.png)

(i) Explain two reasons why a firm would use a reverse stress test.

(ii) Calculate the 95% CTE if an independence copula is used.

(iii) Determine the smallest value of Kendall's $\tau$ such that the limit is breached.

### Explanation

1. Working backwards from a stressed outcome to identify scenarios could reveal hidden vulnerabilities and key risks.

2. Reverse stress testing can provide meaningful risk insights for portfolios with significant positions in new markets or instrument types which do not yet have historical periods of stress to use as references/benchmarks.

(ii) Given an independence copula, the joint probability distribution is:

| Loss (Millions) | Probability |
|---|---|
| \$200 (Loss in Both Portfolios) | 1.83% = 1/$e^{2}$ \* 1/$e^{2}$ |
| \$100 (Loss in One Portfolio Only) | 23.40% = 1/$e^{2}$ \* (1-1/$e^{2}$) \* 2 |
| \$0 (No Loss in Either Portfolio) | 74.76% |

95% CTE = Average loss above the 95th percentile

The 95th percentile is in the \$100M loss probability mass.

95% CTE = [\$200 \* (1.83%) + \$100 \* (5% - 1.83%)] / 5% = \$137 Million

(iii) A CTE of \$200M means losses in both portfolios simultaneously. Solve for the joint probability of this occurrence to be at least 5%. Probability[N&lt;0, M&lt;0] >= 5%

Copula[1/$e^{2}$, 1/$e^{2}$] = EXP[-2 \* 2^(1-τ)] >= 5%

τ >= 1 - LN[-1/2 \* LN(5%)] / LN[2] = 0.41709

### Examiner Report

Candidates performed poorly on this question. Most candidates were able to describe reverse stress testing and appropriately explain at least one benefit. However, candidates performed poorly on the remainder of this part. Many candidates did not provide clear and logical work to support their answers.
