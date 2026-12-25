---
id: "cia-acia-capstone-2025s-q8"
exam: "Exam ACIA-CAPSTONE"
topic: "Risk Measure"
learning_objective: "A4. Actuarial mathematics"
difficulty: hard
type: multi-part
year: 2025
session: Spring
wiki_link:
  - Concepts/Risk+Measure
  - Concepts/Aggregate+Loss+Model
  - Concepts/Tail+Weight
  - Concepts/Negative+Binomial+Distribution
  - Concepts/Panjer+Recursion
points: 25
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk3
  content_hash: sha256:f1dde63569703aa63f6020f01f39d2340133b11cac0f551ca52658e7b6e5a296
  sources:
    - "CIA, ACIA Capstone Exam, May 2025, specialized short-term part, sha256:2de4ebc2eb6cb3e853068b19c8635fffa73e5c32e072a5b66bcda160eb3d6f9d — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=623667&fid=623668"
    - "CIA, ACIA Capstone Exam, May 2025, sample solutions (zip of a PDF and three workbooks), sha256:6e3770d92ce6103278044e4f75a8f2d1479bfd80bcfe539140f2290b41f81c4a — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=638620&fid=638622"
  open_findings: 2
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/cia-acia-capstone-2025s-q8.md
---

*Specialized Short-term Question 2*

In your role as an actuarial analyst at ABC Insurance, you have been tasked by your actuarial manager, Angela, to assess the risk of a dental plan offered to Conduct Inc., a medium-sized company. To perform this risk assessment, you inherited last year's work from a former team member who has since left the company. You are told that this work was peer-reviewed (including the R code that Angela shared with you in the file "2024 dental work.R"), and you are therefore asked to build upon it assuming its accuracy.

Last year, the annual aggregate claim amount S for this dental insurance portfolio was assumed to be of the form

![Equation, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-acia-capstone-2025s-q8-1.png)

where

- the number of claims N follows a Poisson distribution with mean 40; and

![Equation, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-acia-capstone-2025s-q8-2.png)

(also independent of N), with a discretized Pareto distribution with probability mass function

![Exhibit, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-acia-capstone-2025s-q8-3.png)

![Equation, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-acia-capstone-2025s-q8-4.png)

Given that N is an (a, b, 0) distribution, your former colleague had previously coded in R a recursion to evaluate the probability mass function of S (namely, the R function "CPrecursion" in the R file "2024 dental work.R"). This R file

![Equation, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-acia-capstone-2025s-q8-5.png)

defined on non-negative integers. As you know, the VaR is defined as

![Equation, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-acia-capstone-2025s-q8-6.png)

S. You are told that the VaR at a confidence level of 95% is used for reserving purposes.

For this year, the size of the portfolio has increased by 20%, and consequently the mean claim frequency is expected to increase by the same percentage.

## Part a (8 points)

First, your manager recommends assuming that the number of claims N follows a Poisson distribution with mean 48. All else remains the same as last year.

**(i)**

![Equation, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-acia-capstone-2025s-q8-7.png)

aggregate claim. Please copy your code as well as the output in the textbox in Brightspace to provide your answer.

**(ii)** (6 points) Leo, an executive at ABC Insurance, is puzzled by this year's VaR. Leo, who does not have an actuarial background, was convinced that this year's VaR would simply be 1.2 times last year's VaR. Write a short email (maximum 200 words) to Leo to explain why his reasoning was erroneous. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

**(i)** Code:

VaRf(CPrecursion(lambda=48,alpha=3,theta=50,maxS=6000),kappa=0.95) Output:

> VaRf(CPrecursion(lambda=48,alpha=3,theta=50,maxS=6000),kappa=0.95) [1] 1798

So we can say that the VaR at k=0.95 of this model is equal to 1798

**(ii)** No solutions deemed sufficient were available.

*Solution by Actuarial Notes (not yet checked by a person). The CIA published no answer to (ii). Its figures are computed from the question's own data, not typed.*

**(ii)**

To: Leo

Subject: Why the VaR didn't rise by 20%

Hello Leo,

You are right about the average. With 20% more claims expected, average annual claims go up by 20%, from about 1,000 to 1,200.

The VaR has a second piece: a cushion on top of the average, for a bad year. The cushion doesn't grow as fast. In a larger group, some people's high claims are offset by other people's low claims, so total claims are steadier compared with their size.

| | Last year | This year | Change |
|---|---|---|---|
| Average claims | 1,000 | 1,200 | +20% |
| Cushion | 546 | 598 | +10% |
| VaR | 1,546 | 1,798 | +16% |

Multiplying last year's VaR by 1.2 gives about 1,855, which assumes the cushion also grows by 20%. We would hold more than the 95% level needs.

It also works the other way: if the group shrinks, the reserve won't fall as fast as the number of members.

Please call me if you would like to go through this together.

## Part b (17 points)

After a thorough analysis of the claim frequency data, the modelling team got back to your manager, Angela, and made the recommendation to use a negative binomial model for the number of claims N with a

![Equation, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-acia-capstone-2025s-q8-8.png)

is far superior for the negative binomial model than the Poisson model. Angela informs you of this new modelling assumption. All else remains the same.

**(i)** (3 points) Under this new modelling assumption, do you expect the VaR for large values of the

![Equation, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-acia-capstone-2025s-q8-9.png)

reasoning (assuming you are providing these explanations to one of your actuarial peers). Please use the textbox in Brightspace to provide your answer.

**(ii)**

![Equation, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-acia-capstone-2025s-q8-10.png)

aggregate claim S. Please copy your code as well as the output in the textbox in Brightspace to provide your answer.

**(iii)** (6 points) Leo, the company executive, recently came back from a conference where he heard of the concept of Tail Value at Risk (TVaR) for the first time. At the conference, he learned that TVaR, which is defined as

![Equation, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-acia-capstone-2025s-q8-11.png)

can be used as an alternative to VaR for reserving purposes. However, he is not sure about what the impact of making this change would be (assuming that the confidence level κ of the TVaR risk measure will remain the same as the one they currently use for VaR, i.e., 95%). He came to you with a request to write him a brief email (maximum 200 words) highlighting this impact. In the same email, he asked you to provide him with one advantage and one disadvantage of making this change. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

**(i)** The new VaR is going to increase for large value. Both law will have the same mean because they are fit on the same data, because of that the negative binomial distribution will have a higher variance then the poisson law. This is true since we know that negative binomial law has a higher variance then mean. This will results in the negative binomial law having a heavier tail then the poisson law. Witch will ultimately results, in the quantile and VaR for large k value being bigger for the negative binomial law.

**(ii)**

Code:

# discretizing continuous law maxS=10000 alpha=3 theta=50

for (k in 1:maxS){

vect&lt;-1:maxS sev\_pmf&lt;-c() sev\_pmf[1]&lt;-1-((theta/(0.5+theta))^alpha) sev\_pmf[vect+1]&lt;-((theta/(vect-0.5+theta))^alpha)-

((theta/(vect+0.5+theta))^alpha)

}

#take into account that E[N] still equal to 48 since we are modelling the same thing, because if not r can take any value r &lt;- 480 b &lt;- 0.1

# Probability at 0 = Pn(fx(0))

S0 &lt;- (1-(b\*(sev\_pmf[1]-1)))^(-r)

#parameter m &lt;- 10000 a &lt;- b/(1+b) b &lt;- (r-1)\*(b/(1+b)) s &lt;- numeric(m+1) s[1] &lt;- S0

Sx &lt;- sev\_pmf # discrete frequency law

#recursion formula for (i in 1:m)

{ w &lt;- numeric(min(i, m)) for (j in 1:min(i,m)) {

w[j] &lt;- ((a + b \* (j/i)) \* Sx[j+1] \* s[i-j+1] )/(1-(a\*Sx[1]))

} s[i+1] &lt;- sum(w)

} sum(s)

######Documentation: the VaRf function (see below) returns the Value-at-Risk of a rv S defined on the non-negative integers. The function has the following inputs:

#pmf is a vector of the values of the pmf of the rv S

#kappa is the desired confidence level of the Value-at-Risk (must be be-tween 0 and 1)

VaRf&lt;-function(pmf,kappa){

VaR&lt;-min(which(cumsum(pmf)>=kappa))-1

return(VaR)

}

VaRf(s,kappa=0.95)

Output:

> sum(s)

[1] 0.9999912

> VaRf&lt;-function(pmf,kappa){ + + VaR&lt;-min(which(cumsum(pmf)>=kappa))-1 + + return(VaR) + }

> VaRf(s,kappa=0.95)

[1] 1806

With this output, we can see that the new VaR is 1806. I redid the code since it was easier for me, but I tested it for the poisson law and the result were the same. I reused the same method-ology

**(iii)**

To: Leo

From: [Participant]

Subject: VaR explanation

Hi Mr. Leo,

The impact of changing the risk measure for the TVaR at a similar k level would be that the reserving needed would increase. It his easy to see since when looking at the TVaR formula we can see that this measure represent the expected value of all the x value greater than the VaR. That would mean that more capital would be needed for reserving . The TVaR is a great mesure to use when we are expecting large losses since it estimates the average capital needed for losses larger than the VaR. If the VaR is used and a large loss occurred no capital would have been saved for that loss and the company could face some problem. So, the advantage the TVaR is that we are better protected if large losses occurred, but getting approval from stakeholders to change the measure used from reserving could be difficult. This could be even more difficult since at the same confidence level the measure his higher. The TVaR his also a bit more difficult to calculate then the VaR.

Please let me know if you had any other question

> [!warning] Errors in this answer
>
> *Found by Actuarial Notes (not yet checked by a person). The answer above is printed as the CIA published it.*
>
> - In (iii), a reserve set at the VaR isn't lost when a larger loss occurs. It still covers the loss up to the VaR. What the VaR doesn't show is how much larger the loss could be.
