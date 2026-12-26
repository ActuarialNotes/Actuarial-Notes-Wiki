---
id: "cia-f3ret-2025s-q10"
exam: "Exam F3RET"
topic: "Risk Measure"
learning_objective: "Mathematics of financial risks"
difficulty: hard
type: multi-part
year: 2025
session: Spring
wiki_link:
  - Concepts/Risk+Measure
  - Concepts/Stress+Testing
  - Concepts/Risk+Appetite
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3ret2
  content_hash: sha256:68b517df73f1b890f8403f8c758e85b0083ddbf8b06f5cf94634fa7590dd9a28
  sources:
    - "CIA, April 2025 F3RET exam, sample solutions and workbook (zip), sha256:694e6fc1ebae4ad9914b58ae9a7563b59a6298d5924bd04fe4e452aa3567d43d — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816706&fid=816707"
    - "CAPSA, Guideline No. 10, Guideline for Risk Management for Plan Administrators (9 September 2024), section 4, p. 7, sha256:21c72e83309f509d67aaea541378d7db5147d75f6354050615ad5a97f4a94b7a — https://www.capsa-acor.org/Documents/View/2101"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3ret/cia-f3ret-2025s-q10.md
---

A pension actuary is considering using a coherent risk measure to articulate the risk appetite of the fund. Let:

![Equation, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-f3ret-2025s-q10-1.png)

The actuary is considering the following risk measures:

1. Risk measure 1: The variance of the loss distribution

2. Risk measure 2: The standard deviation of the loss distribution

3. Risk measure 3: The value at risk of the loss distribution

4. Risk measure 4: The tail value at risk of the loss distribution

And for any two losses X and Y for which variances exist, you may assume that:

![Equation, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-f3ret-2025s-q10-2.png)

## Part a (5 points)

Perform the following tasks:

**(i)** (1.25 points) Show that the variance (risk measure 1) fails the subadditivity property of risk measures. Please use the textbox in Brightspace to provide your answer.

**(ii)** (1.25 points) Show that the standard deviation (risk measure 2) does not fail the subadditivity property of risk measures. Please use the textbox in Brightspace to provide your answer.

**(iii)** (1.25 points) Outline and explain one advantage and one disadvantage of the value at risk (risk measure 3). Please use the textbox in Brightspace to provide your answer.

**(iv)** (1.25 points) Outline and explain one advantage and one disadvantage of the tail value at risk (risk measure 4). Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote partly in French; their answer as the CIA published it is below.*

**(i)** the subadditivity principle is that the the risk measure when merging portfolios cannot increase. For variance:

Var(X) + Var(Y) = Var(X) + Var(Y) + 2\*Cov(X,Y).

If the covariance / correlation is positive, the combination is greater -- violating the subadditivity principle

**(ii)** standard deviation subadditivity

SD(X+Y) = sqrt [ var(X)+var(Y) + 2cov(X,Y) ]

compared with SD(X) + SD(Y) = sqrt(Var(X)) + sqrt(Var(Y))

They will be equal when X and Y are perfectly positively correlated, and lower in all other cases (never greater -- satisfying subadditivity)

**(iii)** Simple, and easy to understand and to communicate to senior management

It is not a coherent risk measure

**(iv)** The TVaR takes into account not only the point estimate given by the VaR, but also the tail.

More complex to calculate and less well understood. Harder to explain to people who aren't in actuarial work

> [!warning] Errors in this answer
>
> *Found by Actuarial Notes (not yet checked by a person). The answer above is printed as the CIA published it.*
>
> - In (i), the left side of the equation should be Var(X+Y). As printed, it says that a sum equals itself plus twice the covariance. The conclusion is right: when the covariance is positive, Var(X+Y) is more than Var(X) + Var(Y), so the variance isn't subadditive.

> [!quote]- Original answer (French)
>
> **(i)** the subadditivity principle is that the the risk measure when merging portfolios cannot increase. For variance:
>
> Var(X) + Var(Y) = Var(X) + Var(Y) + 2\*Cov(X,Y).
>
> If the covariance / correlation is positive, the combination is greater -- violating the subadditivity principle
>
> **(ii)** standard deviation subadditivity
>
> SD(X+Y) = sqrt [ var(X)+var(Y) + 2cov(X,Y) ]
>
> compared with SD(X) + SD(Y) = sqrt(Var(X)) + sqrt(Var(Y))
>
> They will be equal when X and Y are perfectly positively correlated, and lower in all other cases (never greater -- satisfying subadditivity)
>
> **(iii)** Simple et facile à comprendre et communiquer à la haute direction
>
> Elle n'est pas une mesure de risque cohérente
>
> **(iv)** La TVaR ne prend pas seulement en compte l'estimation ponctuelle indiquée par la VaR, mais également la queue.
>
> Plus complexe à calculer et moins bien comprise. Plus difficile à expliquer à des personnes qui ne sont pas en actuariat

## Part b (1 point)

You are in charge of advising the pension regulator in a developing nation. Currently, the regulator assesses the solvency of the fund by analyzing the standard deviation of the asset portfolio backing the pension obligation. The regulator is hoping you may recommend a stress test that would challenge the results obtained from assessing the volatility of the asset portfolio's returns. Consider that the average pension fund in this developing nation exhibits the following characteristics:

- The average participant age is 40.
- The retirement age is 65.
- The pension obligations include (i) early retirement from age 55, (ii) lump-sum option, (iii) cost-of-living adjustment.
- The asset portfolio includes equity and equity derivatives, fixed-income securities and alternative assets.

Perform the following tasks:

**(i)** (0.25 points) Explain why it is necessary to supplement a risk measure with a stress test in assessing the overall risk exposure of a pension fund. Please use the textbox in Brightspace to provide your answer.

**(ii)** (0.75 points) Recommend a stress test under which you would assess the robustness of the pension asset to meet the pension's obligations. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

**(i)** A stress test is necessary since it provides information on the risk generated in adverse scenarios. This helps the plan better prepare and manage its actions to prevent the risk.

**(ii)** Given that the regulator appears to be concerned with the solvency of the fund. I would recommend a stress test that observes the funded status under a plan termination scenario when interest rates have decreased and there is a high lump-sum election. That way, the stress test also incorporates some interrelatedness of the risks faced by the plan (lower interest rates, likely higher lump sum payments, and higher liquidity demands)
