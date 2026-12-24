---
id: "f3gb-an-030"
exam: "Exam F3GB"
topic: "Economic Scenario Generator"
learning_objective: "Asset and liability management"
difficulty: medium
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Economic+Scenario+Generator
  - Concepts/Stochastic+Reserving
  - Concepts/Asset-Liability+Management
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3gb
  content_hash: sha256:12f3bd3b19810fa74d7e57131108ff8cde9df02b2c2ba39cf01178d62304d1ad
  sources:
    - "CIA, Valuation of Group Life and Health Policy Liabilities (Document 226088, September 2026), section 7.1.1, sha256:5fc19535ac3d2a9a1c870886388c66b9cd3139dc5e435c13f7eff91f95467725 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=837429&fid=837430"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3gb/f3gb-an-030.md
---

A group insurer buys an economic scenario generator to study its long-term disability business. For the short rate it moves one year at a time:

$$
r_{t+1} = r_t + 0.25(0.04 - r_t) + 0.01Z
$$

Here $Z$ is a standard normal draw. The rate today is 3%.

## Part a (2 points)

Calculate next year's rate in four scenarios with $Z = -1.5$, $-0.5$, ${}0.5$ and ${}1.5$. Explain what the 0.25 and the 0.04 do.

### Answer

1.75%, 2.75%, 3.75% and 4.75%

### Explanation

Before the random part, the rate moves to ${}0.03 + 0.25(0.04 - 0.03) = 0.0325$. Adding ${}0.01Z$ gives 1.75%, 2.75%, 3.75% and 4.75%.

The 0.04 is the long-run level that the rate is pulled towards. The 0.25 is the speed: each year the rate is expected to close a quarter of the gap.

## Part b (2 points)

A separate file holds four equally likely one-year values of a share index that starts at 100: 84, 97, 109 and 126. The one-year risk-free rate is 3%. The supplier says the file is risk-neutral. Test the claim, and say what a user could safely do with the file.

### Explanation

**Sample answer**

The average value is $(84 + 97 + 109 + 126)/4 = 104$. Discounted at the risk-free rate it is ${}104/1.03 = 100.97$, compared with today's 100.

In a risk-neutral set the average discounted value should be close to today's price. Here it is about 1% higher, because the shares grow by 4% a year on average and not 3%. The extra 1% looks like a reward for risk, which belongs in real-world scenarios. Four scenarios are too few to prove the point, so the test should be repeated on the full set.

Until that is settled, the file shouldn't be used to value a guarantee. It could be used to explore how gains and losses might turn out, if its average and spread are judged realistic.

## Part c (2 points)

The insurer plans to value the disability claims in each rate scenario while keeping claim terminations at one fixed set of rates. Identify a weakness in the plan and suggest an improvement.

### Explanation

**Sample answer**

The plan treats the economy and the claims as unrelated. Interest rates are often low when the economy is weak, and claimants then find it harder to return to work. The liability would rise twice: through lower discount rates and through longer claims. With fixed terminations the model misses the second effect, and the worst scenarios look too mild.

The generator could produce a variable such as unemployment with the interest rate, correlated with it, and termination rates could move with that variable. The link should be based on the insurer's experience or a published study, and tested with other strengths, because the data for it are thin.

**What earns credit:** the link between the economy and recoveries; the effect on the tail; a joint simulation; care over the evidence.

Source: CIA, [*Valuation of Group Life and Health Policy Liabilities*](https://www.cia-ica.ca/publications/226088e/) (Document 226088, September 2026), section 7.1.1, on the economic cycle and disability terminations. The rest is the solution's own reasoning and figures.
