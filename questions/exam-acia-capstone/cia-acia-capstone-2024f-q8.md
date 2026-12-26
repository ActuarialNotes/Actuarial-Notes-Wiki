---
id: "cia-acia-capstone-2024f-q8"
exam: "Exam ACIA-CAPSTONE"
topic: "Aggregate Loss Model"
learning_objective: "A4. Actuarial mathematics"
difficulty: hard
type: multi-part
no_solution: true
year: 2024
session: Fall
wiki_link:
  - Concepts/Aggregate+Loss+Model
  - Concepts/Risk+Measure
  - Concepts/Coverage+Modifications
  - Concepts/Normal+Distribution
points: 25
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-26
  last_checked_by: agent:validate-v1
  content_hash: sha256:6eae22822441c9cc30673f1208678e2c703e72017bde97e729cc9130f14847a3
  sources:
    - "CIA ACIA Capstone Exam, September 2024 paper, Question 8, p.19-20, sha256:3f18b295e34b1604533198a9a5321f30f2cc09a7a63616e0ded87acd9ade16ca — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=616952&fid=616953"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/cia-acia-capstone-2024f-q8.md
---

*Specialized Short-term Question 2*

As an actuarial analyst at ABC Insurance, your manager, Julie, has asked you to make recommendations on the pricing of a commercial policy for a new medium-size client, DeliveryInc. The client is looking for coverage on a fleet of commercial vehicles.

Given your expertise in the collective risk model and its extensive use within your pricing team, you will use this modelling approach to model the aggregate payment $S$ for the first policy year. Hence, S is defined as

![Exhibit, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-acia-capstone-2024f-q8-1.png)

where N is the number of payments over the first policy year, and the payment amounts $X_{1}$, $X_{2},$ ... is a sequence of independent and identically distributed random variables, also independent of N.

You notice another client in the commercial portfolio with a similar risk profile. As such, you begin your analysis with their existing model by assuming that N is Poisson distributed with mean λ = 35 and the loss amounts have a Pareto distribution with parameters

α = 3 and $\theta$ = 1,000.

## Part a (5 points)

Find the premium $P$ to be charged to DeliveryInc if ABC Insurance's policy is to set

![Equation, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-acia-capstone-2024f-q8-2.png)

where $\mathrm{E}[S]$ is the expected value of $S$ and $\mathrm{Var}[S]$ is the variance of $S$. Submit your answer by uploading the completed Excel file "Sept 2024 ACIA-C, Short Term Question 2.xlsx", tab 'Part (a)'.

### Explanation

No answer yet. The CIA published this paper without solutions.

## Part b (4 points)

The underwriting team conducted an internal review of DeliveryInc to better assess its risk profile. This review is a standard company practice before sending an insurance quote.

Julie and you received a copy of their report. Their main conclusion is that the risk profile is slightly higher than initially thought. Going over the details of this report, Julie and you decide to continue using the same modelling assumptions but change the model for the number of payments N. To better capture DeliveryInc's risk profile, you agree to use a negative binomial distribution for $N$ with the same mean as the Poisson model in (a) but with a variance that is 20% higher. Find the revised premium. Submit your answer by uploading the completed Excel file "Sept 2024 ACIA-C, Short Term Question 2.xlsx", tab 'Part (b)', which was provided above.

### Explanation

No answer yet. The CIA published this paper without solutions.

## Part c (11 points)

Julie is now inquiring about the extreme risk related to this insurance policy. She proposes to quantify it by using the value-at-risk of the aggregate payment $S$ at a 95% level; that is,

$\mathrm{VaR}_{0.95}(S) = \mathrm{inf}\{s\in \mathbb{R}:\mathrm{P}[S\leq s] \geq 0.95\}.$

Rather than trying to derive value-at-risk using the cumulative distribution function of S, a senior member of your team, Eric, recommends "simulating realizations of the aggregate payment $S$ and approximating the cumulative distribution function of $S$ by the resulting empirical distribution." Consequently, you approximate $\mathrm{VaR}_{0.95}(S)$ by using the empirical distribution. Eric provides an R script he developed with the above compound Poisson model for $S$:

```text
install.packages("actuar")
library(actuar)
simul <- function(nbsim=50000, lambda=35, alpha=3, theta=1000)
{
   samplesimul <- c()
   freq <- rpois(nbsim,lambda)
   for (i in 1:nbsim){
      samplesimul[i] <- sum(rpareto(freq[i], alpha, theta))
   }
   return(samplesimul)
}
simul()
```

**(i)** (4 points) Make the necessary modifications to this R script to simulate 50,000 realizations of the compound negative binomial given in Part B. Then, run the simulation. Include your R script in the Brightspace textbox.

**(ii)** (2 points) Based on the 50,000 realizations that you generated in Part (i), approximate $\mathrm{VaR}_{0.95}(S)$ and explain how you identify this value. Please use the Brightspace textbox to provide your answer.

**(iii)** (5 points) Your term as an actuarial analyst in the pricing department is coming to an end. You are working on documentation so that the next actuarial analyst can continue the work. Write a brief 200-word summary of the work done so far making sure to discuss the purpose of the work, the approach taken to address the question, the current status of the project, and potential next steps and any outstanding questions. Please use the Brightspace textbox to provide your answer.

### Explanation

No answer yet. The CIA published this paper without solutions.

## Part d (5 points)

A senior executive, Paul, questions the necessity of using simulations to identify this value-at-risk. Instead, the executive has been told by a friend that "a normal approximation should be adequate to assess the tail of the distribution of the aggregate payment $S$." Briefly state whether you agree with this statement, including a rationale for your decision; your answer must include an approximate value-at-risk under the normal approximation. Please use the Brightspace textbox to provide your answer.

### Explanation

No answer yet. The CIA published this paper without solutions.
