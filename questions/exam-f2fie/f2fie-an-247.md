---
id: "f2fie-an-247"
exam: "Exam F2FIE"
topic: "Big Data"
learning_objective: "Machine learning, neural networks, application of blockchain on insurance"
difficulty: hard
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Big+Data
  - Concepts/Actuarial+Control+Cycle
  - Concepts/Data+Preparation
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f2fie-b
  content_hash: sha256:83dc1a39da283b7711a3770ade7c213c82dffb8a0afeef3b8109496dfde8e130
  sources:
    - "American Academy of Actuaries, Big Data and the Role of the Actuary (2018), whole document, sha256:e49569581e9e2c6d273adb36ffb55020b1c1499efbca2c08c5b353019da74fda — https://www.actuary.org/wp-content/uploads/2018/06/BigDataAndTheRoleOfTheActuary.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2fie/f2fie-an-247.md
---

A home insurer wants to use data from water sensors in 60,000 houses to price water damage. The sensors send a reading every minute. Customers got one free if they asked for it.

## Part a (3 points)

Describe the insurer's project in the three stages of the actuarial control cycle, with one task in each stage.

### Explanation

**Sample answer**

- **Define the problem.** Decide what the answer will change, such as a discount for low-risk houses. Check that customers agreed to the use of their readings for pricing.
- **Design the solution.** Reduce the readings to one row for each house and year, join them to policies and claims, fit a model on some of the data and test it on the rest.
- **Monitor the results.** After launch, compare actual with expected claims by score. Watch for changes in the sensors or in who asks for them, and return to the first stage if the results drift.

**What earns credit:** each stage with a task that belongs to this project.

## Part b (3 points)

Explain three problems the insurer must deal with when it prepares the data.

### Explanation

**Sample answer**

1. **Different units.** There are about half a million readings a year for each house, and claims are recorded by policy. The readings have to be summarized, for example as the number of hours with an unusual flow.
2. **Missing readings.** A sensor may lose power or its connection, sometimes because of the leak itself. Filling gaps with "no flow" would hide the cases that matter, so the gap should be kept as a variable of its own.
3. **Matching.** Addresses may be written differently in the two systems, and customers move. Wrong matches weaken any real relationship.

**What earns credit:** three problems specific to this data, each with what to do.

## Part c (2 points)

An executive says, "With billions of readings we don't need to worry about bias." Evaluate this.

### Explanation

**Sample answer**

The number of readings reduces random error in what is measured for these houses. It does nothing about which houses are in the sample. Customers who asked for a sensor may be more careful, or may have had leaks before, so their claims can differ from other customers'. The real sample is 60,000 houses that chose to take part. The model needs a check on houses without sensors before it is used for them.

**What earns credit:** size against selection, and a consequence for using the model on other customers.

Source: American Academy of Actuaries, [*Big Data and the Role of the Actuary*](https://www.actuary.org/wp-content/uploads/2018/06/BigDataAndTheRoleOfTheActuary.pdf) (June 2018). The insurer and its figures are the solution's own.
