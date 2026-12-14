# eKYC in Malaysia: the BNM e-KYC Policy Document explained

Canonical page: https://idmetagroup.com/ekyc-malaysia  
Publisher: IDmeta (IDmeta Group Pty Ltd, Melbourne, Australia)  
Updated: 2026-12-14

A practical, paragraph-referenced guide to Bank Negara Malaysia's e-KYC Policy Document (BNM/RH/PD 030-16), the FAQ that accompanies it, and the other rules that shape remote onboarding in Malaysia — plus what IDmeta offers and where we are on certification.

## The short answer

Bank Negara Malaysia's e-KYC Policy Document (BNM/RH/PD 030-16, issued and effective 15 April 2024) lets banks, insurers, takaful operators, money services businesses and e-money issuers onboard customers remotely. Each e-KYC solution must cover document verification, biometric matching and liveness detection. Where decisions are automated, institutions measure the False Acceptance Rate (FAR) monthly: above 3% needs a Board-level risk assessment, and above 5% in any two months within four must be reported to BNM within seven working days. The technology provider's modules must be assessed by a credible external independent assessor — and BNM's FAQ confirms one assessment can serve many institutions.

## Who the e-KYC Policy Document applies to

According to [BNM](https://www.bnm.gov.my/-/pd-ekyc-en), the policy document applies to licensed banks, licensed investment banks, licensed Islamic banks, licensed life insurers, licensed family takaful operators, prescribed development financial institutions, licensed money services businesses, and approved issuers of designated payment instruments (including e-money issuers). It was issued and took effect on 15 April 2024, replacing the June 2020 version, and covers both individuals and legal persons.

Capital market intermediaries regulated by the Securities Commission follow the SC's own AML/CFT guidelines for non-face-to-face onboarding, rather than BNM's policy document.

## The three e-KYC modules (paragraph 8.10)

| Module | What BNM expects | How IDmeta delivers it |
|---|---|---|
| Document verification | The government-issued ID is authentic, using fraud-detection techniques | MyKad, MyPR and passport checks: OCR, tampering and forgery detection (docs) |
| Biometric matching | The customer matches the government-issued ID | Selfie-to-ID face match (docs) |
| Liveness detection | The customer is a live subject, not an impersonator | Passive liveness with deepfake and injection-attack signals (docs) |

Paragraph 8.7 adds that institutions should use an appropriate combination of authentication factors, scaled to risk ([policy document](https://www.bnm.gov.my/media/p2klcd44/pd_ekyc-apr2024.pdf)).

## False Acceptance Rate: thresholds and sampling

Where AI or machine learning automates the onboarding decision, institutions calculate FAR as false positives ÷ (false positives + true negatives) × 100 (paragraph 8.21) and act on it as follows (Appendix 2, Table 1):

| Level | FAR | Required action |
|---|---|---|
| 1 | 0–3% | Continuously monitor and improve |
| 2 | Above 3% | Risk assessment and notification to the Board, internal review and rectification |
| 3 | Above 5% for any two months within a four-month period | Notify BNM in writing within seven working days of the latest audit |

**Sampling:** the monthly sample must reach at least a 95% confidence level with a 3% margin of error, or 400 cases, whichever is higher (Appendix 2). BNM's [FAQ](https://www.bnm.gov.my/media/efomrtey/faq-ekyc-apr24.pdf) gives the worked example of about 696 samples for 2,000 onboarded customers, and requires 100% sampling where fewer than 400 customers are onboarded in a month. For example, 10,000 onboarded customers a month needs about 965 samples; 500 needs the 400-case minimum.

## Independent assessment of the technology provider

Paragraph 8.22 and Appendix 3 require the solution's three modules — facial recognition, liveness detection and ID verification — to be assessed by a credible external independent assessor, with certifications where available (the policy cites ISO/IEC 19794-5 for facial images and ISO/IEC 30107-3 for liveness). BNM's [FAQ](https://www.bnm.gov.my/media/efomrtey/faq-ekyc-apr24.pdf) (Q12–Q13) clarifies that:

- the assessment requirement applies to the technology provider, not the financial institution;
- a provider can rely on a single assessment across all the institutions it serves; and
- relevant ISO-equivalent certifications are acceptable.

On timing, the assessment is due before implementation, unless it was done within the past two years, or the provider has a good track record with other financial institutions and completes it no later than one year after implementation (footnote 11).

Separately, the institution must carry out due diligence on the provider, validated by an independent party, covering its track record with regulated entities and its technical capabilities (paragraph 8.23), and revalidate at least every three years or after material changes (paragraph 8.24).

## Customers who are falsely rejected

BNM's FAQ (Q4) says false-negative customers should not be immediately dismissed: institutions should consider remedial action where customers can prove their identity, and improve the solution to reduce future false negatives. A practical approach is a reviewed fallback path, for example a second capture attempt, manual review in the IDmeta dashboard, or a hosted Direct Link the customer can complete later.

## MyDigital ID and national digital identity

BNM's FAQ (Q5) allows institutions to consider a trusted and secure national digital ID on top of their existing e-KYC processes, subject to their own risk assessment. It does not replace the three-module requirement. MyDigital ID is being piloted with banking institutions; we will update this guide as BNM's position develops.

## Data protection: the 2024 PDPA amendments

The Personal Data Protection (Amendment) Act 2024 changes how e-KYC data is handled:

- Biometric data is now sensitive personal data, with stricter conditions for processing (from 1 April 2025).
- Data processors, including verification vendors, have direct security obligations (from 1 April 2025).
- Cross-border transfers move from a whitelist to conditions-based rules under section 129 (from 1 April 2025).
- Data protection officer appointment and mandatory breach notification apply from 1 June 2025, with notification to the Commissioner expected within 72 hours of becoming aware of a notifiable breach.

When you assess a provider, ask where biometric and ID data is processed and stored, and what it gives you for your transfer and breach-notification obligations.

## What IDmeta offers in Malaysia

- MyKad, MyPR and passport document verification with tampering detection.
- Passive liveness, face match and deepfake signals.
- AML, PEP and sanctions screening with ongoing monitoring.
- [Malaysia KYB](https://docs.idmetagroup.com/products/kyb/my-kyb-comprehensive) and [UBO](https://docs.idmetagroup.com/products/kyb/my-ubo) checks for business onboarding.
- Custom forms and e-signature in the same journey, and IDmeta KYT for transaction monitoring.
- The same platform in the Philippines, Indonesia and Australia, where IDmeta checks government sources — useful for Malaysian groups expanding to [Indonesia](/ekyc-indonesia) and [the Philippines](/ekyc-philippines).

| IDmeta in Malaysia | Status at 14 December 2026 |
|---|---|
| Local entity | IDMETA SDN BHD, Kuala Lumpur |
| ISO/IEC 27001 | Certified |
| iBeta ISO/IEC 30107-3 presentation attack detection | In progress, not yet issued |
| Independent assessment of e-KYC modules (BNM Appendix 3) | Not yet completed. We will publish the assessor and date when it is. |
| Verification against JPN records | Not offered. MyKad is verified through document and biometric checks. |

## Frequently asked questions

### Which institutions must follow BNM's e-KYC Policy Document?

Licensed banks, investment banks and Islamic banks, licensed life insurers and family takaful operators, prescribed development financial institutions, licensed money services businesses, and approved issuers of designated payment instruments such as e-money issuers.

### What are the three modules of an e-KYC solution in Malaysia?

Document verification, biometric matching against the government-issued ID, and liveness detection (paragraph 8.10 of the policy document).

### What FAR does BNM allow?

BNM sets action levels rather than a single pass mark. Above 3% requires a Board-level risk assessment and internal review. Above 5% for any two months within four months must be notified to BNM within seven working days.

### How many cases must be sampled each month for FAR?

At least enough for a 95% confidence level with a 3% margin of error, or 400 cases, whichever is higher. If fewer than 400 customers are onboarded in a month, sample all of them. For 2,000 onboarded customers, BNM's FAQ gives about 696.

### Who has to obtain the independent assessment — the bank or the vendor?

The technology provider. BNM's FAQ says the requirement applies to the provider, not the financial institution, and that one assessment can be relied on across multiple institutions.

### Has IDmeta completed BNM's independent assessment?

Not yet. IDmeta is ISO/IEC 27001 certified and its iBeta ISO/IEC 30107-3 certification is in progress. We will publish the assessor and date when the independent assessment is completed.

### Can MyDigital ID replace e-KYC?

Not under the current FAQ. Institutions may use a trusted national digital ID on top of existing e-KYC processes, subject to their own risk assessment.

### Does IDmeta verify MyKad against JPN records?

No. IDmeta verifies MyKad through document authenticity checks, face match and liveness. It does not currently offer verification against JPN records.

## Contact

Book a demo: https://idmetagroup.com/contact · Developer docs: https://docs.idmetagroup.com · Email: verify@idmetagroup.com
