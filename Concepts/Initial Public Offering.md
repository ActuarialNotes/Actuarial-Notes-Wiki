---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-cap-c4b
  content_hash: sha256:b7d2068bde4861671c53196347f8dbd2ead3bf3b479f80ce57558bbddbf55887
  sources:
    - "Torys, Initial Public Offerings in Canada (2026), sha256:01ad29207da6a974731bfd9a5f909ae99ac91a1f4e6765750b352ddaf9135cc9 — https://www.torys.com/-/media/project/zenith-tenant/zenith-site/pdf/business-law-guides/2026/initial-public-offerings-in-canada.pdf"
    - "National Instrument 45-106, consolidated to September 19, 2025, sections 2.10 and 5A.2, sha256:ec0a065118260c3406d183f1ef547274dbe7d359ca268cf6e8e1539817e116b1 — https://fcnb.ca/sites/default/files/2026-07/45-106-NI-CONS-2025-09-19-E.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Initial Public Offering.md
---

An **Initial Public Offering** (IPO) is a company's first sale of its shares to the public. In Canada the shares are offered under a **prospectus**, a document describing the business and its risks that is filed with each securities regulator where they are offered. The amount the company receives is

> $$\text{Net proceeds} = n\,P\,(1 - c) - F$$

- $n$ is the number of new shares sold, and $P$ is the price of each.
- $c$ is the underwriters' commission.
- $F$ is the other cost of the issue, such as legal, audit and filing fees.

> [!example]- What does a company receive from 5 million new shares at $\$12$, with a $6\%$ commission and $\$1.5$ million of other costs? {Example}
> - The gross proceeds are $5 \times 12 = \$60$ million.
> - The commission is $0.06 \times 60 = \$3.6$ million.
> - The net proceeds are $60 - 3.6 - 1.5 = \$54.9$ million, so the issue costs $8.5\%$ of the money raised.

## Steps in Canada

1. The company chooses its lead underwriter, lawyers and auditors, and the underwriters review the business (due diligence).
2. It files a preliminary prospectus. The regulator's staff comment on it.
3. The underwriters market the issue on a road show and collect expressions of interest from investors.
4. The price is set, and the company files the final prospectus.
5. The regulator issues a receipt, and the shares can be sold.
6. The company becomes a **reporting issuer** and must keep publishing its results and other important news.

Listing on a stock exchange is a separate application, and the exchange has rules of its own.

| Underwriting | Who bears the risk that shares don't sell |
| :--- | :--- |
| **Firm commitment** | The underwriters, who buy all the shares at a fixed price and resell them |
| **Best efforts** | The company. The underwriters sell what they can |

An **over-allotment option** lets the underwriters buy some more shares at the issue price, to cover the extra orders they accepted.

## Reasons for and against

| For | Against |
| :--- | :--- |
| It raises a large amount for growth | Costs are high. Commissions in Canada are typically 4% to 7% of the proceeds |
| Early investors can sell their shares | Founders own a smaller part and may lose control |
| Listed shares can pay for acquisitions and reward staff | Results and pay become public |
| The company is better known | Reporting rules bring continuing costs |

New shares are often priced below what they trade at on the first day. The difference is **money left on the table**, a cost to the existing shareholders:

> $$\text{Money left on the table} = n\,(P_1 - P)$$

- $P_1$ is the price at the end of the first day.

> [!example]- How much was left on the table if the shares above closed at $\$15$ on the first day? {Example}
> - The amount is $5 \times (15 - 12) = \$15$ million.
> - That is almost three times the $\$5.1$ million of fees.
> - A higher issue price would have raised more, with a greater risk that the issue didn't sell.

## Additional issues

A listed company raises more equity by a further issue:

- A **seasoned offering** sells new shares to the public under another prospectus.
- A **bought deal** is one in which the underwriters agree to buy the whole issue before the prospectus is filed. It is quick, and the underwriters take the price risk. It isn't used for an IPO.
- A **rights issue** offers the new shares to existing shareholders first, in proportion to what they hold.

A seasoned offering usually costs less than an IPO, because the company already reports to the public and its shares have a market price. The price often falls when it is announced ([[Pecking Order Theory]]).

In a rights issue at a discount, the price of a share after the issue should be

> $$P_X = \frac{N P_0 + n P}{N + n}$$

- $N$ is the number of shares before the issue, and $P_0$ is their price.
- $n$ is the number of new shares, and $P$ is the subscription price.

> [!example]- What happens to a shareholder's wealth in a one-for-four rights issue at $\$16$ when the shares trade at $\$20$? {Example}
> - The price after the issue is $(4 \times 20 + 16)/5 = \$19.20$.
> - A holder of four shares who subscribes has $5 \times 19.20 = \$96$, which is the $\$80$ of shares and the $\$16$ paid in.
> - A holder who sells the right gets $19.20 - 16 = \$3.20$, and $4 \times 19.20 + 3.20 = \$80$.
> - The discount costs nothing to a holder who acts. One who does nothing loses $\$3.20$.

## Private placements

A **private placement** is a sale of securities under an exemption from the prospectus requirement. In Canada most of the exemptions are in National Instrument 45-106. Common ones are:

| Exemption | Who can buy |
| :--- | :--- |
| Accredited investor | Institutions, and individuals above set levels of income or assets |
| Minimum amount | A buyer that isn't an individual and pays at least $\$150{,}000$ in cash |
| Family, friends and business associates | People close to those who run the business |
| Offering memorandum | The public, with a shorter disclosure document and limits for most individuals |
| Listed issuer financing | Any buyer, from a company already listed and reporting for at least 12 months, up to a limit on what it raises in a year |

The issuer saves time and disclosure, and doesn't become a reporting issuer by using an exemption. Under most exemptions the buyers can't freely resell the securities at first, so they ask for a higher return. Both shares and debt are sold this way. A life insurer often buys privately placed bonds to hold against long liabilities, as [[Private Debt]] describes.

> [!example]- Should a company raise $\$20$ million by an IPO or a private placement? {Example}
> The company is young and growing, and it doesn't want competitors to see its accounts. Two pension funds are willing to invest.
>
> - The pension funds are accredited investors, so no prospectus is needed.
> - The fixed costs of an IPO would be a large part of $\$20$ million, and it would make the accounts public.
> - A private placement suits it now, at the price of a lower valuation for illiquid shares. An IPO may follow when it needs more money and its early investors want to sell.

> [!trap] Counting the owners' sales as money for the company
> Founders and early investors may sell their own shares in the same offering. The company receives money only for the new shares it issues.
