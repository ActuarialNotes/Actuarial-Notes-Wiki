---
id: "cas8-practice-1"
exam: "Exam 8"
topic: "Credibility"
learning_objective: "Classification Ratemaking"
difficulty: medium
type: multi-part
wiki_link:
  - Concepts/Credibility
  - Concepts/Experience+Rating
  - Concepts/Rating+Class
  - Concepts/Frequency
points: 2
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:28d17e23b51cc922bb1ac2b656367513a249aee5e6227de1695a063b439e3bb2
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-8/cas8-practice-1.md
---

| Class | Z 3+ Accident Free Years | Claims | Earned Premium at Present Rates | Earned Car Years |
|---|---|---|---|---|
| A | See below | See below | See below | See below |
| B | 18.6% | 650 | 250,000 | 1900 |
| C | 22.7% | 850 | 500,000 | 2500 |

![Additionally, the following information about the entirety of class A is given:](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cas8-practice-1-1.png)

| Accident Free Years | Claims | Earned Premium at Present Rates | Earned Car Years |
|---|---|---|---|
| 3+ | 525 | 750,000 | 3,000 |
| 2 | 200 | 250,000 | 1,600 |
| 1 | 70 | 50,000 | 500 |
| 0 | 500 | 300,000 | 3,000 |

![Assume frequency follows a Poisson distribution](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cas8-practice-1-2.png)

## Part a (1 point)

Calculate the credibility for an exposure in Class A with 0 accident-free years.

### Explanation

| Class A Claims | EP | ECY |
|---|---|---|
| 1,295 | 1,350,000 | 8,100 |

| Group Mod | 1.7374517 |
|---|---|
| Overall Claims Freq | 0.1598765 |
| R | 6.7681436 |

Z: 0.1278491

## Part b (1 point)

Evaluate which class is the most homogeneous using a ratio of credibility to frequency.

### Explanation

|  | Z3+ | Claims | Earned Car Years | Class Frequency | Ratio |
|---|---|---|---|---|---|
| Class A | 0.2702702703 | 1,295 | 8,100 | 0.1598765432 | 1.690493582 |
| Class B | 0.186 | 650 | 1900 | 0.3421052632 | 0.5436923077 |
| Class C | 0.227 | 850 | 2500 | 0.34 | 0.6676470588 |

Class B has the lowest ratio of credibility to the overall class frequency, thus most homogeneous class

### Examiner Report

Reference: Bailey, R.A. and Simon, L.J., "An Actuarial Note on the Credibility of Experience of a Single Private Passenger Car," PCAS LXVI, 1959 (pg 160 & 163)

Selection Criteria: This is a straightforward example of a Bailey-Simon question.

Pitfalls / Mistakes: A common mistake is to use earned car years in frequency portion of calculation instead of premium
