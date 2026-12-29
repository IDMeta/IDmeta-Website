# Stolen ID documents: stopping identity fraud after a data breach

Canonical page: https://idmetagroup.com/stolen-id-documents-data-breach  
Publisher: IDmeta (IDmeta Pty Ltd, Melbourne, Australia)  
Published: 2026-12-29

Millions of identity document numbers from Australian and Philippine breaches are in criminal hands. This guide explains what that means for anyone who verifies identity online, what Australia has done about it, and the checks that stop stolen details being reused.

## The short answer

Large breaches in Australia and the Philippines have exposed identity document numbers alongside names and dates of birth. With those details, a criminal can pass any check that only asks whether the details on an ID match official records. Stopping them means proving the person is the document's real holder, with a live selfie matched to the document, and in Australia checking against the **Credential Protection Register**, which stops documents known to be compromised from verifying through the Document Verification Service (DVS). Since late 2022 the register has blocked more than 830,000 fraudulent identity verification attempts.

## The breaches that put ID details in circulation

Three incidents show the scale. In each, identity document numbers or member records were taken alongside the personal details needed to use them.

### 2022 · Optus, Australia

Names, dates of birth, phone numbers and email addresses of as many as 9.8 million customers, and for a subset their address, driver licence and passport numbers ([Home Affairs](https://www.homeaffairs.gov.au/foi/files/2022/fa-221001083-document-released.PDF)). The Australian Information Commissioner later took civil penalty action against Optus ([OAIC](https://www.oaic.gov.au/news/media-centre/australian-information-commissioner-takes-civil-penalty-action-against-optus)).

### 2023 · Latitude Financial, Australia and New Zealand

About 7.9 million driver licence numbers, 53,000 passport numbers and 6.1 million further customer records dating back to at least 2005 ([Minister for Home Affairs](https://minister.homeaffairs.gov.au/ClareONeil/Pages/latitude-financial.aspx)).

### 2023 · PhilHealth, Philippines

PhilHealth was hit by Medusa ransomware on 22 September 2023 ([PhilHealth notice](https://www.philhealth.gov.ph/ofclstmnts/2023/UN2023-10-03.pdf)). Stolen data was released online after the ransom was refused, and PhilHealth later said at least 13 million members were affected ([Philippine Star](https://philstar.com/headlines/2023/10/19/2304835/philhealth-13-million-members-affected-data-breach)).

## Why “the details match” is no longer proof

A record check answers one question well. It was never designed to answer the second.

### The document is real (What a record check proves)

Services like the DVS check that the personal details on an identity document correspond with the issuer's original records ([InnovationAus](https://www.innovationaus.com/?p=60602)).

- **Stops:** Invented details, fake document numbers and many forged documents.

### The person is its owner (What it doesn't prove)

Before Australia's register existed, compromised credentials would simply verify through the DVS as though they were valid and belonged to real people ([ACS Information Age](https://ia.acs.org.au/article/2024/300-000-fraud-attempts-blocked-after-optus.html)).

- **Needs:** Proof the person presenting the document is its holder: liveness and a selfie-to-ID face match.

**The takeaway:** after a breach, a matching record shows the document exists. It doesn't show who is holding it.

## The Credential Protection Register and IDLock

Australia now blocks known-compromised documents at the source, and is giving people control over their own.

### 2022 · Credential Protection Register

Set up after several major data breaches, the register prevents identity documents compromised in a breach from being used to verify someone's identity through the DVS ([Attorney-General's Department](https://www.ag.gov.au/national-security/identity-security/identity-protection-and-recovery)). Documents are added at the issuing organisation's request, and a blocked passport can still be used for travel ([IDMatch](https://www.idmatch.gov.au/node/1121)).

### 830,000+ · Attempts blocked

The register has blocked more than 830,000 fraudulent identity verification attempts since late 2022, around 18,000 a month ([Attorney-General](https://ministers.ag.gov.au/node/2009)).

### 2027 · IDLock

A new service through myGov that will let people block, unblock and monitor the use of their eligible identity documents through the DVS. Early access comes first, with a broader national rollout in 2027 ([Attorney-General](https://ministers.ag.gov.au/node/2009)).

## How to stop stolen ID details being reused

These apply in every market, whether or not a block register exists.

1. **Prove the holder, not just the document.** Pair every document check with passive liveness and a selfie-to-ID face match. See [deepfake attacks on eKYC](https://idmetagroup.com/deepfake-kyc-attacks).
2. **Check at the government source.** Use the DVS in Australia, PhilSys and other registries in the Philippines, and Dukcapil in Indonesia. In Australia, a document on the Credential Protection Register will not verify, so treat that result as a fraud signal, not a glitch.
3. **Look for reuse.** The same document number on several applications, or details that don't fit the device, location or contact data, are worth a second look.
4. **Re-verify at risky moments.** Ask for a fresh selfie when contact details change, a new device is added or a large first payment is made. See [account takeover](https://idmetagroup.com/account-takeover-sim-swap-fraud).
5. **Keep less.** Data you don't hold can't be stolen. Store document images and numbers only where the law or the use case needs them, and delete them when it no longer does.
6. **Have a response plan.** If your customers' ID documents are exposed, tell them which documents and what to do, and work with the document issuers. In Australia, [IDCARE](https://www.idcare.org) supports people whose identity has been compromised.

## How IDmeta helps

IDmeta is among the providers with accredited or authorised access to government verification services across markets including Australia, Indonesia and the Philippines.

- **DVS checks in Australia:** Passports, driver licences, Medicare cards and birth certificates checked through IDmatch.
- **Government-source checks in Southeast Asia:** PhilSys, NBI, PRC, TIN and LTO in the Philippines; Dukcapil NIK in Indonesia.
- **Holder proof:** Passive liveness with deepfake and injection-attack signals, and selfie-to-ID face match.
- **Document verification:** Tampering and forgery detection, expiry and MRZ checks.
- **AML screening:** AML, PEP and sanctions screening with ongoing monitoring.

Status:
- Approved: DVS gateway service provider, agreement in force since 12 August 2025
- Certified: ISO/IEC 27001
- In progress, not yet issued: iBeta ISO/IEC 30107-3 presentation attack detection

## Frequently asked questions

### Can stolen driver licence numbers be used to open accounts?

They can be used to pass checks that only confirm the details match official records, which is why a breach creates a fraud risk long after it is reported. Requiring a live selfie matched to the document, and in Australia checking against the Credential Protection Register, closes that gap.

### What is the Credential Protection Register?

An Australian Government register, set up in 2022, that stops identity documents known to be compromised from being verified through the Document Verification Service. Documents are added at the issuing organisation's request, and their owners can still use them for their main purpose.

### What is IDLock?

A planned myGov service that will let Australians block, unblock and monitor the use of their eligible identity documents through the DVS. Early access comes first, with a broader national rollout in 2027.

### Does a DVS match prove someone's identity?

It proves the details on the document match the issuer's records. It does not prove the person presenting the document is its owner, so it should be combined with liveness and a face match.

### What should a business do after its customers' ID details are exposed?

Tell affected customers which documents were exposed and what to do, work with the document issuers, step up checks on accounts that could be taken over, and review what identity data you keep and why. In Australia, IDCARE can support affected people.

### How does IDmeta help?

IDmeta pairs government-source checks (the DVS in Australia, PhilSys and other registries in the Philippines, Dukcapil in Indonesia) with passive liveness and a face match, so a match on stolen details alone is not enough to pass.

## Sources

1. [Department of Home Affairs, Optus data breach briefing (FOI release)](https://www.homeaffairs.gov.au/foi/files/2022/fa-221001083-document-released.PDF)
2. [OAIC, Australian Information Commissioner takes civil penalty action against Optus](https://www.oaic.gov.au/news/media-centre/australian-information-commissioner-takes-civil-penalty-action-against-optus)
3. [Minister for Home Affairs, statement on Latitude Financial, 27 March 2023](https://minister.homeaffairs.gov.au/ClareONeil/Pages/latitude-financial.aspx)
4. [PhilHealth, Urgent notice to the public, 2 October 2023](https://www.philhealth.gov.ph/ofclstmnts/2023/UN2023-10-03.pdf)
5. [Philippine Star, PhilHealth: 13 million members affected by data breach, 19 October 2023](https://philstar.com/headlines/2023/10/19/2304835/philhealth-13-million-members-affected-data-breach)
6. [Attorney-General's Department, Identity protection and recovery](https://www.ag.gov.au/national-security/identity-security/identity-protection-and-recovery)
7. [Attorney-General, New identity protection service IDLock](https://ministers.ag.gov.au/node/2009)
8. [IDMatch, IVS privacy statement (Credential Protection Register)](https://www.idmatch.gov.au/node/1121)
9. [ACS Information Age, 300,000 fraud attempts blocked after Optus](https://ia.acs.org.au/article/2024/300-000-fraud-attempts-blocked-after-optus.html)

## Related guides

- [Deepfake attacks on eKYC](https://idmetagroup.com/deepfake-kyc-attacks.md)
- [Account takeover](https://idmetagroup.com/account-takeover-sim-swap-fraud.md)
- [Australia IDV](https://idmetagroup.com/identity-verification-australia.md)
- [eKYC Philippines](https://idmetagroup.com/ekyc-philippines.md)

Contact: verify@idmetagroup.com · https://idmetagroup.com/contact
