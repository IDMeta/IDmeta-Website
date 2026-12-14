# eKYC in the Philippines, verified at the government source

Canonical page: https://idmetagroup.com/ekyc-philippines  
Publisher: IDmeta (IDmeta Group Pty Ltd, Melbourne, Australia)  
Updated: 2026-12-14

IDmeta verifies Filipino customers against PhilSys and other Philippine government sources — not just the photo of an ID — and combines that with document checks, selfie liveness, face match and AML screening in one configurable Trust Flow.

## The short answer

IDmeta is an identity verification platform for Philippine banks, lenders, fintechs, e-wallets and iGaming operators. One integration (API, SDK or no-code Direct Link) runs document verification, biometric liveness and face match, validation against PhilSys and other government sources such as NBI, PRC, TIN/BIR and LTO, and AML, PEP and sanctions screening. It is designed for BSP Circular 1170 eKYC requirements and AMLC obligations.

## What eKYC means for Philippine businesses

Electronic Know Your Customer (eKYC) lets a regulated business identify and verify a customer remotely instead of at a branch. For BSP-supervised institutions, BSP Circular No. 1170 (2023) sets the framework for digital onboarding and the use of PhilSys, alongside the AML/CFT obligations administered by the Anti-Money Laundering Council (AMLC). The Anti-Financial Account Scamming Act (AFASA, Republic Act No. 12010) adds fraud-management duties for financial institutions.

In practice that means three things have to be true at onboarding: the ID document is genuine, the person presenting it is live and is its owner, and the identity data matches an authoritative record. Document-only (OCR) checks answer the first question. Government-source validation answers the third.

## Which Philippine government sources IDmeta checks

| Source | What it confirms | Typical use |
|---|---|---|
| PhilSys / PSA (PhilID, ePhilID) | National ID record and identity details | Primary proof of identity for account opening |
| NBI clearance | Clearance record | Employment, gig-worker and high-risk onboarding |
| PRC | Professional licence status | Verifying licensed professionals and agents |
| TIN / BIR | Tax identity | Lending, merchant and business onboarding |
| LTO driver's licence | Licence details | Ride-hailing, delivery and vehicle finance |

Full field-level details are in the [Philippine government data documentation](https://docs.idmetagroup.com/products/government-data-ph/overview), including the [PhilSys check](https://docs.idmetagroup.com/products/government-data-ph/ph-philsys-check) and [LTO driver's licence](https://docs.idmetagroup.com/products/government-data-ph/ph-lto-drivers-licence) endpoints.

## How an IDmeta Trust Flow works in the Philippines

- **Document verification** — OCR auto-fill, tampering and forgery detection, expiry and MRZ checks on PhilID, passports, UMID, driver's licences and more ([docs](https://docs.idmetagroup.com/products/kyc/docu-veri)).
- **Biometrics** — passive liveness, deepfake and injection-attack signals, and selfie-to-ID face match ([docs](https://docs.idmetagroup.com/products/kyc/biometrics-verification)).
- **Government-source validation** — PhilSys plus NBI, PRC, TIN/BIR or LTO, chosen per use case.
- **AML screening** — sanctions, PEP and adverse-media screening with ongoing monitoring ([docs](https://docs.idmetagroup.com/products/kyc/watchlist-and-aml-screening)).
- **KYB** — business and director checks for merchants and corporate clients ([Philippines KYB](https://docs.idmetagroup.com/products/kyb/ph-kyb-comprehensive)).
- **Custom forms and e-signature** — collect extra information and consents in the same journey.

Each step is switched on or off in the IDmeta dashboard, so a digital lender, a rural bank and an iGaming operator can run different flows on the same platform.

## Who uses IDmeta in the Philippines

Digital lenders, rural and thrift banks, e-wallets and remittance providers, iGaming operators, insurers, motorcycle and vehicle financiers, and BNPL platforms. IDmeta Inc. operates from Makati City, and the platform has Data Protection Officer and Data Processing System registrations with the National Privacy Commission under the Data Privacy Act of 2012.

## Frequently asked questions

### What is the main eKYC regulation in the Philippines?

For BSP-supervised financial institutions, BSP Circular No. 1170 (2023) is the main framework for electronic KYC and the use of PhilSys in onboarding. It sits alongside the AMLC's AML/CFT rules and the Anti-Financial Account Scamming Act (Republic Act No. 12010).

### Can I verify a PhilSys ID through an API?

Yes. IDmeta exposes PhilSys validation as an API check that can run on its own or inside a full onboarding flow with document verification, liveness, face match and AML screening.

### Is OCR on a PhilID enough for eKYC?

OCR reads the card but does not confirm the data against an authoritative record or prove the person is present. A stronger flow combines document checks, liveness and face match, and government-source validation.

### Can IDmeta check NBI, PRC and TIN as well as PhilSys?

Yes. NBI clearance, PRC licence, TIN/BIR and LTO driver's licence checks are available alongside PhilSys and can be combined in one Trust Flow.

### How quickly can a Philippine business go live?

Teams can send hosted verification links with no-code Direct Link straight away, embed the pre-built SDK in days, or build a fully custom flow on the REST API with webhooks.

### Does IDmeta also verify businesses in the Philippines?

Yes. Philippines KYB checks company and director information for merchant and corporate onboarding.

## Contact

Book a demo: https://idmetagroup.com/contact · Developer docs: https://docs.idmetagroup.com · Email: verify@idmetagroup.com
