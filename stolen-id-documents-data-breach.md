# Stolen ID documents: stopping identity fraud after a data breach

Canonical page: https://idmetagroup.com/stolen-id-documents-data-breach  
Publisher: IDmeta (IDmeta Pty Ltd, Melbourne, Australia)  
Updated: 2026-12-29

Millions of licence and passport numbers from Australian and Philippine breaches are out there. If your checks only ask “do these details match?”, a criminal holding them will pass. Here's how to close that gap.

## The short answer

Big breaches in Australia and the Philippines exposed identity document numbers together with names and dates of birth. With those, a criminal can pass any check that only asks whether an ID's details match official records. To stop them, you have to prove the person is the document's real holder: a live selfie matched to the document. In Australia you can also lean on the **Credential Protection Register**, which stops documents known to be compromised from verifying through the Document Verification Service (DVS). Since late 2022 it has blocked more than 830,000 fraudulent attempts.

At a glance:
- Australia's response: Credential Protection Register (2022)
- Blocked so far: 830,000+ attempts
- Coming next: IDLock via myGov, 2027
- Key control: Liveness, Face match, Source check

## How so many ID details got loose

Three incidents show the scale. In each, document numbers or member records went out with the personal details needed to use them.

### 2022 · Optus, Australia

Names, dates of birth, phone numbers and emails of as many as 9.8 million customers, and for some of them, address, driver licence and passport numbers ([Home Affairs](https://www.homeaffairs.gov.au/foi/files/2022/fa-221001083-document-released.PDF)). The Australian Information Commissioner later took civil penalty action against Optus ([OAIC](https://www.oaic.gov.au/news/media-centre/australian-information-commissioner-takes-civil-penalty-action-against-optus)).

### 2023 · Latitude Financial, Australia and New Zealand

About 7.9 million driver licence numbers, 53,000 passport numbers and 6.1 million more customer records going back to at least 2005 ([Minister for Home Affairs](https://minister.homeaffairs.gov.au/ClareONeil/Pages/latitude-financial.aspx)).

### 2023 · PhilHealth, Philippines

PhilHealth was hit by Medusa ransomware on 22 September 2023 ([PhilHealth notice](https://www.philhealth.gov.ph/ofclstmnts/2023/UN2023-10-03.pdf)). The stolen data was published after the ransom was refused, and PhilHealth later said at least 13 million members were affected ([Philippine Star](https://philstar.com/headlines/2023/10/19/2304835/philhealth-13-million-members-affected-data-breach)).

## Why “the details match” isn't proof any more

A record check answers one question well. It was never built to answer the second.

### The document is real (What a record check proves)

Services like the DVS confirm that the details on an ID match the issuer's original records ([InnovationAus](https://www.innovationaus.com/?p=60602)).

- **Stops:** Made-up details, fake document numbers and many forged documents.

### The person is its owner (What it doesn't prove)

Before Australia's register existed, compromised credentials simply verified through the DVS as if they were valid and belonged to real people ([ACS Information Age](https://ia.acs.org.au/article/2024/300-000-fraud-attempts-blocked-after-optus.html)).

- **Needs:** Proof the person holding the document is the one it belongs to: liveness and a selfie-to-ID face match.

**The takeaway:** after a breach, a matching record tells you the document exists. It doesn't tell you who's holding it.

## The Credential Protection Register, and IDLock

Australia now blocks known-compromised documents at the source, and is about to hand people control over their own.

### 2022 · Credential Protection Register

Set up after several major breaches, the register stops compromised identity documents being used to verify someone through the DVS ([Attorney-General's Department](https://www.ag.gov.au/national-security/identity-security/identity-protection-and-recovery)). Documents are added at the issuer's request, and a blocked passport still works for travel ([IDMatch](https://www.idmatch.gov.au/node/1121)).

### 830,000+ · Attempts blocked

More than 830,000 fraudulent identity verification attempts blocked since late 2022, around 18,000 a month ([Attorney-General](https://ministers.ag.gov.au/node/2009)).

### 2027 · IDLock

A new myGov service that will let people block, unblock and watch how their eligible documents are used through the DVS. Early access comes first, with a wider national rollout in 2027 ([Attorney-General](https://ministers.ag.gov.au/node/2009)).

## How to stop stolen details being reused

These work in every market, whether or not there's a block register.

1. **Prove the holder, not just the document.** Pair every document check with passive liveness and a selfie-to-ID face match. See [deepfake attacks on eKYC](https://idmetagroup.com/deepfake-kyc-attacks).
2. **Check at the government source.** The DVS in Australia, PhilSys and other registries in the Philippines, Dukcapil in Indonesia where authorised. In Australia, a document on the Credential Protection Register won't verify, so treat that as a fraud signal, not a glitch.
3. **Watch for reuse.** The same document number on several applications, or details that don't fit the device, location or contact data, deserve a second look.
4. **Re-verify at risky moments.** Ask for a fresh selfie when contact details change, a new device appears or a large first payment goes out. See [account takeover](https://idmetagroup.com/account-takeover-sim-swap-fraud).
5. **Keep less.** Data you don't hold can't be stolen. Store document images and numbers only where the law or the use case needs them, and delete them when it doesn't.
6. **Have a plan for when it happens.** If your customers' IDs are exposed, tell them which documents and what to do, and work with the issuers. In Australia, [IDCARE](https://www.idcare.org) helps people whose identity has been compromised.

## How IDmeta helps

IDmeta is among the providers with accredited or authorised access to government verification services across markets including Australia, Indonesia and the Philippines, and runs these checks in one configurable Trust Flow by API, SDK or no-code Direct Link.

- **DVS checks in Australia:** Passports, driver licences, Medicare cards and birth certificates checked against the issuer's record.
- **Government sources in Southeast Asia:** PhilSys, NBI, PRC, TIN and LTO in the Philippines; Dukcapil NIK checks in Indonesia where authorised.
- **Proof of the holder:** Passive liveness with deepfake and injection-attack signals, plus selfie-to-ID face match.
- **Document verification:** Tamper and forgery detection, expiry and MRZ checks.
- **AML screening:** AML, PEP and sanctions screening with ongoing monitoring.

Status:
- Approved: DVS gateway service provider, agreement in force since 12 August 2025
- Certified: ISO/IEC 27001
- In progress, not yet issued: iBeta ISO/IEC 30107-3 presentation attack detection

## Frequently asked questions

### Can stolen driver licence numbers be used to open accounts?

They can pass checks that only confirm the details match official records, which is why a breach keeps causing fraud long after the headlines. A live selfie matched to the document, and in Australia the Credential Protection Register, close that gap.

### What is the Credential Protection Register?

An Australian Government register, set up in 2022, that stops identity documents known to be compromised from verifying through the Document Verification Service. Documents are added at the issuer's request, and owners can still use them for their main purpose.

### What is IDLock?

A planned myGov service that will let Australians block, unblock and monitor how their eligible documents are used through the DVS. Early access comes first, with a wider national rollout in 2027.

### Does a DVS match prove someone's identity?

It proves the details on the document match the issuer's records. It doesn't prove the person presenting it is the owner, so combine it with liveness and a face match.

### What should a business do after customers' ID details are exposed?

Tell affected customers which documents were exposed and what to do, work with the issuers, step up checks on accounts that could be taken over, and review what identity data you keep and why. In Australia, IDCARE can help affected people.

### How does IDmeta help?

IDmeta pairs government-source checks (the DVS in Australia, PhilSys and other registries in the Philippines, Dukcapil in Indonesia where authorised) with passive liveness and a face match, so stolen details alone aren't enough to pass.

## Sources

1. [Department of Home Affairs, Optus data breach briefing (FOI release)](https://www.homeaffairs.gov.au/foi/files/2022/fa-221001083-document-released.PDF)
2. [OAIC, Australian Information Commissioner takes civil penalty action against Optus](https://www.oaic.gov.au/news/media-centre/australian-information-commissioner-takes-civil-penalty-action-against-optus)
3. [Minister for Home Affairs, statement on Latitude Financial, 27 March 2023](https://minister.homeaffairs.gov.au/ClareONeil/Pages/latitude-financial.aspx)
4. [PhilHealth, Urgent notice to the public, 2 October 2023](https://www.philhealth.gov.ph/ofclstmnts/2023/UN2023-10-03.pdf)
5. [Philippine Star, PhilHealth: 13 million members affected by data breach, 19 October 2023](https://philstar.com/headlines/2023/10/19/2304835/philhealth-13-million-members-affected-data-breach)
6. [InnovationAus, on the Document Verification Service](https://www.innovationaus.com/?p=60602)
7. [Attorney-General's Department, Identity protection and recovery](https://www.ag.gov.au/national-security/identity-security/identity-protection-and-recovery)
8. [Attorney-General, New identity protection service IDLock](https://ministers.ag.gov.au/node/2009)
9. [IDMatch, IVS privacy statement (Credential Protection Register)](https://www.idmatch.gov.au/node/1121)
10. [ACS Information Age, 300,000 fraud attempts blocked after Optus](https://ia.acs.org.au/article/2024/300-000-fraud-attempts-blocked-after-optus.html)

## Related guides

- [Deepfake attacks on eKYC](https://idmetagroup.com/deepfake-kyc-attacks.md)
- [Account takeover](https://idmetagroup.com/account-takeover-sim-swap-fraud.md)
- [Australia identity verification](https://idmetagroup.com/identity-verification-australia.md)
- [eKYC Philippines](https://idmetagroup.com/ekyc-philippines.md)

Contact: verify@idmetagroup.com · https://idmetagroup.com/contact
