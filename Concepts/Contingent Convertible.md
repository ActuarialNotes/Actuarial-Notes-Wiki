---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f2fie-b
  content_hash: sha256:d311b238fac766b7fa74d79ff832d2ef1cfa64db811a5ccc32309cc6f276204d
  sources:
    - "OSFI, Capital Adequacy Requirements (2026), Chapter 2, section 2.2, sha256:bd71845816273dfe81010f5730777e0f921244d00d502efe942057acaeb1bb44 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/capital-adequacy-requirements-car-2026-chapter-2-definition-capital"
    - "Bank for International Settlements, CoCos: a primer (2013), abstract page only, sha256:15bafe65418bf3b4c00ab757daeeaec6ee0ea47246be26082ef6d458a21c39b7 — https://www.bis.org/publ/qtrpdf/r_qt1309f.htm"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Contingent Convertible.md
---

A **Contingent Convertible**, or CoCo, is a debt or preferred share issued by a bank or insurer that turns into common shares, or is written down, when a trigger is met. It adds to the issuer's equity at the time when new equity is hardest to raise.

Two features define one:

| Feature | Choices |
| :--- | :--- |
| Trigger | **Mechanical**, when a capital ratio falls below a set level, or **discretionary**, when the regulator judges that the issuer is no longer viable |
| Loss absorption | **Conversion** into common shares, or a **write-down** of the principal |

An ordinary convertible bond is different. Its holder chooses to convert, usually when the share price has risen. The holder of a contingent convertible has no choice, and the conversion comes when the shares have fallen.

## What the holder receives on conversion

If each $\$1$ of face value converts at a price $P_c$, the holder of face value $F$ gets shares worth

> $$\frac{F}{P_c} \times S, \qquad P_c = \max(S, P_{\min})$$

- $S$ is the market price of the shares when the trigger is met.
- $P_{\min}$ is a floor price set in the terms, which limits how many shares can be issued.

> [!example]- What is left for the holder when the share price has fallen below the floor? {Example}
> - A holder has $\$1{,}000$ of face value. The floor price is $\$5$, and the shares are at $\$2$ when the trigger is met.
> - The conversion price is $\$5$, so the holder gets 200 shares.
> - They are worth $\$400$, a loss of 60%.
> - With no floor the holder would get 500 shares worth $\$1{,}000$, and the old shareholders would bear the loss through dilution.

## Canadian rules

OSFI's requirements for **non-viability contingent capital** apply to a bank's preferred shares and subordinated debt that count as regulatory capital. The main points in chapter 2 of its Capital Adequacy Requirements are:

- The terms must require a full and permanent conversion into common shares when a trigger is met.
- One trigger is an announcement by the Superintendent that the bank has ceased to be viable, or is about to, and that conversion is reasonably likely to restore it.
- The other is an announcement that the bank has agreed to accept capital, or equivalent support, from a federal or provincial government without which it would have been found non-viable.
- The conversion must refer to the market value of the shares, and must include a limit on the number issued.
- The terms should leave former holders of subordinated debt better off than former preferred shareholders, and both better off than the old common shareholders.
- Conversion isn't a default.

## Why invest

- The yield is higher than on the same issuer's senior debt, because the holder may lose first and coupons on some issues can be cancelled.
- In normal times it behaves like a bond. Near the trigger it behaves like a share, so its losses come with those on the issuer's shares and the rest of the financial sector.
- Its price depends on how likely the trigger is and how much is lost. A discretionary trigger is hard to model.

It is sometimes grouped with [[Insurance-Linked Securities|insurance-linked securities]] such as [[CAT Bonds|catastrophe bonds]], because in both the investor's principal pays for a loss when an event occurs. The event here is the weakness of the issuer, so the risk is tied to financial markets. A catastrophe bond's isn't.

> [!trap] Counting the issuer's shares as extra protection
> When the trigger is met the holder joins the common shareholders, or ranks behind them if the principal is written off. The seniority shown in good times doesn't hold.
