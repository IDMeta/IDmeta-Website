# Identity verification in Australia, from the DVS to Tranche 2

Canonical page: https://idmetagroup.com/identity-verification-australia  
Publisher: IDmeta (IDmeta Pty Ltd, Melbourne, Australia)  
Updated: 2026-12-29

Since 1 July 2026, law firms, accountants and real estate agents have had to verify their clients much like a bank does. Here's how the government's Document Verification Service works, what Tranche 2 asks for, and how to do it without a development team.

## The short answer

IDmeta is an identity verification platform for Australian reporting entities. It's an approved gateway service provider for the government's **Document Verification Service (DVS)**, so passports, driver licences, Medicare cards and birth certificates are checked against the issuer's own records. The same flow adds liveness and face match, PEP, sanctions and adverse-media screening, and KYB with beneficial-owner checks. You can run it by API or send clients a no-code link, which suits firms new to AML/CTF under Tranche 2.

At a glance:
- DVS documents: Passport, Licence, Medicare, Birth cert.
- DVS status: Approved gateway, since 12 Aug 2025
- Rules: AML/CTF Act · Tranche 2 · Privacy Act
- Integration: API · no-code Direct Link
- Local entity: IDmeta Pty Ltd, South Melbourne

## What the DVS is, and why it matters

The Document Verification Service asks one simple question: do the details on this ID match the record held by the agency that issued it? It's run by the Attorney-General's Department under the Identity Verification Services Act 2023, and businesses reach it through authorised providers rather than plugging in directly.

A DVS match is strong evidence that a document is genuine and current. That's why so many AUSTRAC reporting entities build it into electronic verification.

IDmeta is an approved DVS gateway service provider. Its participation agreement under the Identity Verification Services Act 2023 has been in force since 12 August 2025 and is listed on the [IVS agreements register](https://ivsregister.ag.gov.au/?query=60656509992). So DVS checks run in the same flow as document authenticity, biometrics and screening.

## Documents IDmeta checks through the DVS

Four core Australian identity documents, each checked against the issuer's record.

| Document | Issued by | Docs |
|---|---|---|
| Australian passport | Australian Passport Office | [Passport docs](https://docs.idmetagroup.com/products/government-data-au/au-passport) |
| Driver licence | State and territory licensing authorities | [Licence docs](https://docs.idmetagroup.com/products/government-data-au/au-drivers-licence) |
| Medicare card | Services Australia | [Overview](https://docs.idmetagroup.com/products/government-data-au/overview) |
| Birth certificate | State and territory registries of births, deaths and marriages | [Overview](https://docs.idmetagroup.com/products/government-data-au/overview) |

## Tranche 2: what changed for lawyers, accountants and real estate

AML/CTF obligations have applied to Tranche 2 services since 1 July 2026, with enrolment with AUSTRAC due by 29 July 2026 for new designated services ([AUSTRAC](https://www.austrac.gov.au/sites/default/files/2025-07/AMLCTF_obligations_factsheet_for_tranche_2_REs.pdf)).

### Newly regulated firms must (Who and what)

Enrol with AUSTRAC, run an AML/CTF program and carry out customer due diligence on individuals and entities.

- **Sectors:** Legal practitioners, accountants, real estate agents, conveyancers, trust and company service providers, and dealers in precious stones and metals.
- **AUSTRAC's stance:** AUSTRAC said it doesn't expect perfection on day one, and would focus early enforcement on entities that wilfully ignore the obligation to enrol ([AUSTRAC](https://www.austrac.gov.au/news-and-media/article/austrac-regulatory-expectations-implementation-amlctf-reforms)).

### Three building blocks, one provider (Where IDmeta fits)

For customer due diligence, most firms need to verify individuals, verify entities and their owners, and screen both.

- **Individuals:** DVS document checks plus liveness and face match.
- **Entities:** [Australia KYB](https://docs.idmetagroup.com/products/kyb/aus-kyb-comprehensive) and [UBO](https://docs.idmetagroup.com/products/kyb/aus-ubo) checks to find directors and beneficial owners.
- **Screening:** PEP, sanctions and adverse media, with ongoing monitoring.

**Please note:** IDmeta supplies the verification and screening parts of customer due diligence. Your AML/CTF program, risk assessment and reporting stay with you, so get legal advice on how they apply to your firm.

## Who uses IDmeta in Australia

AUSTRAC reporting entities, and the professional firms now covered by Tranche 2.

### 01 · Fintechs and lenders

DVS-backed electronic verification, with liveness to prove the holder.

### 02 · Remittance and payments

Identity checks plus PEP and sanctions screening.

### 03 · Digital asset businesses

Verification with ongoing monitoring.

### 04 · Wagering operators

Document, liveness and face match in one flow.

### 05 · Law and accounting firms

A hosted link clients can complete from their phone, with results in the dashboard.

### 06 · Real estate agencies

Verify buyers, sellers and the companies behind them.

## Headquartered in South Melbourne

IDmeta is among the providers with accredited or authorised access to government verification services across markets including Australia, Indonesia and the Philippines, and runs these checks in one configurable Trust Flow by API, SDK or no-code Direct Link.

- **DVS checks:** Passports, licences, Medicare cards and birth certificates against the issuer's record.
- **Biometrics:** Passive liveness with deepfake and injection signals, and face match.
- **AML screening:** PEP, sanctions and adverse media with monitoring.
- **KYB and UBO:** Directors and beneficial owners, then verify each owner individually.
- **Direct Link:** Send a hosted verification journey by SMS, email or QR code.

Status:
- Approved: DVS gateway service provider, agreement in force since 12 August 2025
- Certified: ISO/IEC 27001
- In progress, not yet issued: iBeta ISO/IEC 30107-3 presentation attack detection

## Frequently asked questions

### What is the Document Verification Service (DVS)?

An Australian Government service that checks whether the details on an identity document, such as a passport or driver licence, match the issuing agency's record. Businesses use it through authorised providers.

### Does IDmeta have DVS access?

Yes. IDmeta is an approved DVS gateway service provider, listed on the Attorney-General's Department IVS agreements register with an agreement in force since 12 August 2025.

### When did Tranche 2 obligations start?

On 1 July 2026. Lawyers, accountants, conveyancers, real estate professionals and others providing designated services became reporting entities, with enrolment due by 29 July 2026 for new designated services.

### Can IDmeta verify companies and beneficial owners?

Yes. Australia KYB and UBO checks identify company details, directors and ultimate beneficial owners, and each owner can then be verified individually.

### Can I send clients a link instead of integrating an API?

Yes. No-code Direct Link sends a hosted verification journey by SMS, email or QR code, which suits firms without a development team.

### How does IDmeta handle personal information?

The platform is designed to align with the Privacy Act 1988 and the Australian Privacy Principles, and IDmeta is ISO/IEC 27001 certified.

## Sources

1. [Attorney-General's Department, IVS agreements register (IDmeta Pty Ltd)](https://ivsregister.ag.gov.au/?query=60656509992)
2. [AUSTRAC, AML/CTF obligations factsheet for tranche 2 reporting entities, July 2025](https://www.austrac.gov.au/sites/default/files/2025-07/AMLCTF_obligations_factsheet_for_tranche_2_REs.pdf)
3. [AUSTRAC, Regulatory expectations for the implementation of the AML/CTF reforms](https://www.austrac.gov.au/news-and-media/article/austrac-regulatory-expectations-implementation-amlctf-reforms)

## Related guides

- [Stolen ID documents](https://idmetagroup.com/stolen-id-documents-data-breach.md)
- [Deepfake attacks on eKYC](https://idmetagroup.com/deepfake-kyc-attacks.md)
- [eKYC Philippines](https://idmetagroup.com/ekyc-philippines.md)
- [APAC buyer's guide](https://idmetagroup.com/apac-identity-verification-guide.md)

Contact: verify@idmetagroup.com · https://idmetagroup.com/contact
