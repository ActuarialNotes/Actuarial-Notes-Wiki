---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f2fie-b
  content_hash: sha256:3a7294721d7c831175af61318eb1838dcdd49b33d17a6ed52b972742bc8a7317
  sources:
    - "American Academy of Actuaries, Big Data and the Role of the Actuary (2018), whole document, sha256:e49569581e9e2c6d273adb36ffb55020b1c1499efbca2c08c5b353019da74fda — https://www.actuary.org/wp-content/uploads/2018/06/BigDataAndTheRoleOfTheActuary.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Big Data.md
---

**Big Data** is data so large, so fast or so mixed in kind that ordinary methods can't store and analyze it. The term also covers the tools for handling it. The American Academy of Actuaries describes it with five words beginning with V:

| | Meaning | Insurance example |
| :--- | :--- | :--- |
| Volume | There is a great deal of it | Every second of every trip from a car's sensor |
| Velocity | It arrives quickly and may need an answer at once | A quote while the customer waits |
| Variety | It comes in different forms | Claim notes, photographs and location |
| Veracity | Its reliability is uneven | Addresses typed in different ways |
| Value | It must be useful for something | A rating variable that predicts claims |

## Steps and the control cycle

The [[Actuarial Control Cycle|actuarial control cycle]] has three stages, which define a problem, design a solution and monitor the results. A project on big data follows them:

1. **Define the question** and what decision the answer will change. *(Problem)*
2. **Collect the data**, and check that it may be used for this purpose. *(Problem)*
3. **Clean and prepare** it by correcting errors, filling gaps and joining the sources. *(Solution)*
4. **Explore** it, to find patterns and faults before modelling. *(Solution)*
5. **Model** it, on one part of the data and tested on another. *(Solution)*
6. **Validate and explain** the model to those who will rely on it. *(Solution)*
7. **Put it to use and monitor it**, which leads back to the first step when results drift. *(Monitoring)*

> [!example]- How would an insurer use driving data to price car insurance? {Example}
> - **Problem.** Can hard braking improve the claim frequency model, and may the data be used for rating?
> - **Solution.** Ten million trips are reduced to one row for each car, with braking events for each 100 km. The model is fitted on two years and tested on the third.
> - **Monitoring.** After launch actual claims are compared with expected by score. Drivers who agreed to the sensor turn out to be better risks than the rest, so the model is refitted to allow for it.

Most of the time goes on the third step. The rows also have to be reduced to the [[Data Preparation|unit being modelled]], such as one row for each policy.

## Storing and processing it

- A **data warehouse** holds cleaned data in fixed tables. A **data lake** holds raw data of any kind, to be organized when it is needed.
- **Parallel processing** splits a job among many computers and puts the results together, because one computer would be too slow.

## Data science and the actuary

**Data science** is the methods for drawing useful knowledge from data by exploring it and testing ideas. It joins statistics, computing and knowledge of the business. An actuary on such a team usually supplies the last of these, and is bound by professional standards. The considerations include:

- **Fit for purpose.** Is the data relevant and good enough, and are its limits disclosed?
- **Cause or coincidence.** With thousands of variables some will match the claims by chance. A result has to make sense and hold on new data.
- **Fairness.** A variable can stand in for a characteristic that may not be used, even if nobody intended it.
- **Privacy.** People should know what is collected, and it should be kept only as long as needed.
- **Explanation.** The actuary should be able to describe what the model does and take responsibility for it, including work done by others or by software.

> [!trap] Thinking more data removes bias
> Ten million trips by drivers who chose to be measured say little about those who refused. Size reduces random error and leaves a biased sample as biased as before.
