# BNM e-KYC FAR and sample-size calculator

Canonical page: https://idmetagroup.com/bnm-far-calculator  
Publisher: IDmeta (IDmeta Group Pty Ltd, Melbourne, Australia)  
Updated: 2026-12-14

Work out how many onboarded cases to sample each month and which False Acceptance Rate action level applies under Bank Negara Malaysia's e-KYC Policy Document.

## The short answer

Under BNM's e-KYC Policy Document, institutions using automated e-KYC decisions sample enough onboarded cases each month for a 95% confidence level with a 3% margin of error, or 400 cases, whichever is higher — and all cases if fewer than 400 are onboarded. FAR is false positives ÷ (false positives + true negatives) × 100. Above 3% triggers Board-level action; above 5% in any two months within four must be reported to BNM within seven working days.

## Calculator

Use the interactive calculator at https://idmetagroup.com/bnm-far-calculator to compute the monthly sample size and FAR action level.

## How the numbers work

BNM's [FAQ](https://www.bnm.gov.my/media/efomrtey/faq-ekyc-apr24.pdf) (Q8–Q10) sets the sample size using a 95% confidence level and a 3% margin of error, and gives a worked example of about 696 samples for 2,000 onboarded customers (institutions may round up to 700). Appendix 2 of the [policy document](https://www.bnm.gov.my/media/p2klcd44/pd_ekyc-apr2024.pdf) sets the 400-case minimum and recommends larger samples in the first six months of a new solution.

For the definitions: a false positive is an impostor or non-genuine case that was wrongly accepted; a true negative is a non-genuine case that was correctly rejected.

## Frequently asked questions

### What is the minimum FAR sample size under BNM's e-KYC policy?

Enough cases for a 95% confidence level with a 3% margin of error, or 400 cases per month, whichever is higher. If fewer than 400 customers are onboarded in a month, sample all of them.

### How is FAR calculated?

FAR = false positives ÷ (false positives + true negatives) × 100, as set out in paragraph 8.21 of the policy document.

### What happens if FAR is above 5%?

Level 2 actions apply once FAR exceeds 3%. If FAR exceeds 5% for any two months within a four-month period, the institution must notify BNM in writing within seven working days of the latest audit.

## Contact

Book a demo: https://idmetagroup.com/contact · Developer docs: https://docs.idmetagroup.com · Email: verify@idmetagroup.com
