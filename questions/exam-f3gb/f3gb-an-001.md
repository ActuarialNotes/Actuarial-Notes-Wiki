---
id: "f3gb-an-001"
exam: "Exam F3GB"
topic: "Cross-Experience Rating"
learning_objective: "Reserving and claim liabilities"
difficulty: medium
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Cross-Experience+Rating
  - Concepts/Financial+Arrangement
  - Concepts/Cost+Sharing
points: 5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3gb
  content_hash: sha256:82c35165690032911497891e15150a6d77081bd09e20af7911de38dde2db7127
  sources:
    - "CIA, Valuation of Group Life and Health Policy Liabilities (Document 226088, September 2026), sections 4.3 and 8.5, sha256:5fc19535ac3d2a9a1c870886388c66b9cd3139dc5e435c13f7eff91f95467725 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=837429&fid=837430"
    - "Justice Canada, Income Tax Act, paragraph 6(1)(f), sha256:1944d794b68f1f7371bf04a3222e03556005d25502b3803ad37a7ec7481c0f4c — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-3.3.xml"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3gb/f3gb-an-001.md
---

An employer has a refund accounting contract with a Canadian insurer. The employer pays the whole premium for life, health and dental insurance. Employees pay the whole premium for long-term disability (LTD), and their benefits are received tax free. Results for the year, in \$000:

| Benefit | Premium | Incurred claims | Retention |
| :--- | ---: | ---: | ---: |
| Life | 300 | 190 | 45 |
| LTD | 800 | 905 | 95 |
| Health | 1,600 | 1,310 | 160 |
| Dental | 900 | 850 | 90 |

No surplus or deficit is carried in from earlier years, and there is no claims fluctuation reserve.

## Part a (2 points)

Calculate the refund paid this year and the deficit carried forward by the insurer if **(i)** each benefit is rated separately, **(ii)** all four benefits are cross-rated and **(iii)** the three employer-paid benefits are cross-rated and LTD stands alone.

### Answer

(i) refund 195, deficit 240; (ii) no refund, deficit 45; (iii) refund 155, deficit 200 (\$000)

### Explanation

The balance of each benefit is premium less claims less retention:

- Life: ${}300 - 190 - 45 = +65$
- LTD: ${}800 - 905 - 95 = -200$
- Health: ${}1{,}600 - 1{,}310 - 160 = +130$
- Dental: ${}900 - 850 - 90 = -40$

**(i)** The refund is ${}65 + 130 = 195$. The deficits carried forward are ${}200 + 40 = 240$.

**(ii)** The total is ${}65 - 200 + 130 - 40 = -45$. No refund is paid, and the deficit is 45.

**(iii)** The employer-paid benefits total ${}65 + 130 - 40 = +155$, which is refunded. LTD carries its own deficit of 200.

## Part b (1 point)

The insurer prefers arrangement (ii). Explain why, using the possibility that the employer changes insurers at the end of the year.

### Explanation

**Sample answer**

An insurer usually can't collect a deficit from an employer that leaves. If the group moves after this year, the insurer loses 240 with separate rating and has already paid out 195. With all benefits cross-rated it loses only 45, because the surpluses on life and health have paid for most of the LTD and dental deficits.

## Part c (2 points)

The employer's benefits manager says: "Arrangement (ii) is fine for us too. The surplus is ours to use." Assess this from the employees' point of view, and recommend an arrangement.

### Explanation

**Sample answer**

The surplus on life and health was built from the employer's premiums. Under (ii) it pays most of the LTD deficit, so the employer has in effect contributed to the LTD plan.

That puts the tax treatment of LTD at risk. Under paragraph 6(1)(f) of the Income Tax Act, disability benefits are taxable when the employer has contributed to the plan. Employees who paid the whole premium expect tax-free benefits. The plan's benefit level was probably set on that basis, so a disabled member could be left with much less after tax.

I recommend (iii). The employer still gets one combined result on the benefits it pays for, with a refund of 155. The LTD deficit is recovered from later LTD surpluses or higher employee premiums. The employer should expect the insurer to ask for a larger LTD risk charge or a higher LTD rate, because its deficit of 200 is no longer supported by the other benefits.

**What earns credit:** seeing that the pooled surplus is employer money; naming the tax consequence for disability benefits; a recommendation that separates LTD; one cost of that choice.

Source: CIA, [*Valuation of Group Life and Health Policy Liabilities*](https://www.cia-ica.ca/publications/226088e/) (Document 226088, September 2026), sections 4.3 and 8.5. [Income Tax Act](https://laws-lois.justice.gc.ca/eng/acts/I-3.3/), paragraph 6(1)(f). The figures are the solution's own.
