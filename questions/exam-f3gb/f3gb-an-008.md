---
id: "f3gb-an-008"
exam: "Exam F3GB"
topic: "Stochastic Reserving"
learning_objective: "Reserving and claim liabilities"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Stochastic+Reserving
  - Concepts/Group+Long-Term+Disability+Termination+Study
  - Concepts/Risk+Adjustment+for+Non-Financial+Risk
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3gb
  content_hash: sha256:10fd7bd399e529d23dbe2d2b448783d71a4df353fb627098dbe8eff4b1faa64b
  sources:
    - "CIA, Valuation of Group Life and Health Policy Liabilities (Document 226088, September 2026), section 7.1.1, sha256:5fc19535ac3d2a9a1c870886388c66b9cd3139dc5e435c13f7eff91f95467725 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=837429&fid=837430"
    - "Commission Regulation (EU) 2021/2036, IFRS 17 Insurance Contracts, paragraph 37, sha256:995b5958e0229e3609fe5e2e0841d54f46dc17deed81af2cc8ce2f207b4ad78a — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32021R2036"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3gb/f3gb-an-008.md
---

An insurer values 500 open long-term disability claims with a simulation. In each run, every claim ends or continues each month at random, independently of the others, using termination rates from the Canadian Institute of Actuaries' published study. The reserve is the average present value over 10,000 runs. For the coming month, the study's rate is 4% for each of these claims.

## Part a (1 point)

Calculate the expected number of terminations in the month and its standard deviation under the model.

### Answer

Mean 20, standard deviation 4.38

### Explanation

The number of terminations is binomial with $n = 500$ and $p = 0.04$. Its mean is ${}500 \times 0.04 = 20$, and its standard deviation is

$$
\sqrt{500 \times 0.04 \times 0.96} = 4.38
$$

## Part b (2 points)

In the month, 29 claims end. The model puts the chance of 29 or more at about 3%. Give two explanations that point to different actions.

### Explanation

**Sample answer**

- **Chance.** An outcome this high is unusual but will turn up in some months. If the other months are close to 20, the rates should stay as they are.
- **The 4% rate is wrong for this block.** The study describes the whole Canadian market for 2009 to 2015. This block may have a different mix of causes, provinces or durations, or the insurer may have hired more case managers since. If so, the rate should be raised, which lowers the reserve.

One month can't separate the two. The actuary should compare actual and expected terminations over a longer period, and split them by cause and duration. A clean-up of old files that closed many claims at once is a third possibility, and would call for no change to the rates.

## Part c (3 points)

The 75th percentile of the simulated reserve is only 1% above the mean. The insurer proposes to hold that 1% as its risk adjustment. Explain why the simulated range is too narrow, and suggest two changes to the model.

### Explanation

**Sample answer**

**Why it is too narrow.** The model has only one source of uncertainty: whether each claim happens to end when the rates say it might. With 500 independent claims, much of that averages out. The model takes the rates themselves as known. In practice:

- the study's rates may not fit this block
- a change can move all claims together. In a recession, for example, there are fewer jobs to return to and recoveries slow down for everyone.

Neither risk shrinks as claims are added. The risk adjustment is meant to pay the insurer for bearing all the uncertainty from non-financial risk, so 1% leaves out what is probably the larger part.

**Changes**

1. Draw a random factor for the termination rates in each run, the same for all claims, so that some runs have rates that are, say, 10% too high throughout. Its spread can come from how actual-to-expected ratios have moved between years and insurers.
2. Link the rates to a simulated economic variable such as unemployment, so that a poor year slows all recoveries together.

Simulating approvals of government disability pensions, which reduce the benefit, would also be a sound addition.

**What earns credit:** process risk only; uncertainty in the rates; a common factor that doesn't diversify; two changes that address these gaps and not simply more runs.

Source: CIA, [*Valuation of Group Life and Health Policy Liabilities*](https://www.cia-ica.ca/publications/226088e/) (Document 226088, September 2026), section 7.1.1, on the study and on the factors that move termination rates. IFRS 17, paragraph 37, as adopted in [Commission Regulation (EU) 2021/2036](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32021R2036). The figures are the solution's own.
