---
id: "ila201u-ilalfmu-2021s-q8"
exam: "Exam ILA-201U"
originally_exam: "Exam ILALFMU"
topic: "Regulatory Capital"
learning_objective: "Capital Management"
difficulty: medium
type: multi-part
year: 2021
session: Spring
wiki_link:
  - Concepts/Regulatory+Capital
  - Concepts/State+and+Federal+Insurance+Regulation
  - Concepts/Capital+Adequacy
points: 11
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:9fb764f1146583c80fc7061f03bc539f3c6a05f1435c813593d81654d96f8203
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-201u/ila201u-ilalfmu-2021s-q8.md
---

## Part a (1 point)

Describe two reasons why the NAIC might be interested in international perspectives regarding insurance regulation.

### Explanation

- To identify potential improvements in U.S. regulation that have inherent merit
- Might feel pressure to adopt certain methods/practices to meet international standards or forestall conflicts over regulatory equivalency
- To avoid further federal intrusions into state regulation by adopting reforms that are reasonably consistent with international standards and address perceived deficiencies in the current U.S. regulatory system

### Examiner Report

The question was testing the candidates' understanding of NAIC required capital, including its shortcomings, strengths and use. Candidates generally performed well on this question.

Full credit was received for describing two reasons. Below are a sample of acceptable reasons. Other appropriate reasons not listed received full credit.

## Part b (2 points)

With respect to the NAIC's approach to determining RBC requirements as described in The Modernization of Insurance Company Solvency Regulation in the US:

(i) (1 point) Describe two criticisms of the approach.

(ii) (1 point) Describe the NAIC's response to each criticism above.

### Explanation

(i)

- Lack of Group level supervision; Walls and Windows approach not performing well for insurance companies
- Static formulas don't adequately measure some risks
- Mis-sizes risk at the company level because it is not geared to individual company characteristics
- Omits some risks that are quantifiable

(ii)

- Group level supervision: Walls and Windows approach proved to work as designed during the 2008 crisis
- Static formulas: will consider refinements to asset, investment and credit risk charges
- Mis-sizing: lower priority and generally opposed to any solution requiring dynamic modeling
- Omissions: will consider addition of an explicit risk charge for property-casualty catastrophe risk

### Examiner Report

Full credit was received for describing two criticisms and the NAIC's response to them. Generally, candidates performed better on part (i) than on part(ii). Shown below are a sample of criticisms that received full credit.

## Part c (2 points)

Describe two positive outcomes and two negative outcomes that could potentially occur if the NAIC decided to increase RBC requirements.

### Explanation

Potential positive outcomes:

- Fewer insolvencies
- Increased consumer confidence in the insurance industry
- Increased investor confidence in the insurance industry
- Potential negative outcomes:
- Higher costs or reduced benefits for consumers
- Inefficient use of capital
- Unwarranted company and regulatory actions

### Examiner Report

Full credit was received for describing two positive outcomes and two negative outcomes. Shown below are a sample of the outcomes that received full credit.

## Part d (6 points)

MSP Life is a U.S. life insurance company. MSP's inforce block consists of ordinary whole life insurance and individual fixed deferred annuities. Some of the annuities allow the contract holder to withdraw funds at book value with no surrender charge, whereas the rest of the annuities apply a market value adjustment to withdrawals.

You are given the following RBC information for MSP (in millions):

| Asset Risk Affiliated | 2 |
|---|---|
| Asset Risk Unaffiliated | 10 |
| Asset Risk Other | 5 |
| Amount of insurance inforce for ordinary life | 7,500 |
| Reserves for ordinary life | 500 |
| Reserves for annuity contracts with a market value adjustment | 200 |

| Reserves for annuity contracts with a book value withdrawal and no surrender charge | 100 |
|---|---|
| Business Risk | 10 |
| Total Adjusted Capital (TAC) | 40 |
| Policy loans | 0 |

Authorized Control Level (ACL) RBC formula:

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ila201u-ilalfmu-2021s-q8-1.png)

| Insurance Risk Net Amount at Risk | RBC Factor |
|---|---|
| First 500 million | 0.0023 |
| Next 4,500 million | 0.0015 |
| Next 20,000 million | 0.0012 |
| Over 25,000 million | 0.0009 |

| Interest Rate Risk Risk Category | RBC Factor |
|---|---|
| Low | 0.0077 |
| Medium | 0.0154 |
| High | 0.0308 |

### Explanation

(i) Calculate the ACL RBC for MSP. Show all work.

(ii) Describe the regulatory action triggered by MSP's RBC ratio. Show all work.

(i) C0 = Asset Risk Affiliated = 2 million

C1CS = Asset Risk Unaffiliated = 10 million

C1o = Asset Risk Other = 5 million

NAR = Net Amount at Risk =

Amount of insurance in force for ordinary life - Reserves for ordinary life =

7,500 million - 500 million = 7,000 million

C2 = Insurance Risk =

MIN [ 500 million, NAR] x 0.0023 +

MAX [0, MIN (4,500 million, NAR - 500 million)] x 0.0015 + MAX [0, MIN (20,000 million, NAR - 5,000 million)] x 0.0012 + MAX [0, NAR - 25,000 million] x 0.0009 = (500 x 0.0023) + (4,500 x 0.0015) + (2,000 x 0.0012) + (0 x 0.0009) = 10.3 million

Low Risk Reserves =

Reserves for ordinary life +

Reserves for annuity contracts with a market value adjustment =

500 million + 200 million = 700 million

Medium Risk Reserves = 0

High Risk Reserves =

Reserves for annuity contracts with a book value withdrawal and no surrender charge = 100 million

C3a = Interest Rate Risk = (Low Risk Reserves x 0.0077) + (Medium Risk Reserves x 0.0154) + (High Risk Reserves x 0.0308) = (700 x 0.0077) + (0 x 0.0154) + (100 x 0.0308) = 8.47 million

C3b = Health Credit Risk = 0 (MSP has no health products)

C3c = Market Risk = 0 (MSP has no variable products)

C4a = Business Risk = 10 million

C4b = Health Administrative Expense Risk = 0 (MSP has no health products)

ACL RBC = 0.5 x {2 million + 10 million +

[(5 million + 8.47 million)^2 + (10 million + 0)^2 + (10.3 million)^2 + 0^2 + 0^2]^0.5} =

15.84 million

(ii)

RBC ratio = TAC / ACL RBC = 40 million / 15.84 million = 2.52

A common alternative formula not discussed in the source material uses Company Action Level (CAL) RBC in the denominator instead of ACL RBC. Credit was awarded for either definition. Under the alternative definition:

RBC Ratio = TAC / CAL RBC =

TAC / (2 x ACL RBC) = 40 million / 31.69 = 1.26

A trend test is triggered when TAC is at least 200% but less than 300% of ACL RBC (or, alternatively, at least 100% but less than 150% of CAL RBC)

MSP must perform a trend test

### Examiner Report

On part (i), candidates generally struggled with determining the correct NAR for the C2 calculation and the correct reserve risk classifications (low/medium/high) for the C3a calculation. On part (ii), partial credit was received if the candidate made errors in part (i) but determined the RBC ratio and corresponding regulatory action using the correct formula and the calculated ACL RBC from part (i).
