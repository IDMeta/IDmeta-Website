# eKYC in Malaysia: BNM's e-KYC rules, explained plainly

Canonical page: https://idmetagroup.com/ekyc-malaysia  
Publisher: IDmeta (IDmeta Pty Ltd, Melbourne, Australia)  
Updated: 2026-12-29

If you onboard customers remotely in Malaysia, Bank Negara's e-KYC Policy Document decides what your flow must do and how you'll be judged on it. Here it is, paragraph by paragraph, without the jargon.

## The short answer

Bank Negara Malaysia's e-KYC Policy Document (BNM/RH/PD 030-16, issued and in force since 15 April 2024) lets banks, insurers, takaful operators, money services businesses and e-money issuers onboard customers remotely. Every e-KYC solution has to cover **document verification, biometric matching and liveness detection**. If the decision is automated, you measure the False Acceptance Rate (FAR) every month: above 3% needs a Board-level risk assessment, and above 5% in any two months out of four must be reported to BNM within seven working days. The vendor's modules must be assessed by a credible independent assessor, and BNM's FAQ confirms one assessment can serve many institutions.

At a glance:
- Policy: BNM/RH/PD 030-16
- In force: 15 April 2024
- Modules: Document, Biometric, Liveness
- FAR levels: Above 3% · above 5%
- Local entity: IDMETA SDN BHD, Kuala Lumpur

## Who the e-KYC Policy Document applies to

According to [BNM](https://www.bnm.gov.my/-/pd-ekyc-en), these institutions are in scope. The document replaced the June 2020 version and covers both individuals and legal persons.

| Institution type | Examples |
|---|---|
| Banks | Licensed banks, investment banks and Islamic banks |
| Insurance and takaful | Licensed life insurers and family takaful operators |
| Development finance | Prescribed development financial institutions |
| Money services | Licensed money services businesses |
| Payment instruments | Approved issuers of designated payment instruments, including e-money issuers |

Not covered: capital market intermediaries regulated by the Securities Commission follow the SC's own AML/CFT guidelines for non-face-to-face onboarding.

## The three checks every solution must include

BNM asks for all three (paragraph 8.10). Paragraph 8.7 adds that you should combine authentication factors to suit the risk ([policy document](https://www.bnm.gov.my/media/p2klcd44/pd_ekyc-apr2024.pdf)).

### 01 · Document verification

The government-issued ID is genuine, judged with fraud-detection techniques.

*How IDmeta does it:* MyKad, MyPR and passport checks: OCR, tamper and forgery detection ([docs](https://docs.idmetagroup.com/products/kyc/docu-veri)).

### 02 · Biometric matching

The customer matches the photo on the government-issued ID.

*How IDmeta does it:* Selfie-to-ID face match ([docs](https://docs.idmetagroup.com/products/kyc/biometrics-face-match)).

### 03 · Liveness detection

The customer is a living person, not an impersonator.

*How IDmeta does it:* Passive liveness with deepfake and injection-attack signals ([docs](https://docs.idmetagroup.com/products/kyc/biometrics-verification)).

## False Acceptance Rate: when you have to act

If AI or machine learning makes the onboarding decision, you calculate FAR each month (paragraph 8.21): false positives divided by false positives plus true negatives, times 100. Then you act on it like this.

| FAR level | What you do |
|---|---|
| 0 to 3% | Keep monitoring and improving |
| Above 3% | Risk assessment and Board notification, internal review and fixes |
| Above 5%, in any two months within four | Tell BNM in writing within seven working days of the latest audit |

How many cases to sample: enough for a 95% confidence level with a 3% margin of error, or 400 cases, whichever is higher. If you onboard fewer than 400 customers in a month, sample all of them. BNM's [FAQ](https://www.bnm.gov.my/media/efomrtey/faq-ekyc-apr24.pdf) works through an example of 2,000 onboarded customers, which needs about 696.

## Independent assessment: who has to do what

Two separate jobs, often confused. The vendor gets its modules assessed. You check the vendor.

### Independent assessment of the modules (The technology provider)

Facial recognition, liveness and ID verification, assessed by a credible external assessor, with certifications where available (the policy cites ISO/IEC 19794-5 for facial images and ISO/IEC 30107-3 for liveness).

- **BNM's FAQ (Q12 to Q13) clarifies:** The requirement sits with the provider, not the bank. A provider can rely on one assessment across all the institutions it serves, and ISO-equivalent certifications are accepted ([FAQ](https://www.bnm.gov.my/media/efomrtey/faq-ekyc-apr24.pdf)).
- **When it's due:** Before implementation, unless it was done in the past two years, or the provider has a good track record with other institutions and completes it within a year of going live (footnote 11).

### Your due diligence on the provider (The financial institution)

Separately, you check the provider, validated by an independent party.

- **Covering (8.23):** The provider's track record with regulated entities, and its technical capabilities.
- **Revalidate (8.24):** At least every three years, and after material changes.

## Two answers people often miss

Both come from BNM's FAQ on the policy document.

### Q4 · Don't just turn away false rejections

Customers wrongly rejected shouldn't be dismissed out of hand. Offer a way for them to prove who they are, and improve the solution to cut future false negatives ([FAQ](https://www.bnm.gov.my/media/efomrtey/faq-ekyc-apr24.pdf)). In practice: a second capture attempt, a manual review in the IDmeta dashboard, or a hosted link they can finish later.

### Q5 · MyDigital ID sits on top, not instead

You may consider a trusted national digital ID on top of your existing e-KYC, subject to your own risk assessment. It doesn't replace the three modules ([FAQ](https://www.bnm.gov.my/media/efomrtey/faq-ekyc-apr24.pdf)). MyDigital ID is being piloted with banks, and we'll update this guide as BNM's position develops.

## What the 2024 PDPA amendments change for eKYC

The Personal Data Protection (Amendment) Act 2024 came in in stages. Three changes matter most for identity checks.

### 1 Apr 2025 · Biometrics became sensitive data

Biometric data is now sensitive personal data, with stricter conditions for processing, and data processors, including verification vendors, have their own security duties ([Baker McKenzie](https://insightplus.bakermckenzie.com/bm/data-technology/malaysia-personal-data-protection-amendment-act-2024-to-come-into-force)).

### 1 Apr 2025 · Cross-border transfers changed

The old whitelist gave way to conditions-based rules for sending data out of Malaysia ([Baker McKenzie](https://insightplus.bakermckenzie.com/bm/data-technology/malaysia-personal-data-protection-amendment-act-2024-to-come-into-force)).

### 1 Jun 2025 · DPOs and breach notification

Data protection officers became mandatory, and a notifiable breach must be reported to the Commissioner no later than 72 hours after it happened or you were told of it ([CMS](https://cms.law/en/sgp/legal-updates/new-guidelines-on-mandatory-breach-notifications-under-malaysia-s-personal-data-protection-act-2010)).

## What IDmeta offers in Malaysia, and where we stand

IDmeta is among the providers with accredited or authorised access to government verification services across markets including Australia, Indonesia and the Philippines, and runs these checks in one configurable Trust Flow by API, SDK or no-code Direct Link.

- **Document verification:** MyKad, MyPR and passport checks with tamper detection.
- **Biometrics:** Passive liveness, face match and deepfake signals.
- **AML screening:** AML, PEP and sanctions screening with ongoing monitoring.
- **Business onboarding:** [Malaysia KYB](https://docs.idmetagroup.com/products/kyb/my-kyb-comprehensive) and [UBO](https://docs.idmetagroup.com/products/kyb/my-ubo) checks.
- **One platform across APAC:** The same platform in the Philippines, Indonesia and Australia. Handy for Malaysian groups expanding to [Indonesia](https://idmetagroup.com/ekyc-indonesia) or [the Philippines](https://idmetagroup.com/ekyc-philippines).

Status:
- Local entity: IDMETA SDN BHD, Kuala Lumpur
- Certified: ISO/IEC 27001
- In progress, not yet issued: iBeta ISO/IEC 30107-3 presentation attack detection
- Not yet completed: Independent assessment of e-KYC modules (BNM Appendix 3). We'll publish the assessor and date when it is.
- Not offered: Verification against JPN records. MyKad is verified through document and biometric checks.

## Frequently asked questions

### Which institutions must follow BNM's e-KYC Policy Document?

Licensed banks, investment banks and Islamic banks; licensed life insurers and family takaful operators; prescribed development financial institutions; licensed money services businesses; and approved issuers of designated payment instruments such as e-money issuers.

### What are the three modules of an e-KYC solution in Malaysia?

Document verification, biometric matching against the government-issued ID, and liveness detection (paragraph 8.10 of the policy document).

### What FAR does BNM allow?

BNM sets action levels rather than one pass mark. Above 3% needs a Board-level risk assessment and internal review. Above 5% for any two months within four must be reported to BNM within seven working days.

### How many cases must be sampled each month?

Enough for a 95% confidence level with a 3% margin of error, or 400 cases, whichever is higher. If you onboard fewer than 400 customers in a month, sample all of them. For 2,000 onboarded customers, BNM's FAQ gives about 696.

### Who needs the independent assessment, the bank or the vendor?

The vendor. BNM's FAQ says the requirement applies to the technology provider, not the financial institution, and that one assessment can be relied on across several institutions.

### Has IDmeta completed BNM's independent assessment?

Not yet. IDmeta is ISO/IEC 27001 certified and its iBeta ISO/IEC 30107-3 certification is in progress. We'll publish the assessor and date once the independent assessment is complete.

### Can MyDigital ID replace e-KYC?

Not under the current FAQ. Institutions may use a trusted national digital ID on top of their e-KYC, subject to their own risk assessment.

### Does IDmeta verify MyKad against JPN records?

No. IDmeta verifies MyKad through document authenticity checks, face match and liveness. It doesn't currently offer verification against JPN records.

## Sources

1. [Bank Negara Malaysia, Electronic Know-Your-Customer (e-KYC) policy document page](https://www.bnm.gov.my/-/pd-ekyc-en)
2. [Bank Negara Malaysia, Policy Document on e-KYC (BNM/RH/PD 030-16), 15 April 2024](https://www.bnm.gov.my/media/p2klcd44/pd_ekyc-apr2024.pdf)
3. [Bank Negara Malaysia, FAQ on the e-KYC Policy Document, April 2024](https://www.bnm.gov.my/media/efomrtey/faq-ekyc-apr24.pdf)
4. [Baker McKenzie, Malaysia: Personal Data Protection (Amendment) Act 2024 to come into force](https://insightplus.bakermckenzie.com/bm/data-technology/malaysia-personal-data-protection-amendment-act-2024-to-come-into-force)
5. [CMS, New guidelines on mandatory breach notifications under Malaysia's PDPA](https://cms.law/en/sgp/legal-updates/new-guidelines-on-mandatory-breach-notifications-under-malaysia-s-personal-data-protection-act-2010)

## Related guides

- [Deepfake attacks on eKYC](https://idmetagroup.com/deepfake-kyc-attacks.md)
- [Account takeover](https://idmetagroup.com/account-takeover-sim-swap-fraud.md)
- [eKYC Indonesia](https://idmetagroup.com/ekyc-indonesia.md)
- [APAC buyer's guide](https://idmetagroup.com/apac-identity-verification-guide.md)

Contact: verify@idmetagroup.com · https://idmetagroup.com/contact
