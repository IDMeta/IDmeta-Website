# eKYC in Indonesia, checked against Dukcapil

Canonical page: https://idmetagroup.com/ekyc-indonesia  
Bahasa Indonesia version: https://idmetagroup.com/id/ekyc-indonesia  
Publisher: IDmeta (IDmeta Pty Ltd, Melbourne, Australia)  
Updated: 2026-12-29

Plenty of Indonesian customers apply from an older Android phone on patchy mobile data. They still need to prove who they are. Here's how to check the NIK, confirm the person is really there and match their face, in one flow that works on a weak connection.

## The short answer

IDmeta is an identity verification platform for Indonesian banks, multifinance and P2P lenders, e-wallets and fintechs. It checks a customer's NIK and KTP details against Dukcapil's population records where access is authorised for your use case, then adds **liveness**, **face match**, AML screening, income verification and KYB, all through one API, SDK or no-code link. The Dukcapil check proves the identity exists. Liveness and the face match prove the person applying is the one it belongs to.

At a glance:
- Registry: Dukcapil, Ministry of Home Affairs
- ID number: 16-digit NIK
- Key rules: POJK 8/2023, UU PDP 27/2022
- Integration: API · SDK · Direct Link

## What a Dukcapil check proves, and what it doesn't

Checking the registry is the foundation of eKYC in Indonesia. It isn't the whole house.

### 01 · The identity exists

Dukcapil issues every e-KTP and holds the population record behind each NIK. A check confirms the NIK, name and date of birth really belong together, something a photo of a KTP can't prove.

### 02 · Access is for verification

The Ministry of Home Affairs grants user institutions, including Indonesian legal entities, access to population data under a cooperation agreement ([Permendagri 17/2023](https://peraturan.go.id/files/permendagri-no-17-tahun-2023.pdf)). What they get is the ability to check data, not a copy of the database ([Ombudsman RI](https://setkab.go.id/?p=164099)).

### 03 · The owner may not be the applicant

Stolen real data still passes a registry check. That's why liveness and a face match against the document photo still matter. See [deepfake attacks on eKYC](https://idmetagroup.com/deepfake-kyc-attacks).

## What IDmeta checks in Indonesia

Switch on the modules your flow needs; they all run through one integration.

1. **NIK and KTP validation with Dukcapil.** Matches the NIK and identity details against population records, where access is authorised for your use case.
2. **Document verification.** Checks the e-KTP is genuine and unedited, and pulls the data out with OCR.
3. **Liveness and face match.** Confirms a real person is in front of the camera and that they match the photo on the ID.
4. **AML screening.** Sanctions, PEP and watchlist screening, with ongoing monitoring.
5. **Income verification.** Confirms income and employment at the source, for credit decisions.
6. **Indonesia KYB.** Company and director checks for business customers.

## The two sets of rules people ask about most

One covers how you get to know a customer. The other covers how you treat their data.

### POJK 8/2023 (AML, CFT and CPF) (Customer due diligence)

OJK's anti-money laundering rule for the financial services sector, replacing POJK 12/POJK.01/2017.

- **What it covers:** Identifying and verifying prospective customers, including face-to-face and non-face-to-face verification by electronic means, and working with third parties to do it ([OJK](https://ojk.go.id/id/berita-dan-kegiatan/siaran-pers/Pages/OJK-Terbitkan-Aturan-Baru-Penerapan-Program-APU-PPT-dan-Pencegahan-Pendanaan-Proliferasi-Senjata-Pemusnah-Massal.aspx)).
- **For digital banking:** Banks opening relationships through digital services must identify and verify customers in line with the AML rule ([OJK](https://ojk.go.id/id/regulasi/Pages/Layanan-Digital-Oleh-Bank-Umum.Aspx)).

### UU PDP No. 27/2022 and PP 33/2026 (Personal data)

Fully in force since 17 October 2024. Biometric data, including facial images, is specific personal data.

- **What it means for eKYC:** KTP photos and selfies need a clear basis for processing, a limited purpose and tighter protection. See our [UU PDP guide](https://idmetagroup.com/id/uu-pdp-ekyc) (in Bahasa Indonesia).

**Please note:** this page explains what the rules ask. It isn't legal advice, and compliance stays with your institution.

## Built for how Indonesians actually sign up

A good flow works for a shopkeeper in Medan on a borrowed phone as well as it does in a Jakarta office.

### 01 · No app to install

Direct Link runs in the phone's browser, so customers and field agents can verify without downloading anything.

### 02 · Weak connections

The flow is designed for low-end phones and unreliable mobile data.

### 03 · One complete journey

Custom forms and e-signature sit alongside the KYC steps, so a customer can be verified, fill in extra details and sign consents without leaving the flow.

## Same platform, different journeys

A lender, an e-wallet and a field team can each run their own flow on one integration.

| Business | Steps switched on |
|---|---|
| Multifinance lender | Document · Liveness · Dukcapil · Income · e-Signature |
| E-wallet | Dukcapil · Liveness · AML and monitoring |
| Field agent onboarding | Direct Link · Document · Liveness · Dukcapil · Custom forms |

## How IDmeta helps

IDmeta is among the providers with accredited or authorised access to government verification services across markets including Australia, Indonesia and the Philippines, and runs these checks in one configurable Trust Flow by API, SDK or no-code Direct Link.

- **Government-source checks:** Dukcapil in Indonesia where authorised; PhilSys and other registries in the Philippines; the DVS in Australia.
- **Document verification:** OCR, edit and forgery detection, expiry checks.
- **Biometrics:** Passive liveness with deepfake and injection-attack signals, and selfie-to-ID face match.
- **AML screening:** Sanctions, PEP and watchlists, with ongoing monitoring.
- **KYB:** Company and director checks for business customers.

Status:
- Certified: ISO/IEC 27001
- In progress, not yet issued: iBeta ISO/IEC 30107-3 presentation attack detection

## Frequently asked questions

### What is Dukcapil verification?

It's a check of someone's NIK and identity details against the population records kept by Dukcapil, part of Indonesia's Ministry of Home Affairs. It confirms the identity exists and the details match.

### Can I verify an NIK without a photo of the KTP?

Yes. A data check against Dukcapil can validate the NIK and identity details without a document upload. For stronger assurance, add liveness and a face match.

### Who regulates eKYC in Indonesia?

OJK sets customer due diligence rules for financial services through POJK 8/2023. Bank Indonesia covers payment providers and e-money issuers. Personal data falls under UU PDP No. 27/2022 and PP 33/2026.

### Does IDmeta have access to Dukcapil?

IDmeta is among the providers with accredited or authorised access to government verification services across markets including Australia, Indonesia and the Philippines. In Indonesia, Dukcapil checks run where access is authorised for your use case, and our team will walk you through the set-up in a demo.

### Does it work on slow connections?

Yes. Direct Link runs in the phone's browser with no app, and it's built for limited mobile data.

### Can IDmeta verify income for lending?

Yes. Income verification confirms income and employment at the source and can run in the same onboarding flow as the identity checks.

## Sources

1. [Setkab RI, Ombudsman: population data use is verification access only, July 2019](https://setkab.go.id/?p=164099)
2. [Permendagri No. 17 of 2023, amending Permendagri No. 102 of 2019 on access to population data](https://peraturan.go.id/files/permendagri-no-17-tahun-2023.pdf)
3. [OJK, press release on POJK 8/2023 (AML, CFT and CPF), 16 June 2023](https://ojk.go.id/id/berita-dan-kegiatan/siaran-pers/Pages/OJK-Terbitkan-Aturan-Baru-Penerapan-Program-APU-PPT-dan-Pencegahan-Pendanaan-Proliferasi-Senjata-Pemusnah-Massal.aspx)
4. [OJK, regulation on digital services by commercial banks](https://ojk.go.id/id/regulasi/Pages/Layanan-Digital-Oleh-Bank-Umum.Aspx)
5. [JDIH Komdigi, Law No. 27 of 2022 on Personal Data Protection](https://jdih.komdigi.go.id/produk_hukum/view/id/832/t/undang-undang-nomor-27-tahun-2022)

## Related guides

- [eKYC Philippines](https://idmetagroup.com/ekyc-philippines.md)
- [eKYC Malaysia](https://idmetagroup.com/ekyc-malaysia.md)
- [Deepfake attacks on eKYC](https://idmetagroup.com/deepfake-kyc-attacks.md)
- [APAC buyer's guide](https://idmetagroup.com/apac-identity-verification-guide.md)

Contact: verify@idmetagroup.com · https://idmetagroup.com/contact
