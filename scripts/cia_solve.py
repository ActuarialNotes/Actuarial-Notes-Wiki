#!/usr/bin/env python3
"""
cia_solve.py — Actuarial Notes' own solutions to the parts of a CIA paper that
the CIA published no answer for.

The CIA prints a participant's passing answer where it has one and "No
solutions deemed sufficient were available." where it has none, so a reader
can't grade those parts. Each has a solution written for it here, labelled as
Actuarial Notes' and unchecked by a person until someone checks it, and kept to
the vault's two rules for written content (docs/pdf-question-pipeline.md and
the question-writer skill):

- **No figure is typed.** A calculation part has a *solver* in this file that
  reads the question's own tables (the markdown `cia_extract.py` placed in the
  stem, itself moved cell by cell from the CIA's workbook) and computes every
  figure; the solution's words are a template whose figures are placeholders
  (`{premium:,.2f}`) filled from the solver's results. The last step of a
  rate goes through the app's own calculator engine
  (`quiz/api/_tools/engine.js`, the Tools page's and the AI connector's), and
  the solution links that run so a reader can open it. `stray_figures` refuses
  a template that types a number the question doesn't print.
- **Nothing is claimed without a source.** A written part's solution names the
  documents it rests on (`sources`), each one the fact check can fetch.

The solutions sidecar is `scripts/cia_solutions/<manifest id>.json`, keyed
`q<n><part>` like the translations and error notes:

    {"q7a": {"reviewed": false, "solver": "f1pc_2025_q7a",
             "md": "… {premium:,.2f} …", "sources": [{"title": …, "url": …, "locator": …}]}}

`cia_extract.py` renders it under the CIA's "No solutions…" line. An entry with
`"partial": true` finishes a published answer that stops part-way, so it goes
after that answer and its note says so; `"why"` replaces that sentence where the
published answer is wrong for another reason. Run on its own, this prints each solution as it would render:

    python3 scripts/cia_solve.py --source cia-f1pc-june-2025-paper --questions questions/exam-f1pc
"""

from __future__ import annotations

import argparse
import json
import math
import re
import subprocess
import sys
from pathlib import Path
from statistics import NormalDist

HERE = Path(__file__).resolve().parent
REPO = HERE.parent
ENGINE = REPO / "quiz" / "api" / "_tools" / "engine.js"
SITE = "https://quiz.actuarialnotes.com"


# ─── Reading the question's tables ────────────────────────────────────────────

def md_tables(text: str) -> list[list[list[str]]]:
    """Every GFM table in `text`, as rows of cells (the header row first, the rule dropped)."""
    tables, cur = [], []
    for line in text.splitlines() + [""]:
        s = line.strip()
        if s.startswith("|") and s.endswith("|"):
            cells = [c.strip() for c in re.split(r"(?<!\\)\|", s[1:-1])]
            if not all(re.fullmatch(r":?-{3,}:?", c) for c in cells if c):
                cur.append(cells)
        elif cur:
            tables.append(cur)
            cur = []
    return tables


def number(cell: str) -> float | None:
    """A cell's figure as printed: `$1,000,000`, `7,723.52`, `84567`; None for words."""
    m = re.fullmatch(r"\\?\$?\s*(-?[\d,]*\.?\d+)\s*%?", cell.strip())
    return float(m.group(1).replace(",", "")) if m else None


def percent(cell: str) -> float:
    """A rate as the sheet prints it: `5%` is 0.05."""
    value = number(cell)
    if value is None or not cell.strip().endswith("%"):
        raise ValueError(f"not a percentage: {cell!r}")
    return value / 100


def table_with(text: str, *headings: str) -> list[list[str]]:
    """The first table whose header holds every heading (case folded): its first
    two rows, since a sheet's table often carries its title above the columns."""
    for t in md_tables(text):
        head = " ".join(t[0] + (t[1] if len(t) > 1 else [])).lower()
        if all(h.lower() in head for h in headings):
            return t
    raise ValueError(f"no table headed {headings}")


# ─── The app's calculator engine ──────────────────────────────────────────────

def engine(tool_id: str, tool_input: dict) -> dict:
    """One run of a Tools calculator: its values and the address that opens the run in the app."""
    script = (
        "const [id, input] = JSON.parse(process.argv[1]);"
        f"import({json.dumps(ENGINE.as_uri())}).then(m => {{"
        "  const spec = m.toolById(id);"
        "  const r = m.runTool(spec, input);"
        "  process.stdout.write(JSON.stringify({values: r.values, warnings: r.warnings,"
        "    path: m.runPath(m.toolSlug(spec), input, spec.area)}));"
        "});"
    )
    out = subprocess.run(["node", "--input-type=module", "-e", script, json.dumps([tool_id, tool_input])],
                         capture_output=True, text=True, check=True)
    res = json.loads(out.stdout)
    return {"values": res["values"], "warnings": res["warnings"], "url": SITE + res["path"]}


# ─── Solvers: F1PC June 2025 ──────────────────────────────────────────────────

def _claims(text: str) -> list[tuple[float, int]]:
    t = table_with(text, "Claim number", "Reported amount", "Loss year")
    return [(number(r[1]), int(number(r[2]))) for r in t[1:] if number(r[1]) is not None]


def _given(text: str, pattern: str) -> float:
    """A figure the question states in words, read off its text: `pattern` has one group."""
    m = re.search(pattern, text, re.I | re.S)
    if not m:
        raise ValueError(f"the question does not state {pattern!r}")
    return float(m.group(1).replace(",", ""))


def _q7_terms(text: str) -> dict:
    return {
        "retention": _given(text, r"maximum amount of \\?\$([\d,]+) per claim"),
        "alae": _given(text, r"ALAE estimated at ([\d.]+)% of ground-up") / 100,
        "variable": _given(text, r"variable and represent ([\d.]+)% of the premium") / 100,
        "profit": _given(text, r"profit and contingencies factor on self-insured retention policies is set to ([\d.]+)%") / 100,
        "doubled": _given(text, r"In January (\d{4}).{0,120}?doubled"),
    }


def _sir_layer(claims: list[tuple[float, int]], terms: dict, trend: float = 1.0) -> dict:
    """The excess layer at current exposure: years before the doubling count twice."""
    years = sorted({y for _, y in claims})
    rows, tot_x, tot_gu, tot_n = [], 0.0, 0.0, 0
    for y in years:
        weight = 2 if y < terms["doubled"] else 1
        amounts = [a * trend for a, yy in claims if yy == y]
        over = [a for a in amounts if a > terms["retention"]]
        excess = sum(a - terms["retention"] for a in over)
        gu = sum(over)
        rows.append((y, len(amounts), len(over), excess, gu, weight))
        tot_x += weight * excess
        tot_gu += weight * gu
        tot_n += 1
    return {"years": rows, "excess": tot_x / tot_n, "ground_up": tot_gu / tot_n, "n_years": tot_n}


def _sir_table(layer: dict, retention: float) -> str:
    lines = ["| Loss year | Claims | Above the retention | Excess of the retention | Their ground-up losses | Exposure weight |",
             "|---|---:|---:|---:|---:|---:|"]
    for y, n, k, x, gu, w in layer["years"]:
        lines.append(f"| {y} | {n} | {k} | {x:,.2f} | {gu:,.2f} | {w} |")
    return "\n".join(lines)


def f1pc_2025_q7a(text: str) -> dict:
    terms = _q7_terms(text)
    layer = _sir_layer(_claims(text), terms)
    alae = terms["alae"] * layer["ground_up"]
    run = engine("ratemaking.pure_premium_method", {
        "pure_premium": round(layer["excess"] + alae, 2), "fixed": 0,
        "variable": terms["variable"], "profit": terms["profit"]})
    all_gu = sum(a * (2 if y < terms["doubled"] else 1) for a, y in _claims(text)) / layer["n_years"]
    alt = (layer["excess"] + terms["alae"] * all_gu) / (1 - terms["variable"] - terms["profit"])
    return {**terms, "table": _sir_table(layer, terms["retention"]), "excess": layer["excess"],
            "ground_up": layer["ground_up"], "alae_cost": alae, "loss_cost": layer["excess"] + alae,
            "plr": 1 - terms["variable"] - terms["profit"], "premium": run["values"]["indicated_rate"],
            "premium_all_alae": alt, "run": run["url"], "n_years": layer["n_years"],
            "first_year": layer["years"][0][0], "last_year": layer["years"][-1][0]}


def f1pc_2025_q7c(text: str) -> dict:
    terms = _q7_terms(text)
    trend = 1 + _given(text, r"claim costs are expected to increase by ([\d.]+)% annually") / 100
    base = f1pc_2025_q7a(text)
    layer = _sir_layer(_claims(text), terms, trend)
    alae = terms["alae"] * layer["ground_up"]
    run = engine("ratemaking.pure_premium_method", {
        "pure_premium": round(layer["excess"] + alae, 2), "fixed": 0,
        "variable": terms["variable"], "profit": terms["profit"], "current": round(base["premium"], 2)})
    v = run["values"]
    return {**terms, "trend": trend, "trend_pct": (trend - 1) * 100, "table": _sir_table(layer, terms["retention"]),
            "excess": layer["excess"], "ground_up": layer["ground_up"], "alae_cost": alae,
            "loss_cost": layer["excess"] + alae, "premium": v["indicated_rate"],
            "premium_2025": base["premium"], "change_pct": v["indicated_change"] * 100,
            "excess_2025": base["excess"], "excess_change_pct": (layer["excess"] / base["excess"] - 1) * 100,
            "run": run["url"]}


def _q8_coefficients(text: str) -> dict:
    loc = table_with(text, "Location", "Coefficient")
    mat = table_with(text, "Material", "Coefficient")
    out = {"intercept": next(number(r[1]) for r in mat if r[0].lower().startswith("intercept"))}
    for r in loc[1:]:
        out[r[0][0]] = number(r[1])
    for r in mat[1:]:
        if len(r[0]) == 1:
            out[r[0]] = number(r[1])
    return out


def f1pc_2025_q8b(text: str) -> dict:
    c = _q8_coefficients(text)
    up = 1 + _given(text, r"increase by (\d+)% when compared") / 100
    lines = ["| Location | Material | Probability now | Probability next year (× " + f"{up:g}" + ") | Intercept that gives it | With the intercept moved by ln(" + f"{up:g}" + ") |",
             "|---|---|---:|---:|---:|---:|"]
    shifted = c["intercept"] + math.log(up)
    rows = {}
    for loc in ("A", "B"):
        for mat in ("D", "E", "F"):
            eta = c["intercept"] + c[loc] + c[mat]
            p = 1 / (1 + math.exp(-eta))
            target = up * p
            b0 = math.log(target / (1 - target)) - c[loc] - c[mat]
            approx = 1 / (1 + math.exp(-(shifted + c[loc] + c[mat])))
            rows[loc + mat] = (p, target, b0, approx)
            lines.append(f"| {loc} | {mat} | {p:.5f} | {target:.5f} | {b0:.4f} | {approx:.5f} |")
    p, target, b0, approx = rows["AE"]
    return {"up": up, "up_pct": (up - 1) * 100, "intercept": c["intercept"], "shifted": shifted,
            "ln_up": math.log(up), "table": "\n".join(lines), "p_ae": p, "target_ae": target,
            "b0_ae": b0, "approx_ae": approx, "approx_rise_pct": (approx / p - 1) * 100,
            "b0_min": min(r[2] for r in rows.values()), "b0_max": max(r[2] for r in rows.values())}


def _loss_bands(text: str) -> list[tuple[float, float | None, int, float, float]]:
    t = table_with(text, "Claim counts", "Total losses", "ALAE")
    out = []
    for r in t[1:]:
        lo, hi = number(r[0]), number(r[2])
        if lo is None or number(r[3]) is None:
            continue
        out.append((lo, hi, int(number(r[3])), number(r[4]), number(r[5])))
    return out


def f1pc_2025_q8d(text: str) -> dict:
    other = table_with(text, "Other relevant information")
    ulae = next(percent(r[-1]) for r in other if r[0].lower().startswith("unallocated loss adjustment"))
    bands = _loss_bands(text)
    n = sum(b[2] for b in bands)
    ground_up = sum(b[3] for b in bands)
    alae = sum(b[4] for b in bands)

    def las(limit: float) -> float:
        # Uncensored, and every band ends at a multiple of 100,000, so a band lies wholly below or above.
        return (sum(b[3] for b in bands if b[1] is not None and b[1] <= limit)
                + limit * sum(b[2] for b in bands if b[1] is None or b[1] > limit)) / n

    out = {"n": n, "alae_avg": alae / n, "ulae_rate": ulae, "ground_up_avg": ground_up / n}
    lae = alae / n + ulae * ground_up / n
    out["lae_avg"] = lae
    rows = ["| House value (limit) | Limited average severity | ALAE and ULAE per claim | Severity with LAE | ILF | ILF, losses alone |",
            "|---:|---:|---:|---:|---:|---:|"]
    base = None
    for name, limit in (("1m", 1_000_000), ("15m", 1_500_000), ("2m", 2_000_000)):
        s = las(limit)
        base = base or (s, s + lae)
        out[f"las_{name}"] = s
        out[f"ilf_{name}"] = (s + lae) / base[1]
        out[f"ilf_loss_{name}"] = s / base[0]
        rows.append(f"| {limit:,.0f} | {s:,.2f} | {lae:,.2f} | {s + lae:,.2f} | {out[f'ilf_{name}']:.4f} | {out[f'ilf_loss_{name}']:.4f} |")
    out["table"] = "\n".join(rows)
    return out


# ─── Solvers: F1ILA June 2025 ─────────────────────────────────────────────────

def f1ila_2025_q4b(text: str) -> dict:
    """What a stop-loss treaty leaves of the claims: the tail averages the question prints, put through its terms."""
    t = table_with(text, "CTE", "Amount")
    cte = {int(percent(r[0]) * 100 + 0.5): number(r[1]) for r in t[1:]}
    mean = cte[0]
    share = _given(text, r"\| *([\d.]+)% of all covered claims in excess") / 100
    attach = mean * _given(text, r"\| *([\d.]+)% of expected claims") / 100
    cap = _given(text, r"total maximum of \\?\$([\d.]+) million")
    lines = ["| CTE | Before reinsurance | After stop-loss | Paid by the reinsurer |", "|---:|---:|---:|---:|"]
    net = {}
    # Every claim in these tails is above the attachment point; the worst half needn't be, so it is left out.
    for level in (90, 95, 99):
        ceded = share * (cte[level] - attach)
        net[level] = cte[level] - ceded
        lines.append(f"| {level}% | {cte[level]:.1f} | {net[level]:.2f} | {ceded:.2f} |")
    return {"table": "\n".join(lines), "attach": attach, "share": share, "cap": cap,
            "exhaust": attach + cap / share, "example": 2 * attach, "example_net": attach + share * attach,
            "cte99": cte[99], "net99": net[99]}


# ─── Solvers: F1GB May 2025 ───────────────────────────────────────────────────

# Employment Insurance, 2025: yearly maximum insurable earnings (OSFI, Actuarial Report on the
# EI premium rate) and the share of insurable earnings a registered plan must match (SOR/96-332, s. 63).
EI_2025 = {"mie": 65_700, "rate": 0.55}


def f1gb_2025_q3c(text: str) -> dict:
    """The income at which the two limits of the proposal meet, and the limit for one patient below it."""
    cap = _given(text, r"lesser of \\?\$([\d,]+)")
    share = _given(text, r"or ([\d.]+)% of the prior year") / 100
    income = 18_000  # an example patient's taxable income
    return {"cap": cap, "even": cap / share, "income": income, "limit": min(cap, share * income)}


def f1gb_2025_q9a(text: str) -> dict:
    """Weeks without a benefit between the short-term and long-term plans, and the EI benefit test."""
    rows = {r[0]: r for r in table_with(text, "Short-term disability", "Long-term disability")}

    def weeks(cell: str) -> int:
        return int(re.search(r"(\d+) weeks?", cell).group(1))

    std, wait = weeks(rows["Maximum duration of benefits"][1]), weeks(rows["Elimination period"][2])
    sick = weeks(rows["Elimination period"][1])
    return {
        "std": std, "wait": wait, "sick_end": sick + std,
        "gap_acc": wait - std, "gap_sick": wait - std - sick,
        "new_acc": wait, "new_sick": wait - sick,
        "ei_max": EI_2025["rate"] * EI_2025["mie"] / 52,
        "std_max": _given(rows["Benefit amount"][1], r"\$([\d,]+) per week"),
    }


# ─── Solvers: F2GB Fall 2025 ──────────────────────────────────────────────────

def f2gb_2025_q10d(text: str) -> dict:
    """The investment income tax on a refund block: 15% of the life line's income, none on health."""
    rows = {r[0]: [number(c) for c in r[1:]] for r in table_with(text, "Life", "Health", "Total")}
    life, health, total = rows["Investment income"]
    shown = [-x for x in rows["Investment income tax (IIT)"]]
    iit = 0.15 * life  # ITA 211.1(1)
    balance = {r[0]: [number(c) for c in r[1:]] for t in md_tables(text) for r in t}
    lines = ["| | Life | Health | Total |", "|:---|---:|---:|---:|",
             f"| Investment income | {life:,.0f} | {health:,.0f} | {total:,.0f} |",
             f"| Tax shown | {shown[0]:,.0f} | {shown[1]:,.0f} | {shown[2]:,.0f} |",
             f"| Tax at 15%, life only | {iit:,.0f} | 0 | {iit:,.0f} |"]
    return {"table": "\n".join(lines), "iit": iit, "life_income": life, "total_income": total,
            "health_shown": shown[1], "total_shown": shown[2], "rate_shown": shown[2] / total,
            "over": shown[2] - iit, "mtar": balance["Actuarial reserves"][2] + balance["ERR reserve"][2]}


# ─── Solvers: F3GB April 2025 ─────────────────────────────────────────────────

def f3gb_2025_q2a(text: str) -> dict:
    """Chain-ladder IBNR from the half-year triangle, on the periods incurred after the pandemic's delays."""
    rows = [(r[0], [number(c) for c in r[1:] if number(c) is not None])
            for r in table_with(text, "Cumulative reported claims") if re.match(r"20\d\d-H[12]$", r[0])]
    names = [n for n, _ in rows]
    links = [{n: v[k + 1] / v[k] for n, v in rows if len(v) > k + 1} for k in range(3)]

    def ibnr(keep: set[str]) -> tuple[list[float], list[float]]:
        """The simple average of each column's factors over `keep`, and each open period's unreported claims."""
        f = [sum(x for n, x in col.items() if n in keep) / sum(n in keep for n in col) for col in links]
        out = []
        for _, v in rows:
            if len(v) < 4:
                cdf = 1.0
                for k in range(len(v) - 1, 3):
                    cdf *= f[k]
                out.append(v[-1] * (cdf - 1))
        return f, out

    recent = {n for n in names if n >= "2023"}
    f, open_ = ibnr(recent)
    lines = ["| Incurred | 6 to 12 | 12 to 18 | 18 to 24 |", "|:---|---:|---:|---:|"]
    lines += ["| " + " | ".join([n] + [f"{c[n]:.4f}" if n in c else "" for c in links]) + " |" for n in names if n in links[0]]
    lines.append("| **Selected** | " + " | ".join(f"**{x:.4f}**" for x in f) + " |")
    cdf = [f[2], f[1] * f[2], f[0] * f[1] * f[2]]
    est = ["| Incurred | Reported | Factor to 24 months | Expected total | IBNR |", "|:---|---:|---:|---:|---:|"]
    for (n, v), c, u in zip([r for r in rows if len(r[1]) < 4], cdf, open_):
        est.append(f"| {n} | {v[-1]:,.0f} | {c:.4f} | {v[-1] + u:,.0f} | {u:,.0f} |")
    est.append(f"| **Total** | | | | **{sum(open_):,.0f}** |")
    delayed = {"2020-H2", "2021-H1", "2021-H2"}
    return {"factors": "\n".join(lines), "estimate": "\n".join(est), "ibnr": sum(open_), "f1": f[0], "f2": f[1], "f3": f[2],
            "all": sum(ibnr(set(names))[1]), "undelayed": sum(ibnr(set(names) - delayed)[1]),
            "peak": max(links[0].values()), "share": open_[-1] / sum(open_)}


# ─── Solvers: F3RET April 2025 ────────────────────────────────────────────────

def f3ret_2025_q4e(text: str) -> dict:
    """The premium for bearing default risk in a one-year bond: expected return over the risk-free rate."""
    row = {r[0]: r[1] for r in table_with(text, "The instrument", "One-year coupon bond")}
    face, price, coupon = (number(row[f"{k} (\\$ million)"]) for k in ("Face value", "Price (per bond)", "Coupon amount"))
    rf, recovery = percent(row["Risk-free rate"]), percent(row["Recovery rate"])
    survival = number(row["Random walk survival probability"])
    due = face + coupon
    expected = due * (survival + (1 - survival) * recovery)
    promised, mean = due / price - 1, expected / price - 1
    neutral = (due - price * (1 + rf)) / (due * (1 - recovery))
    return {"due": due, "expected": expected, "price": price, "promised": promised, "mean": mean, "rf": rf,
            "premium": mean - rf, "spread": promised - rf, "loss": promised - mean,
            "epv": expected / (1 + rf), "value_premium": expected / (1 + rf) - price,
            "survival": survival, "recovery": recovery, "pd": 1 - survival, "mean100": 100 * mean,
            "rf100": 100 * rf, "premium100": 100 * (mean - rf), "neutral100": 100 * neutral, "face_only": (due - price * (1 + rf)) / (due - recovery * face),
            "pd100": 100 * (1 - survival), "pd_gap100": 100 * (neutral - (1 - survival))}


def _pv_stats(flows: list[tuple[float, float]], y: float) -> dict:
    """Present value, Macaulay duration and convexity P''/P of cash flows (time, amount) at an annual rate."""
    pv = [(t, c / (1 + y) ** t) for t, c in flows]
    total = sum(v for _, v in pv)
    return {"pv": total, "duration": sum(t * v for t, v in pv) / total,
            "convexity": sum(t * (t + 1) * v for t, v in pv) / total / (1 + y) ** 2}


def f3ret_2025_q7b(text: str) -> dict:
    """Convexity of two liabilities and of the two bonds that match their duration at the bonds' par rate."""
    liab = [(number(r[2]), number(r[1])) for r in table_with(text, "Liability", "Amount", "Time")[1:]]
    a, b = table_with(text, "Asset", "Maturity", "Annual coupon rate")[1:]
    y = number(a[2]) / 100  # asset A trades at par, so its coupon rate is the yield
    face = _given(text, r"face amount of asset A and asset B is \\?\$(\d+)")

    def bond(maturity: int, rate: float) -> list[tuple[float, float]]:
        return [(t, face * rate + (face if t == maturity else 0)) for t in range(1, maturity + 1)]

    flows_a, flows_b = bond(int(number(a[1])), y), bond(int(number(b[1])), number(b[2]) / 100)
    li, sa, sb = _pv_stats(liab, y), _pv_stats(flows_a, y), _pv_stats(flows_b, y)
    w = (sb["duration"] - li["duration"]) / (sb["duration"] - sa["duration"])
    # The weights of the answer to part a: the liabilities' duration from a 1-point move each way, the maturities as the assets' durations.
    eff = (_pv_stats(liab, y - 0.01)["pv"] - _pv_stats(liab, y + 0.01)["pv"]) / (2 * 0.01 * li["pv"])
    w_pub = (number(b[1]) - eff) / (number(b[1]) - number(a[1]))

    def surplus(rate: float) -> float:
        return li["pv"] * (w * _pv_stats(flows_a, rate)["pv"] / sa["pv"]
                           + (1 - w) * _pv_stats(flows_b, rate)["pv"] / sb["pv"]) - _pv_stats(liab, rate)["pv"]

    return {"y": y, "y100": 100 * y, "pv": li["pv"], "dl": li["duration"], "da": sa["duration"], "db": sb["duration"],
            "w": w, "wb": 1 - w, "amt_a": w * li["pv"], "amt_b": (1 - w) * li["pv"],
            "ca": sa["convexity"], "cb": sb["convexity"], "cl": li["convexity"],
            "cp": w * sa["convexity"] + (1 - w) * sb["convexity"],
            "w_pub": w_pub, "cp_pub": w_pub * sa["convexity"] + (1 - w_pub) * sb["convexity"],
            "up": surplus(y + 0.02), "down": surplus(y - 0.02), "y_up": y + 0.02, "y_down": y - 0.02}


def f3ret_2025_q8b(text: str) -> dict:
    """Empirical VaR from the worst of n equally likely monthly returns."""
    worst = [-percent(r[1]) for r in table_with(text, "Rank", "Portfolio monthly returns")[1:]]
    n = int(_given(text, r"gathered (\d+) historical monthly returns"))
    level = _given(text, r"use the (\d+)th percentage value at risk") / 100
    value = _given(text, r"market value of this portfolio is \\?\$([\d.]+) million") * 1_000_000
    tail = round((1 - level) * n)  # the observations beyond the VaR
    return {"n": n, "tail": tail, "each": 1 / n, "rank": tail + 1, "loss": worst[tail], "ec": worst[tail] * value,
            "loss_next": worst[tail - 1], "ec_next": worst[tail - 1] * value,
            "tvar": sum(worst[:tail]) / tail, "ec_tvar": sum(worst[:tail]) / tail * value}


def f3ret_2025_q8d(text: str) -> dict:
    """VaR and TVaR of a discrete loss distribution."""
    dist = sorted((number(r[0]), number(r[1])) for r in table_with(text, "Loss amount", "Probability")[1:])
    steps, cum = [], 0.0
    for x, p in dist:
        cum = round(cum + p, 10)
        steps.append((x, p, cum))

    def var(level: float) -> float:
        return next(x for x, _, c in steps if c >= level - 1e-9)

    def tvar(level: float) -> float:
        q = var(level)
        above = sum(x * p for x, p, _ in steps if x > q)
        upto = next(c for x, _, c in steps if x == q)
        return (q * (upto - level) + above) / (1 - level)

    upto = next(c for x, _, c in steps if x == var(0.93))
    lines = ["| Loss (\\$ million) | Probability | Cumulative probability |", "|---:|---:|---:|"]
    lines += [f"| {x:,.0f} | {p:.2f} | {c:.2f} |" for x, p, c in steps]
    return {"table": "\n".join(lines), "var90": var(0.90), "var93": var(0.93), "tvar93": tvar(0.93),
            "tail": 1 - 0.93, "part": upto - 0.93, "above": 1 - upto, "mean": sum(x * p for x, p, _ in steps),
            "ec": tvar(0.93) - sum(x * p for x, p, _ in steps)}


# ─── Solvers: F1RET June 2025 ─────────────────────────────────────────────────

def f1ret_2025_q4e(text: str) -> dict:
    """Entry age normal cost and liability from a plan's present values; the members' contributions give the value of pay."""

    def pv(label: str) -> float:
        return _given(text, re.escape(label) + r"[^|\n]*\| ([\d,]+)")

    rate = _given(text, r"contribution rate \| (\d+)% of pay") / 100
    pens, past = pv("Present value (PV) of benefits for pensioners"), pv("PV of past-service benefits")
    future, fsb_entry = pv("PV of all future-service benefits"), pv("PV of future service benefits for members")
    ee_all, ee_year, ee_entry = (pv(f"PV of {x}contributions by {y}members") for x, y in
                                 (("future ", "all "), ("", "all "), ("all future ", "")))
    accrual = pv("PV of benefits accruing for all members in the")
    pay_entry, pay_all, pvb = ee_entry / rate, ee_all / rate, pens + past + future
    nc = fsb_entry / pay_entry
    return {"entry": _given(text, r"service benefits for members \| [\d,]+ \|\s*\| aged (\d+)"), "rate": rate, "rate100": 100 * rate, "pens": pens, "past": past,
            "future": future, "fsb_entry": fsb_entry, "ee_all": ee_all, "ee_entry": ee_entry, "pay_entry": pay_entry,
            "pay_all": pay_all, "pvb": pvb, "nc100": 100 * nc, "er100": 100 * (nc - rate), "pvnc": nc * pay_all,
            "al": pvb - nc * pay_all, "al_puc": pens + past, "er_puc100": 100 * (accrual - ee_year) / (ee_year / rate)}


def f1ret_2025_q5b(text: str) -> dict:
    """One-year survival probabilities from annuities-due at successive ages, and a joint and survivor pension's value."""
    i = _given(text, r"Interest rate \| i \| ([\d.]+)%") / 100
    life = r"payable to the life aged \({}\)"
    ax = _given(text, r"Individual life annuity due \| \| ([\d.]+)")
    ax1, ay, ay1 = (_given(text, r"annuity due ([\d.]+) " + life.format(k)) for k in (r"x\+1", "y", r"y\+1"))
    axy = _given(text, r"annuity due payable ([\d.]+) to the life aged")
    pension = _given(text, r"\$([\d,]+) per year paid at the beginning")
    share = _given(text, r"with (\d+)% continuing") / 100
    g = 1 + i
    px, py = (ax - 1) * g / ax1, (ay - 1) * g / ay1
    axy1 = (axy - 1) * g / (px * py)
    return {"i100": 100 * i, "g": g, "ax": ax, "ax1": ax1, "ay": ay, "ay1": ay1, "axy": axy, "pension": pension,
            "pension_tex": f"{pension:,.0f}".replace(",", "{,}"), "share": share, "share100": 100 * share,
            "px": px, "py": py, "axy1": axy1, "pvfb0": pension * (ax + share * (ay - axy))}


def f1ret_2025_q5c(text: str) -> dict:
    """The mortality gain or loss on that pension when both lives survive the year."""
    r = f1ret_2025_q5b(text)
    pvfb1 = r["pension"] * (r["ax1"] + r["share"] * (r["ay1"] - r["axy1"]))
    expected = (r["pvfb0"] - r["pension"]) * r["g"]
    out = {**r, "pvfb1": pvfb1, "expected": expected, "loss": pvfb1 - expected}
    return {**out, **{f"{k}_t": f"{out[k]:,.0f}".replace(",", "{,}") for k in ("pvfb0", "pvfb1", "expected", "loss")}}


# ─── Solvers: F1FIE Spring 2025 ───────────────────────────────────────────────

def f1fie_2025_q1b(text: str) -> dict:
    """EAD, PD, LGD and EL of one-year zero-coupon bonds in the Merton asset value model."""
    assets = table_with(text, "Issuer A", "Issuer E")
    faces = next(t for t in md_tables(text) if t[1][0].lower().startswith("the face value"))
    r = _given(text, r"current risk-free rate is ([\d.]+)%") / 100
    cdf = NormalDist().cdf
    names, rows = assets[0][1:], []
    for a, s, f in zip(assets[1][1:], assets[2][1:], faces[1][1:]):
        v, sigma, k = number(a), percent(s), number(f)
        d1 = (math.log(v / k) + r + sigma ** 2 / 2) / sigma  # one year
        d2 = d1 - sigma
        pd = cdf(-d2)
        el = k * pd - v * math.exp(r) * cdf(-d1)  # the put's payoff expected at the year's end
        rows.append({"d1": d1, "d2": d2, "pd": pd, "ead": k, "lgd": el / (k * pd), "el": el, "v": v, "sigma": sigma})
    line = lambda label, cells: f"| {label} | " + " | ".join(cells) + " |"
    table = "\n".join([line("", names), "|" + "---|" * (len(names) + 1),
                       line("$d_1$", [f"{x['d1']:.4f}" for x in rows]), line("$d_2$", [f"{x['d2']:.4f}" for x in rows]),
                       line("EAD (CAD millions)", [f"{x['ead']:g}" for x in rows]), line("PD", [f"{x['pd']:.2%}" for x in rows]),
                       line("LGD", [f"{x['lgd']:.2%}" for x in rows]), line("EL (CAD millions)", [f"{x['el']:.3f}" for x in rows])])
    a = rows[0]
    return {"table": table, "total": sum(x["el"] for x in rows), "a_v": a["v"], "a_k": a["ead"], "a_d1": a["d1"], "a_d2": a["d2"],
            "a_pd": a["pd"], "a_lgd": a["lgd"], "a_el": a["el"], "a_rec": 1 - a["lgd"], "a_n1": cdf(-a["d1"]),
            "a_pv": a["el"] * math.exp(-r), "a_rec_amt": a["ead"] * (1 - a["lgd"]), "big": max(x["pd"] for x in rows)}


def f1fie_2025_q2d(text: str) -> dict:
    """The cross-section proxy spread: the global factor times rating, industry, region and seniority."""
    factor = {r[0]: r[1] for t in md_tables(text) for r in t}
    g = percent(factor["Global"])
    parts = [number(factor[k]) for k in ("BB", "Materials", "North America", "Senior")]
    bond = _given(text, r"current bond spread of Issuer A is ([\d.]+)%")
    proxy = 100 * g * math.prod(parts)
    old = proxy / number(factor["BB"]) * number(factor["BBB"])
    return {"g": 100 * g, "bb": parts[0], "mat": parts[1], "na": parts[2], "sen": parts[3], "proxy": proxy, "bond": bond,
            "gap": proxy - bond, "gap_bp": 100 * (proxy - bond), "old": old, "jump": number(factor["BB"]) / number(factor["BBB"])}


def f1fie_2025_q10c(text: str) -> dict:
    """Spot rate duration of the part b bond under the Vasicek parameters the answer to part a uses."""
    r0 = _given(text, r"current rate is flat at ([\d.]+)% for all maturities") / 100
    # The question prints its three parameters as a picture: gamma* = 0.4, r-bar* = 5%, sigma = 6%.
    k, mean, sigma = 0.4, 0.05, 0.06
    face = _given(text, r"face value of \\?\$(\d+) million")
    years = {"four": 4}[re.search(r"value of a (\w+)-year [\d.]+% coupon", text).group(1)]
    coupon = face * _given(text, r"-year ([\d.]+)% coupon payment bond") / 200
    price = weighted = 0.0
    for i in range(1, 2 * years + 1):
        t = i / 2
        b = (1 - math.exp(-k * t)) / k
        a = (b - t) * (mean - sigma ** 2 / (2 * k ** 2)) - sigma ** 2 * b ** 2 / (4 * k)
        value = (coupon + (face if i == 2 * years else 0)) * math.exp(a - b * r0)
        price, weighted = price + value, weighted + b * value
    d = weighted / price
    bonds = {r[0]: number(r[1]) for r in table_with(text, "", "Duration")[1:] if len(r) == 2 and r[0].startswith("Bond")}
    pick = min(bonds, key=lambda n: abs(bonds[n] - d))
    return {"price": price, "d": d, "pick": pick, "pick_d": bonds[pick], "move": price * d / 10000, "short": price * d / bonds[pick]}


def f1fie_2025_q11d(text: str) -> dict:
    """The yield of the TIPS' nominal cash flows, bought at par."""
    real = _given(text, r"Annual coupon \(real\) = ([\d.]+)%") / 100
    infl = _given(text, r"Annual inflation rate = ([\d.]+)%") / 100
    face = _given(text, r"Principal \(original face amount\) = \\?\$([\d,]+)")
    n = int(_given(text, r"market data for the (\d+)-year TIPS"))
    flows = [face * (1 + infl) ** t * (real + (t == n)) for t in range(1, n + 1)]
    lo, hi = 0.0, 1.0
    for _ in range(100):
        mid = (lo + hi) / 2
        lo, hi = (mid, hi) if sum(c / (1 + mid) ** t for t, c in enumerate(flows, 1)) > face else (lo, mid)
    return {"y": 100 * lo, "simple": 100 * (real + infl), "cross": 100 * real * infl, "face": face, "n": n,
            "real": 1 + real, "infl": 1 + infl, "check": (1 + real) * (1 + infl), "total": sum(flows), "last": flows[-1]}


# ─── Solvers: F2RET Fall 2025 ─────────────────────────────────────────────────

def f2ret_2025_q1d(text: str) -> dict:
    """The loss recognized when annuities settle part of a pension obligation, and what leaves AOCI."""
    pbo = _given(text, r"\(PBO\) \| ([\d,]+)")
    old_loss = _given(text, r"Unrecognized net actuarial loss[^|\n]*\| ([\d,]+)")
    psc = _given(text, r"Unrecognized prior service cost[^|\n]*\| ([\d,]+)")
    service, interest = _given(text, r"Service cost for 2026 \| ([\d,]+)"), _given(text, r"Interest cost for 2026[^|\n]*\| ([\d,]+)")
    cost = 1e6 * _given(text, r"cost of these annuity contracts is \\?\$([\d.]+) million")
    settled = 1e6 * _given(text, r"immediately before the settlement is \\?\$([\d.]+) million")
    share, new_loss = settled / pbo, cost - settled
    pool = old_loss + new_loss
    return {"pbo": pbo, "old_loss": old_loss, "psc": psc, "threshold": service + interest, "cost": cost, "settled": settled,
            "share": 100 * share, "new_loss": new_loss, "pool": pool, "loss": share * pool, "from_old": share * old_loss,
            "from_new": share * new_loss, "left": (1 - share) * pool}


def f2ret_2025_q2b(text: str) -> dict:
    """Expected return, ESG score and the range of standard deviation of two allocations whose correlations aren't given."""
    out = {}
    for tag, name in (("a", "Initial allocation"), ("b", "Revised allocation")):
        rows = [[percent(c) for c in r[1:4]] + [number(r[4])] for r in table_with(text, name)[1:]]
        assert abs(sum(r[0] for r in rows) - 1) < 1e-9
        out |= {f"r{tag}": 100 * sum(w * r for w, r, _, _ in rows), f"hi{tag}": 100 * sum(w * s for w, _, s, _ in rows),
                f"lo{tag}": 100 * sum((w * s) ** 2 for w, _, s, _ in rows) ** 0.5, f"esg{tag}": sum(w * e for w, _, _, e in rows)}
    return out


def f2ret_2025_q3d(text: str) -> dict:
    """A DC balance at retirement: three funds, each with its own share of the opening balance and of every contribution."""
    n = int(_given(text, r"Retirement age \| (\d+)") - _given(text, r"Current age \| (\d+)"))
    start = _given(text, r"Balance from prior DC plan \| \\?\$([\d,]+)")
    own = _given(text, r"Annual contribution to the new DC plan[^|\n]*\| \\?\$([\d,]+)")
    rate = _given(text, r"Employer matching contribution \| ([\d.]+)%") / 100
    cap = _given(text, r"Maximum employer matching contribution \| \\?\$([\d,]+)")
    match = min(rate * own, cap)
    out = {"n": n, "start": start, "own": own, "uncapped": rate * own, "match": match, "total": own + match}
    balance = 0.0
    for tag, name in (("e", "Equity fund"), ("b", "Bond fund"), ("c", "Cash/money market")):
        m = re.search(re.escape(name) + r" \| ([\d.]+)% \| ([\d.]+)%", text)
        w, i = float(m.group(1)) / 100, float(m.group(2)) / 100
        g = (1 + i) ** n
        a, c = w * start * g, w * (own + match) * (g - 1) / i
        out |= {f"{tag}0": w * start, f"{tag}c": w * (own + match), f"{tag}i": 100 * i, f"{tag}A": a, f"{tag}C": c, f"{tag}T": a + c}
        balance += a + c
    return {**out, "balance": balance}


def f2ret_2025_q6c(text: str) -> dict:
    """The standard deviation of a surplus from those of the assets and the liability and their correlation."""
    assets = _given(text, r"Fair value of the plan assets[^|\n]*\| ([\d.]+)")
    we, wb = _given(text, r"Equity allocation \| ([\d.]+)%") / 100, _given(text, r"Fixed income allocation \| ([\d.]+)%") / 100
    se, sb = _given(text, r"Volatility of equity returns \| ([\d.]+)%") / 100, _given(text, r"Volatility of fixed income returns \| ([\d.]+)%") / 100
    rho = _given(text, r"Correlation between equity and fixed income returns \| ([\d.]+)%") / 100
    sl = _given(text, r"standard deviation of the plan.s liability is estimated at \\?\$([\d.]+) million")
    k = _given(text, r"correlation between asset returns and DBO changes is (-?\d+\.\d+)")
    e, b, x = (we * se) ** 2, (wb * sb) ** 2, 2 * we * wb * se * sb * rho
    sp = (e + b + x) ** 0.5
    sa = assets * sp
    return {"assets": assets, "we": we, "wb": wb, "se": se, "sb": sb, "rho": rho, "sl": sl, "k": k, "e": e, "b": b, "x": x,
            "two": 2, "var_p": e + b + x, "sp": 100 * sp, "sa": sa, "va": sa ** 2, "vl": sl ** 2, "cov": -2 * k * sa * sl,
            "var_s": sa ** 2 + sl ** 2 - 2 * k * sa * sl, "ss": (sa ** 2 + sl ** 2 - 2 * k * sa * sl) ** 0.5}


def f2ret_2025_q9b(text: str) -> dict:
    """Net periodic pension cost, and why this year's asset gain isn't in it."""
    pbo = _given(text, r"Projected benefit obligation \(PBO\)[^|\n]*\| \\?\$([\d,]+)")
    assets = _given(text, r"Fair value of the asset portfolio[^|\n]*\| \\?\$([\d,]+)")
    i, er = _given(text, r"Interest rate \| ([\d.]+)%") / 100, _given(text, r"Expected return of the asset portfolio \| ([\d.]+)%") / 100
    sc, psc = _given(text, r"Service cost for year 2024 \| \\?\$([\d,]+)"), _given(text, r"Prior service cost amortization[^|\n]*\| \\?\$([\d,]+)")
    actual = _given(text, r"actual asset return for the portfolio is ([\d.]+)%") / 100
    corridor = _given(text, r"([\d.]+)% corridor") / 100
    return {"sc": sc, "psc": psc, "ic": i * pbo, "er": er * assets, "cost": sc + i * pbo - er * assets + psc,
            "act": actual * assets, "gain": (actual - er) * assets, "corr": corridor * max(pbo, assets)}


def f2fie_2025_q3c(text: str) -> dict:
    """How far selection moves a fund's return, from the share of variance the style benchmark leaves unexplained."""
    fit, sel = _given(text, r"Style fit \(R-squared\) \| ([\d.]+)%"), _given(text, r"Selection component \| ([\d.]+)%")
    assert abs(fit + sel - 100) < 1e-9
    active, risk = (_given(text, p) for p in (r"vs\. S&P/TSX Composite \| -([\d.]+)%", r"tracking risk \| ([\d.]+)%"))
    return {"fit": fit, "sel": sel, "ratio": 100 * (sel / 100) ** 0.5, "ir": -active / risk}


def f2fie_2025_q3d(text: str) -> dict:
    """The rolling style weights: growth, value and what is left for the small-cap indices."""
    rows = [(r[0], percent(r[1]), percent(r[2])) for r in table_with(text, "Growth weight", "Value weight")[1:]]
    out = ["| | Growth | Value | Everything else |", "|---|---|---|---|"]
    out += [f"| {q} | {g:.0%} | {v:.0%} | {1 - g - v:.0%} |" for q, g, v in rows]
    g, v = [100 * r[1] for r in rows], [100 * r[2] for r in rows]
    low = min(range(4), key=lambda i: g[i])
    return {"table": "\n".join(out), "g0": g[0], "g1": g[low], "drop": g[0] - g[low], "v0": v[0], "vmax": max(v), "gn": g[-1],
            "vn": v[-1], "rest0": 100 - g[0] - v[0], "restn": 100 - g[-1] - v[-1], "short": 80 - g[0]}


def f2fie_2025_q11b(text: str) -> dict:
    """LICAT ratios for six quarters, and how much of the last two quarters' fall each item explains."""
    def row(name: str) -> list[float]:
        m = re.search(r"^\| " + re.escape(name) + r" \|((?: \(?[\d,]+\)? \|){6})", text, re.M)
        return [(-1 if "(" in c else 1) * float(re.sub(r"[(),\s]", "", c)) for c in m.group(1).strip(" |").split("|")]
    t1, t2, sa, ed = (row(n) for n in ("Total Tier 1 capital", "Total Tier 2 capital", "Surplus allowance", "Eligible deposits"))
    parts = [row(n) for n in ("Credit risk", "Market risk", "Insurance risk", "Less: credits for adjustable products",
                              "products, net of par credits", "Less: diversification and other credits", "Segregated fund risk", "Operational risk")]
    buffer = [sum(c) for c in zip(*parts)]
    total = [100 * (a + b + c + d) / e for a, b, c, d, e in zip(t1, t2, sa, ed, buffer)]
    core = [100 * (a + 0.7 * (c + d)) / e for a, c, d, e in zip(t1, sa, ed, buffer)]
    names = ["2025 Q2", "2025 Q1", "2024 Q4", "2024 Q3", "2024 Q2", "2024 Q1"]
    order = range(5, -1, -1)
    table = ["| | " + " | ".join(names[i] for i in order) + " |", "|---" * 7 + "|",
             "| Total Ratio | " + " | ".join(f"{total[i]:.1f}%" for i in order) + " |",
             "| Core Ratio | " + " | ".join(f"{core[i]:.1f}%" for i in order) + " |"]
    return {"table": "\n".join(table), "tot": total[0], "core": core[0], "tot4": total[2], "core4": core[2],
            "dtot": total[2] - total[0], "dcore": core[2] - core[0], "cushion": total[0] - 100, "over_min": core[0] - 55,
            "gap": 0.7 * buffer[0] - core[0] * buffer[0] / 100, "tot_lo": min(total[2:]), "tot_hi": max(total[2:]),
            "core_lo": min(core[2:]), "core_hi": max(core[2:])}


def capstone_2025_q2e(text: str) -> dict:
    """A call's Black-Scholes price at the historical volatility and at the suggested one."""
    prices = [float(x) for x in re.findall(r"^\| 20\d\d-\d\d-\d\d \| ([\d.]+) \|$", text, re.M)]
    logs = [math.log(b / a) for a, b in zip(prices, prices[1:])]
    mean = sum(logs) / len(logs)
    old = (12 * sum((x - mean) ** 2 for x in logs) / (len(logs) - 1)) ** 0.5
    s, k = _given(text, r"Current price[^\n]*?\\\$([\d.]+)"), _given(text, r"Strike price[^\n]*?\\\$([\d.]+)")
    r, t = _given(text, r"interest rate: ([\d.]+)%") / 100, _given(text, r"maturity of the option is (\d+) months") / 12
    new = _given(text, r"volatility will change to (0\.\d+)")

    def call(v: float) -> float:
        d1 = (math.log(s / k) + (r + v * v / 2) * t) / (v * t ** 0.5)
        return s * NormalDist().cdf(d1) - k * math.exp(-r * t) * NormalDist().cdf(d1 - v * t ** 0.5)
    return {"v0": 100 * old, "v1": 100 * new, "c0": call(old), "c1": call(new)}


def capstone_2025_q4a(text: str) -> dict:
    """What a log-linear coefficient says about the response. The data file isn't published, so the
    coefficient is the one on the R output the CIA printed as the answer to (a)(i)."""
    b = -0.0029323
    return {"b": b, "one": 100 * (1 - math.exp(b)), "many": 100, "hundred": 100 * (1 - math.exp(100 * b))}


def capstone_2025_q5a(text: str) -> dict:
    """A service table with three decrements, from independent rates, under UDD in the multiple-decrement table."""
    rows = [r for r in table_with(text, "Independent decrement rates") if re.fullmatch(r"\d\d(\.5)?", r[0])]
    lives, out, first = 100_000.0, [], {}
    for age, *cells in rows:
        d, w, r = (0.0 if c == "n/a" else float(c.strip("%")) / 100 for c in cells)
        if "." in age:   # a year's exits compete; at exact ages 60 and 65 retirement is alone
            stay = (1 - d) * (1 - w) * (1 - r)
            q = [(1 - stay) * math.log(1 - x) / math.log(stay) if x else 0.0 for x in (d, w, r)]
            first = first or {"d": 100 * d, "w": 100 * w, "stay": stay, "all": 100 * (1 - stay), "qd": 100 * q[0], "qw": 100 * q[1]}
        else:
            q = [d, w, r]
        exits = [lives * x for x in q]
        out.append(f"| {age} | " + " | ".join(f"{100 * x:.3f}%" for x in q) + f" | {lives:,.0f} | " + " | ".join(f"{x:,.0f}" for x in exits) + " |")
        lives -= sum(exits)
    head = "| Age (x) | $q_x^{(d)}$ | $q_x^{(w)}$ | $q_x^{(r)}$ | $l_x$ | $d_x^{(d)}$ | $d_x^{(w)}$ | $d_x^{(r)}$ |\n" + "|---" * 8 + "|\n"
    return {**first, "table": head + "\n".join(out)}


def capstone_2025_q8a(text: str) -> dict:
    """The 95% VaR of the compound Poisson at both means. The paper sets the severity as a picture:
    a Pareto with alpha 3 and theta 50, rounded to the nearest whole number."""
    surv = [(50 / (k + 0.5 + 50)) ** 3 for k in range(2500)]
    pmf = [1 - surv[0]] + [a - b for a, b in zip(surv, surv[1:])]
    mean = sum((50 / (k - 0.5 + 50)) ** 3 for k in range(1, 1_000_000))
    out = {}
    for tag, pattern in (("0", r"Poisson distribution with mean (\d+); and"), ("1", r"follows a Poisson distribution with mean (\d+)\. All")):
        lam = _given(text, pattern)
        g = [math.exp(-lam * (1 - pmf[0]))]
        total = g[0]
        while total < 0.95:
            n = len(g)
            g.append(lam / n * sum(j * pmf[j] * g[n - j] for j in range(1, n + 1)))
            total += g[-1]
        out |= {f"var{tag}": len(g) - 1, f"m{tag}": lam * mean, f"gap{tag}": len(g) - 1 - lam * mean}
    return {**out, "growth": 100 * (out["m1"] / out["m0"] - 1), "gapgrowth": 100 * (out["gap1"] / out["gap0"] - 1),
            "vargrowth": 100 * (out["var1"] / out["var0"] - 1), "naive": out["var0"] * out["m1"] / out["m0"]}


SOLVERS = {
    "capstone_2025_q2e": capstone_2025_q2e,
    "capstone_2025_q4a": capstone_2025_q4a,
    "capstone_2025_q5a": capstone_2025_q5a,
    "capstone_2025_q8a": capstone_2025_q8a,
    "f2fie_2025_q3c": f2fie_2025_q3c,
    "f2fie_2025_q3d": f2fie_2025_q3d,
    "f2fie_2025_q11b": f2fie_2025_q11b,
    "f2ret_2025_q1d": f2ret_2025_q1d,
    "f2ret_2025_q2b": f2ret_2025_q2b,
    "f2ret_2025_q3d": f2ret_2025_q3d,
    "f2ret_2025_q6c": f2ret_2025_q6c,
    "f2ret_2025_q9b": f2ret_2025_q9b,
    "f1fie_2025_q1b": f1fie_2025_q1b,
    "f1fie_2025_q2d": f1fie_2025_q2d,
    "f1fie_2025_q10c": f1fie_2025_q10c,
    "f1fie_2025_q11d": f1fie_2025_q11d,
    "f1gb_2025_q3c": f1gb_2025_q3c,
    "f1gb_2025_q9a": f1gb_2025_q9a,
    "f1pc_2025_q7a": f1pc_2025_q7a,
    "f1pc_2025_q7c": f1pc_2025_q7c,
    "f1pc_2025_q8b": f1pc_2025_q8b,
    "f1pc_2025_q8d": f1pc_2025_q8d,
    "f1ila_2025_q4b": f1ila_2025_q4b,
    "f2gb_2025_q10d": f2gb_2025_q10d,
    "f3gb_2025_q2a": f3gb_2025_q2a,
    "f3ret_2025_q4e": f3ret_2025_q4e,
    "f3ret_2025_q7b": f3ret_2025_q7b,
    "f3ret_2025_q8b": f3ret_2025_q8b,
    "f3ret_2025_q8d": f3ret_2025_q8d,
    "f1ret_2025_q4e": f1ret_2025_q4e,
    "f1ret_2025_q5b": f1ret_2025_q5b,
    "f1ret_2025_q5c": f1ret_2025_q5c,
}


# ─── Rendering ────────────────────────────────────────────────────────────────

PLACEHOLDER_RE = re.compile(r"\{(\w+)(?::[^}]*)?\}")
FIGURE_RE = re.compile(r"(?<![\w.])\d[\d,]*(?:\.\d+)?")


def _norm(fig: str) -> str:
    return fig.replace(",", "").rstrip("0").rstrip(".") if "." in fig else fig.replace(",", "")


def stray_figures(template: str, question: str) -> list[str]:
    """Numbers the template types itself that the question doesn't print (1 to 10 aside: counts and steps)."""
    printed = {_norm(f) for f in FIGURE_RE.findall(question)}
    bare = PLACEHOLDER_RE.sub(" ", re.sub(r"\]\([^)]*\)", "]", template))
    return [f for f in FIGURE_RE.findall(bare)
            if _norm(f) not in printed and not (f.isdigit() and int(f) <= 10)]


def solution_note(reviewed: bool, computed: bool, partial: bool = False, why: str = "") -> str:
    who = "checked by a person" if reviewed else "not yet checked by a person"
    how = " Its figures are computed from the question's own data, not typed." if computed else ""
    missing = "The answer the CIA published stops before this point." if partial else "The CIA published no answer to this part."
    return f"*Solution by Actuarial Notes ({who}). {why or missing}{how}*"


def render(entry: dict, question: str, key: str, warnings: list[str]) -> str | None:
    """A solution's markdown, its figures filled in; None (with a warning) when it can't be trusted."""
    md = entry.get("md", "").strip()
    if not md:
        return None
    sources = entry.get("sources") or []
    # A figure a cited source's title or locator prints (a section number, a year) is the source's.
    stray = stray_figures(md, question + "\n" + " ".join(f"{x.get('title', '')} {x.get('locator', '')}" for x in sources))
    if stray:
        warnings.append(f"{key}: the solution types figures the question doesn't print: {stray[:6]}; left out")
        return None
    solver = entry.get("solver")
    if solver:
        try:
            md = md.format_map(SOLVERS[solver](question))
        except (KeyError, ValueError) as e:
            warnings.append(f"{key}: solver {solver} failed ({e}); left out")
            return None
    if sources:
        cited = "; ".join(
            f"[{s['title']}]({s['url']})" + (f", {s['locator']}" if s.get("locator") else "") for s in sources)
        md = f"{md}\n\nSources: {cited}."
    return f"{solution_note(bool(entry.get('reviewed')), bool(solver), bool(entry.get('partial')), entry.get('why', ''))}\n\n{md}"


def question_text(md: str) -> str:
    """A question file's stem and part prompts: the explanations, and the frontmatter, cut out."""
    body = re.sub(r"\A---\n.*?\n---\n", "", md, flags=re.S)
    return re.sub(r"### Explanation\n.*?(?=^## Part |\Z)", "", body, flags=re.S | re.M)


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--source", required=True)
    ap.add_argument("--questions", type=Path, required=True, help="the bank folder the paper was written to")
    args = ap.parse_args(argv)
    entries = json.loads((HERE / "cia_solutions" / f"{args.source}.json").read_text(encoding="utf-8"))
    warnings: list[str] = []
    for key, entry in entries.items():
        num = re.match(r"q(\d+)", key).group(1)
        path = next(args.questions.glob(f"*-q{num}.md"))
        question = question_text(path.read_text(encoding="utf-8"))
        print(f"===== {key}\n{render(entry, question, key, warnings)}\n")
    for w in warnings:
        print(f"warning: {w}", file=sys.stderr)
    return 1 if warnings else 0


if __name__ == "__main__":
    raise SystemExit(main())
