---
id: "f3gb-an-028"
exam: "Exam F3GB"
topic: "Stop-Loss Insurance"
learning_objective: "Reserving and claim liabilities"
difficulty: hard
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Stop-Loss+Insurance
  - Concepts/Premium+Allocation+Approach
  - Concepts/IBNR
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3gb
  content_hash: sha256:2e5d6ea21788c935d1d5c6172cecb43e56865f3558450e7b4c3e3e74f25dbd8e
  sources:
    - "Commission Regulation (EU) 2021/2036, IFRS 17 Insurance Contracts, paragraphs 55 to 59 and B126, sha256:995b5958e0229e3609fe5e2e0841d54f46dc17deed81af2cc8ce2f207b4ad78a — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32021R2036"
    - "CIA, Valuation of Group Life and Health Policy Liabilities (Document 226088, September 2026), section 4.7, sha256:5fc19535ac3d2a9a1c870886388c66b9cd3139dc5e435c13f7eff91f95467725 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=837429&fid=837430"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3gb/f3gb-an-028.md
---

An insurer sells individual stop-loss to employers that pay their own health claims. For each member it pays the claims above \$20,000 in the calendar year. A block of contracts runs from January 1 to December 31. The yearly premium is \$1,200,000, received in equal monthly amounts. The insurer uses the premium allocation approach.

Members reach \$20,000 slowly, so most of the insurer's cost comes late. By June 30, 10% of the year's expected stop-loss claims have been incurred. The insurer has paid \$60,000 of claims, and expects \$960,000 for the full year. There are no expenses.

## Part a (1 point)

An underwriter reports a loss ratio of 10% to June 30 and says the block is very profitable. Show how the 10% was obtained and why it misleads.

### Explanation

**Sample answer**

The underwriter divided \$60,000 paid by \$600,000 of premium received. Half the year's premium has come in, but only 10% of the year's claims have been incurred. The full-year loss ratio is expected to be ${}960{,}000/1{,}200{,}000 = 80\%$.

## Part b (3 points)

Calculate the liability for remaining coverage at June 30 if premium is allocated **(i)** by the passage of time and **(ii)** by the expected timing of claims. Which is right for this block?

### Answer

(i) \$0; (ii) \$480,000

### Explanation

The liability is premium received less the revenue recognized so far.

**(i)** Half the year has passed, so revenue is \$600,000 and the liability is ${}600{,}000 - 600{,}000 = \$0$.

**(ii)** Revenue is ${}10\% \times 1{,}200{,}000 = \$120{,}000$, and the liability is ${}600{,}000 - 120{,}000 = \$480{,}000$.

Method (ii) is right. IFRS 17 allocates premium by the passage of time unless the release of risk is expected to follow a significantly different pattern, and then by the expected timing of claims and expenses. Here 90% of the claims come in the second half.

## Part c (1 point)

Claims incurred to June 30 are now estimated at \$96,000. Calculate the liability for incurred claims, and the insurance service result under method (ii).

### Answer

Liability \$36,000; result \$24,000

### Explanation

- The liability for incurred claims is ${}96{,}000 - 60{,}000 = \$36{,}000$, before any risk adjustment.
- The result is revenue less claims incurred: ${}120{,}000 - 96{,}000 = \$24{,}000$, or 20% of revenue, the margin expected for the year.

## Part d (2 points)

At June 30, some members have claims of \$15,000 to \$19,000. A colleague wants to add an amount for them to the liability for incurred claims. Discuss whether the liabilities in Parts b and c already deal with these members.

### Explanation

**Sample answer**

They have not passed \$20,000, so on the pattern used here the insurer has not yet incurred a stop-loss claim for them. Their expected cost over the rest of the year belongs to remaining coverage. The \$480,000 is there to pay for it. Adding an amount to incurred claims as well would count the same cost twice.

There are two cautions:

- Some of these members may already have claims that haven't been reported to the insurer and that take them above \$20,000. Those are incurred, and belong in the \$36,000.
- If many more members are near the limit than usual, the year's claims may be above \$960,000. The insurer should test whether the remaining premium still covers the remaining claims. If it doesn't, the contracts have become onerous and the loss is recorded now.

**What earns credit:** remaining coverage as the place for future excess claims; no double counting; late reporting; an onerous test.

Source: IFRS 17, paragraphs 55, 57, 58, 59(b) and B126, as adopted in [Commission Regulation (EU) 2021/2036](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32021R2036). CIA, [*Valuation of Group Life and Health Policy Liabilities*](https://www.cia-ica.ca/publications/226088e/) (Document 226088, September 2026), sections 4.7 and 7.3. The figures are the solution's own.
