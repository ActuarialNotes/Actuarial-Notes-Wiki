---
id: "f1gb-an-013"
exam: "Exam F1GB"
topic: "Life Insurance Distribution"
learning_objective: "Insurance company law and regulation"
difficulty: hard
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Life+Insurance+Distribution
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:b1f2e8a890cef022b87d30496b1deec74b0d6ff21f6e1a85678e1ce0cf1ae125
  sources:
    - "Insurance Council of British Columbia, Guidelines for Life Insurance Agencies, on twisting and churning, sha256:318b5e4b18163318c928d2fec9ac39c3dfc705916c904e3e82d6f9e0076f58a8 — https://www.insurancecouncilofbc.com/Website/media/Shared/Licensee%20Resources/Guidelines/Guidelines-for-Life-Insurance-Agencies.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1gb/f1gb-an-013.md
---

An insurer sells an individual critical illness policy with a level annual premium of \$1,500. It pays agents 80% of the first premium and 5% of each of the next four. In the pricing, 12% of policies lapse in the first year and 6% a year after that. Ignore claims and deaths, and discount at 5%.

At these rates, five annual premiums of \$1 have a present value of 3.86141 per policy issued. If 24% lapse in the first year and 12% a year after that, the value is 3.26493.

## Part a (3 points)

Calculate the present value of the commissions per policy issued, and the level commission rate with the same present value.

### Explanation

The renewal commissions are 5% of every premium except the first:

$$1{,}500\,[0.80 + 0.05(3.86141 - 1)] = \$1{,}414.61$$

The level rate is

$$\frac{1{,}414.61}{1{,}500 \times 3.86141} = 24.42\%$$

## Part b (2 points)

Calculate the cost of each scale if lapses are at the higher rates. State who bears the lapse risk under each.

### Explanation

- **Heaped scale:** ${}1{,}500\,[0.80 + 0.05(3.26493 - 1)] = \$1{,}369.87$, which is \$45 lower.
- **Level scale:** ${}0.2442297 \times 1{,}500 \times 3.26493 = \$1{,}196.09$, which is \$219 lower.

Premiums fall by 15.4%. The heaped scale falls by only 3.2%, since most of it has been paid by the first year, so the **insurer** bears most of the risk. The level scale falls in step with the premiums, so the **agent** shares it.

## Part c (2 points)

A regulator is worried that agents persuade clients to replace policies. Explain how the heaped scale can encourage this, and give one measure other than a level scale that reduces it.

### Explanation

A replacement earns the agent 80% of a new first premium, or \$1,200, against 5%, or \$75, for keeping the old policy. The client may face new health questions and a higher premium at an older age, and the agent gains either way.

Any one of these earns credit: taking back part of the first-year commission if the policy lapses early, paying a reduced commission on a replacement, a written comparison of the two policies for the client, or monitoring of replacement and lapse rates by agent.

Source: the present values are calculated from the facts given; the discussion is reasoning.
