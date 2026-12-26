---
id: "f2fie-an-250"
exam: "Exam F2FIE"
topic: "Feature Engineering"
learning_objective: "Machine learning, neural networks, application of blockchain on insurance"
difficulty: hard
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Feature+Engineering
  - Concepts/Data+Preparation
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f2fie-b
  content_hash: sha256:fba17a0744a9a627803746d7f25299dcb63eb598a1e1632135299ae01a2ab197
  sources:
    - "scikit-learn, Preprocessing data, on encoding categories, sha256:0d90381c7e5cb0f62efbc50d4f49000064a2be17c83057636721da8259176b73 — https://scikit-learn.org/stable/modules/preprocessing.html"
    - "American Academy of Actuaries, Big Data and the Role of the Actuary (2018), on preparing data, sha256:e49569581e9e2c6d273adb36ffb55020b1c1499efbca2c08c5b353019da74fda — https://www.actuary.org/wp-content/uploads/2018/06/BigDataAndTheRoleOfTheActuary.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2fie/f2fie-an-250.md
---

An analyst is building a model for the chance that a home policy has a claim next year. The raw data for each policy has these fields:

| Field | Example |
| :--- | :--- |
| Date the house was built | 1987-05-01 |
| Date of last roof replacement | 2016-09-12, or blank |
| Sum insured | \$420,000 |
| Floor area | 1,900 square feet |
| Postal code | One of 9,400 |
| Notes from the last inspection | Free text |

## Part a (3 points)

Propose three features built from these fields that are likely to predict better than the raw fields, with the reason for each.

### Explanation

**Sample answer**

1. **Age of the roof** at the start of the policy year. An old roof leaks, and the date alone doesn't show how old it is in the year being modelled. If the field is blank, use the age of the house, with a flag that says so.
2. **Sum insured for each square foot.** It separates costly finishes from large houses. A low figure may mean that the house is underinsured.
3. **Number of claims for each house in the postal code's region over the past five years,** which turns a code with 9,400 values into one number with a meaning.

**What earns credit:** three features that can be built from the table, each with a reason related to claims.

## Part b (2 points)

The analyst turns the postal code into 9,399 indicator variables. Explain the problem and suggest another way.

### Explanation

**Sample answer**

Most codes have only a few houses, so each indicator's coefficient is based on very little data and fits noise. The model also becomes slow.

The analyst can group codes into larger regions, or replace each code with its average claim rate, pulled towards the overall average when the code has few houses. Regularization also helps.

**What earns credit:** too little data for each level, and a workable alternative.

## Part c (3 points)

Regional claim rates are worked out from all years, including the year being predicted. Explain the fault and how to correct it, and describe one sign of it that the analyst would see.

### Explanation

**Sample answer**

The feature contains the answer. A house that had a claim in the year being predicted raises its own region's rate, most of all in a small region. This is leakage. The model learns from information that won't exist when a real policy is priced.

The rate for each year must use only claims known before that year starts. In testing, the rates have to be worked out from the training part alone.

A sign of the fault is a model that is much more accurate in testing than in use, or in which this feature is far stronger than all the others.

**What earns credit:** the use of the target, the correction by date, and one realistic sign.

Source: scikit-learn, [Preprocessing data](https://scikit-learn.org/stable/modules/preprocessing.html), on encoding categories; American Academy of Actuaries, [*Big Data and the Role of the Actuary*](https://www.actuary.org/wp-content/uploads/2018/06/BigDataAndTheRoleOfTheActuary.pdf) (June 2018), on data quality. The figures are the solution's own.
