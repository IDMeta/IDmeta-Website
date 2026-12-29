# eKYC in the Philippines, checked at the government source

Canonical page: https://idmetagroup.com/ekyc-philippines  
Publisher: IDmeta (IDmeta Pty Ltd, Melbourne, Australia)  
Updated: 2026-12-29

A clear photo of a PhilID tells you the card looks real. It doesn't tell you the record behind it is real, or that the person holding it is its owner. Here's how to check both, in one flow.

## The short answer

IDmeta is an identity verification platform for Philippine banks, lenders, fintechs, e-wallets and iGaming operators. One integration (API, SDK or no-code Direct Link) runs document checks, liveness and face match, validation against **PhilSys** and other government sources such as NBI, PRC, TIN/BIR and LTO, plus AML, PEP and sanctions screening. It's built around BSP Circular 1170's eKYC rules and AMLC obligations.

At a glance:
- Gov sources: PhilSys, NBI, PRC, TIN/BIR, LTO
- Rules: BSP Circular 1170 · AMLC · AFASA
- Integration: API · SDK · Direct Link
- Local entity: IDmeta Inc., Makati City
- Privacy: NPC-registered DPO and DPS

## Three rules shape eKYC in the Philippines

eKYC lets a regulated business identify and verify a customer remotely instead of at a branch. Here's what governs how it works.

### BSP 1170 · Digital onboarding and PhilSys

BSP Circular No. 1170, dated 30 March 2023, amended customer due diligence rules and set minimum requirements for eKYC using the national digital ID (PhilSys) for BSP-supervised institutions ([BusinessWorld](https://www.bworldonline.com/?p=514778); [Manila Bulletin](https://mb.com.ph/2023/4/3/bsp-o-ks-new-e-kyc-rules)).

### AMLC · AML and CFT duties

Customer due diligence and screening obligations administered by the Anti-Money Laundering Council.

### RA 12010 · Anti-scam duties

The Anti-Financial Account Scamming Act, signed in July 2024, adds fraud-management duties for financial institutions and treats opening accounts with someone else's ID as money muling ([RA 12010](https://lawphil.net/statutes/repacts/ra2024/ra_12010_2024.html)).

## At onboarding, three things need to be true

OCR on an ID answers the first. Only a check at the government source answers the third.

### 01 · The ID is genuine

Answered by document verification: OCR, tamper and forgery checks, expiry and MRZ.

### 02 · The person is live, and it's theirs

Answered by liveness and a face match against the ID photo.

### 03 · The data matches an official record

Answered by government-source validation: PhilSys, and NBI, PRC, TIN/BIR or LTO where they fit.

## Which Philippine sources IDmeta checks

Pick the sources that fit your risk and your product. Each is a separate check you can add to a Trust Flow.

| Source | What it confirms | Typical use |
|---|---|---|
| PhilSys / PSA | The national ID record and identity details ([docs](https://docs.idmetagroup.com/products/government-data-ph/ph-philsys-check)) | Main proof of identity for account opening |
| NBI clearance | The clearance record | Employment, gig-worker and higher-risk onboarding |
| PRC | Professional licence status | Verifying licensed professionals and agents |
| TIN / BIR | Tax identity | Lending, merchant and business onboarding |
| LTO | Driver's licence details ([docs](https://docs.idmetagroup.com/products/government-data-ph/ph-lto-drivers-licence)) | Ride-hailing, delivery and vehicle finance |

Field-level details are in the [Philippine government data documentation](https://docs.idmetagroup.com/products/government-data-ph/overview).

## Six building blocks, one dashboard

Turn each step on or off to suit your product, your risk appetite and your regulator.

1. **Document verification.** OCR auto-fill, tamper and forgery detection, expiry and MRZ checks on PhilID, passports, UMID, driver's licences and more.
2. **Biometrics.** Passive liveness, deepfake and injection-attack signals, and selfie-to-ID face match.
3. **Government-source validation.** PhilSys plus NBI, PRC, TIN/BIR or LTO, chosen per use case.
4. **AML screening.** Sanctions, PEP and adverse-media screening with ongoing monitoring.
5. **KYB.** Business and director checks for merchants and corporate clients ([Philippines KYB](https://docs.idmetagroup.com/products/kyb/ph-kyb-comprehensive)).
6. **Custom forms and e-signature.** Collect extra details and consents in the same journey.

## Same platform, different journeys

A digital lender, a rural bank and an iGaming operator can each run their own flow on one integration.

| Business | Steps switched on |
|---|---|
| Digital lender | Document · Biometrics · PhilSys + TIN/BIR · AML · e-Signature |
| Rural bank | Document · Biometrics · PhilSys · AML and monitoring · Custom forms |
| iGaming operator | Document · Biometrics · PhilSys · PEP and sanctions |
| Motorcycle and vehicle finance | Document · Biometrics · PhilSys + LTO |

## Local team, regional platform

IDmeta is among the providers with accredited or authorised access to government verification services across markets including Australia, Indonesia and the Philippines, and runs these checks in one configurable Trust Flow by API, SDK or no-code Direct Link.

- **Government-source checks:** PhilSys, NBI, PRC, TIN/BIR and LTO.
- **Biometrics:** Passive liveness, deepfake and injection signals, face match.
- **AML screening:** Sanctions, PEP and adverse media, with monitoring.
- **KYB:** Company and director checks.
- **Direct Link:** Send a hosted verification link by SMS, email or QR code; no app needed.

Status:
- Local entity: IDmeta Inc., Makati City
- Registered with the NPC: Data Protection Officer and Data Processing System
- Certified: ISO/IEC 27001
- In progress, not yet issued: iBeta ISO/IEC 30107-3 presentation attack detection

## Frequently asked questions

### What is the main eKYC regulation in the Philippines?

For BSP-supervised financial institutions, BSP Circular No. 1170 (2023) is the main framework for electronic KYC and the use of PhilSys in onboarding. It sits alongside the AMLC's AML/CFT rules and the Anti-Financial Account Scamming Act (RA 12010).

### Can I verify a PhilSys ID through an API?

Yes. IDmeta offers PhilSys validation as an API check that can run on its own or inside a full flow with document checks, liveness, face match and AML screening.

### Is OCR on a PhilID enough for eKYC?

No. OCR reads the card, but it doesn't confirm the data against an official record or prove the person is there. A stronger flow combines document checks, liveness and face match, and government-source validation.

### Can IDmeta check NBI, PRC and TIN as well as PhilSys?

Yes. NBI clearance, PRC licence, TIN/BIR and LTO driver's licence checks are available alongside PhilSys and can be combined in one Trust Flow.

### How fast can a Philippine business go live?

You can send hosted verification links with no-code Direct Link straight away, embed the pre-built SDK in days, or build a fully custom flow on the REST API with webhooks.

### Does IDmeta verify businesses in the Philippines too?

Yes. Philippines KYB checks company and director information for merchant and corporate onboarding.

## Sources

1. [BusinessWorld, BSP sets guidelines for banks' use of digital KYC systems (BSP Circular No. 1170), April 2023](https://www.bworldonline.com/?p=514778)
2. [Manila Bulletin, BSP okays new e-KYC rules, 3 April 2023](https://mb.com.ph/2023/4/3/bsp-o-ks-new-e-kyc-rules)
3. [Republic Act No. 12010, Anti-Financial Account Scamming Act, 20 July 2024](https://lawphil.net/statutes/repacts/ra2024/ra_12010_2024.html)

## Related guides

- [Account takeover](https://idmetagroup.com/account-takeover-sim-swap-fraud.md)
- [Stolen ID documents](https://idmetagroup.com/stolen-id-documents-data-breach.md)
- [eKYC Indonesia](https://idmetagroup.com/ekyc-indonesia.md)
- [APAC buyer's guide](https://idmetagroup.com/apac-identity-verification-guide.md)

Contact: verify@idmetagroup.com · https://idmetagroup.com/contact
