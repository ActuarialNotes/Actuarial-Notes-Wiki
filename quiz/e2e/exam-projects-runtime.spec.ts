import { test, expect, type Page } from './test'
import { signIn } from './fixtures/signedIn'
import { PROJECT_PROGRAMMES } from '../src/data/projects'

/**
 * The Exam P and FM projects worked for real: each brief solved in Code, in R
 * and in Python, by a script that reads the files in `data/` and follows the
 * brief's scope, its figures typed into Deliver and marked. The runtimes are
 * webR and Pyodide off their CDNs, tens of megabytes each, so this runs only
 * when asked (`PROJECT_RUNTIME=on`; nightly in
 * `.github/workflows/project-runtime.yml`) and never on a pull request.
 *
 * Each script prints a line `FIGURE <question id> <value>` for each figure.
 */

test.skip(process.env.PROJECT_RUNTIME !== 'on', 'needs the R and Python runtimes off their CDNs')
test.describe.configure({ timeout: 240_000 })

const PYTHON: Record<string, string> = {
  'p-fraud-flag': `
c = pd.read_csv("data/claims_2025.csv")
a = pd.read_csv("data/checklist_audit_2024.csv")
c = c[c.review_status == "Closed"].drop_duplicates("claim_id")
fraud = c.outcome == "fraud"
p = fraud[c.model_flag == 1].mean()
hit = a[a.outcome == "fraud"].checklist_flag.mean()
alarm = a[a.outcome != "fraud"].checklist_flag.mean()
show("ppv-model", p)
show("fraud-cleared", fraud[c.model_flag == 0].mean())
show("ppv-both", p * hit / (p * hit + (1 - p) * alarm))
`,
  'p-deductible-menu': `
b = pd.read_csv("data/vet_bills_2026.csv")
t = 1.06 * (b[b.claim_status == "Paid"].bill_amount.mean() - 250)
pay = lambda d: 0.8 * t * (np.exp(-d / t) - np.exp(-5000 / t))
show("pay-250", pay(250))
show("pay-1000", pay(1000))
show("per-payment-250", pay(250) / np.exp(-250 / t))
`,
  'p-dental-fund': `
from math import erf, log, sqrt
e = pd.read_csv("data/enrolment.csv").drop_duplicates("member_id")
x = pd.read_csv("data/dental_2026.csv").set_index("member_id").dental_cost
n, m, s = len(x), x.mean(), x.std()
pairs = e[e.spouse_id.notna() & (e.member_id < e.spouse_id)]
rho = np.corrcoef(x.loc[pairs.member_id], x.loc[pairs.spouse_id])[0, 1]
alone = 1.645 * s * sqrt(n)
show("fund-independent", n * m + alone)
show("couples-added", 1.645 * s * sqrt(n + 2 * len(pairs) * rho) - alone)
v = log(1 + (s / m) ** 2)
z = (log(3000) - (log(m) - v / 2)) / sqrt(v)
show("max-over-stop-loss", 1 - (0.5 * (1 + erf(z / sqrt(2)))) ** n)
`,
  'fm-refinance': `
terms = pd.read_csv("data/loan_terms.csv").set_index("field").value
offer = pd.read_csv("data/refinance_offer.csv").set_index("field").value
rate = lambda s: float(s.split("%")[0]) / 1200
b, i = float(terms.original_amount), rate(terms.note_rate)
for paid in pd.read_csv("data/payment_history.csv").amount:
    b = b * (1 + i) - paid
ann = lambda k: (1 - (1 + k) ** -360) / k
loan = b + float(offer.closing_costs)
pay = loan / ann(rate(offer.note_rate))
got = b - float(offer.points) / 100 * loan
lo, hi = 1e-5, 0.05
for _ in range(100):
    mid = (lo + hi) / 2
    lo, hi = (mid, hi) if pay * ann(mid) > got else (lo, mid)
show("balance", b)
show("new-payment", pay)
show("effective-cost", (1 + lo) ** 12 - 1)
`,
  'fm-settlement': `
s = pd.read_csv("data/settlement_schedule.csv")
v = pd.read_csv("data/valuation_basis.csv").set_index("field").value
m = pd.read_csv("data/bond_menu.csv")
i = (1 + float(v.rate.rstrip("%")) / 100) ** 2 - 1
s = s[s.status == "due"]
pv = s.amount * (1 + i) ** -s.year
d = (s.year * pv).sum() / pv.sum()
a, b = sorted(m[m.coupon_rate == 0].maturity_years)
show("liability-pv", pv.sum())
show("liability-duration", d)
show("short-face", pv.sum() * (b - d) / (b - a) * (1 + i) ** a)
`,
  'fm-serial-bonds': `
v = []
for y in pd.read_csv("data/par_yield_curve.csv").par_yield / 100:
    v.append((1 - y * sum(v)) / (1 + y))
bond = pd.read_csv("data/term_sheet.csv").dropna(subset=["call_year"]).iloc[0]
q = float(pd.read_csv("data/buyer_terms.csv").set_index("field").value.minimum_yield.split("%")[0]) / 100
price = lambda n: 100 * bond.coupon_rate * (1 - (1 + q) ** -n) / q + 100 * (1 + q) ** -n
show("spot-5", v[4] ** (-1 / 5) - 1)
show("forward-4-5", v[3] / v[4] - 1)
show("callable-price", min(price(bond.call_year), price(bond.maturity_year)))
`,
}

const R: Record<string, string> = {
  'p-fraud-flag': `
c <- read.csv("data/claims_2025.csv")
a <- read.csv("data/checklist_audit_2024.csv")
c <- c[c$review_status == "Closed" & !duplicated(c$claim_id), ]
p <- mean(c$outcome[c$model_flag == 1] == "fraud")
hit <- mean(a$checklist_flag[a$outcome == "fraud"])
alarm <- mean(a$checklist_flag[a$outcome != "fraud"])
show_figure("ppv-model", p)
show_figure("fraud-cleared", mean(c$outcome[c$model_flag == 0] == "fraud"))
show_figure("ppv-both", p * hit / (p * hit + (1 - p) * alarm))
`,
  'p-deductible-menu': `
b <- read.csv("data/vet_bills_2026.csv")
rate <- 1 / (1.06 * (mean(b$bill_amount[b$claim_status == "Paid"]) - 250))
pay <- function(d) 0.8 * integrate(function(x) 1 - pexp(x, rate), d, 5000)$value
show_figure("pay-250", pay(250))
show_figure("pay-1000", pay(1000))
show_figure("per-payment-250", pay(250) / (1 - pexp(250, rate)))
`,
  'p-dental-fund': `
e <- read.csv("data/enrolment.csv")
d <- read.csv("data/dental_2026.csv")
e <- e[!duplicated(e$member_id), ]
x <- d$dental_cost
n <- length(x)
pairs <- e[e$spouse_id != "" & !is.na(e$spouse_id) & e$member_id < e$spouse_id, ]
cost <- function(id) x[match(id, d$member_id)]
rho <- cor(cost(pairs$member_id), cost(pairs$spouse_id))
fund <- function(v) n * mean(x) + qnorm(0.95) * sqrt(v)
show_figure("fund-independent", fund(n * var(x)))
show_figure("couples-added", fund(n * var(x) + 2 * nrow(pairs) * rho * var(x)) - fund(n * var(x)))
s2 <- log(1 + var(x) / mean(x)^2)
show_figure("max-over-stop-loss", 1 - plnorm(3000, log(mean(x)) - s2 / 2, sqrt(s2))^n)
`,
  'fm-refinance': `
field <- function(f) { t <- read.csv(f); setNames(as.list(t$value), t$field) }
terms <- field("data/loan_terms.csv")
offer <- field("data/refinance_offer.csv")
rate <- function(s) as.numeric(sub("%.*", "", s)) / 1200
b <- as.numeric(terms$original_amount)
for (paid in read.csv("data/payment_history.csv")$amount) b <- b * (1 + rate(terms$note_rate)) - paid
ann <- function(k) (1 - (1 + k)^-360) / k
loan <- b + as.numeric(offer$closing_costs)
pay <- loan / ann(rate(offer$note_rate))
got <- b - as.numeric(offer$points) / 100 * loan
k <- uniroot(function(k) pay * ann(k) - got, c(1e-5, 0.05), tol = 1e-12)$root
show_figure("balance", b)
show_figure("new-payment", pay)
show_figure("effective-cost", (1 + k)^12 - 1)
`,
  'fm-settlement': `
s <- read.csv("data/settlement_schedule.csv")
v <- read.csv("data/valuation_basis.csv")
m <- read.csv("data/bond_menu.csv")
i <- (1 + as.numeric(sub("%", "", v$value[v$field == "rate"])) / 100)^2 - 1
s <- s[s$status == "due", ]
pv <- s$amount * (1 + i)^-s$year
d <- sum(s$year * pv) / sum(pv)
z <- sort(m$maturity_years[m$coupon_rate == 0])
show_figure("liability-pv", sum(pv))
show_figure("liability-duration", d)
show_figure("short-face", sum(pv) * (z[2] - d) / (z[2] - z[1]) * (1 + i)^z[1])
`,
  'fm-serial-bonds': `
v <- c()
for (y in read.csv("data/par_yield_curve.csv")$par_yield / 100) v <- c(v, (1 - y * sum(v)) / (1 + y))
t <- read.csv("data/term_sheet.csv")
bond <- t[!is.na(t$call_year), ]
b <- read.csv("data/buyer_terms.csv")
q <- as.numeric(sub("%.*", "", b$value[b$field == "minimum_yield"])) / 100
price <- function(n) 100 * bond$coupon_rate * (1 - (1 + q)^-n) / q + 100 * (1 + q)^-n
show_figure("spot-5", v[5]^(-1 / 5) - 1)
show_figure("forward-4-5", v[4] / v[5] - 1)
show_figure("callable-price", min(price(bond$call_year), price(bond$maturity_year)))
`,
}

const HEAD = {
  Python: 'import numpy as np\nimport pandas as pd\n\ndef show(name, value):\n    print("FIGURE", name, f"{value:.10f}")\n',
  R: 'show_figure <- function(name, value) cat("FIGURE", name, sprintf("%.10f", value), "\\n")\n',
}
const nav = (page: Page, name: string) => page.getByTestId('project-view-nav').getByRole('button', { name, exact: true })

const BRIEFS = PROJECT_PROGRAMMES.filter(p => p.id === 'exam-p' || p.id === 'exam-fm').flatMap(p => p.briefs)

for (const language of ['Python', 'R'] as const) {
  for (const brief of BRIEFS) {
    test(`${brief.title} is worked in ${language} and marked 3 of 3`, async ({ page }) => {
      await signIn(page, { pro: true })
      await page.goto(`/project/brief/${brief.id}`)
      await page.getByTestId('brief-start').click()
      const sheet = page.getByRole('dialog', { name: brief.title })
      await sheet.getByRole('radio', { name: language, exact: true }).click()
      await sheet.getByRole('button', { name: 'Start project' }).click()
      await nav(page, 'Code').click()

      // The starter script, replaced by a candidate's own.
      await page.getByRole('navigation', { name: 'Project files' }).getByText(language === 'R' ? 'analysis.R' : 'analysis.py').click()
      const editor = page.locator('.cm-content')
      await editor.click()
      await page.keyboard.press('ControlOrMeta+a')
      const script = HEAD[language] + (language === 'R' ? R : PYTHON)[brief.id]
      await editor.evaluate((el, text) => {
        const data = new DataTransfer()
        data.setData('text/plain', text)
        el.dispatchEvent(new ClipboardEvent('paste', { clipboardData: data, bubbles: true, cancelable: true }))
      }, script)
      await page.getByRole('button', { name: language === 'R' ? 'Source' : 'Run file', exact: true }).first().click()

      const figures = brief.questions.filter(q => q.figure)
      const values: Record<string, string> = {}
      for (const q of figures) {
        const line = page.getByText(new RegExp(`^\\s*FIGURE ${q.id} [\\d.]+`, 'm')).last()
        await expect(line).toBeAttached({ timeout: 200_000 })
        values[q.id] = new RegExp(`FIGURE ${q.id} ([\\d.]+)`).exec(await line.innerText())![1]
      }
      await nav(page, 'Deliver').click()
      for (const q of figures) await page.locator(`#figure-${q.id}`).fill(values[q.id])
      await page.getByLabel(/^In a few sentences, tell/).fill(`Worked in ${language}.`)
      await page.getByTestId('project-deliver').getByRole('button', { name: 'Deliver' }).click()
      await page.getByRole('dialog', { name: 'Deliver your figures?' }).getByRole('button', { name: 'Deliver' }).click()
      await expect(page.getByTestId('project-score')).toHaveText('3 of 3 right')
    })
  }
}
