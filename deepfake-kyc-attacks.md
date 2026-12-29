# Deepfake attacks on eKYC: how they work and how to stop them

Canonical page: https://idmetagroup.com/deepfake-kyc-attacks  
Publisher: IDmeta (IDmeta Pty Ltd, Melbourne, Australia)  
Published: 2026-12-29

A plain-English guide for compliance, fraud and product teams in Australia and Southeast Asia: the three ways fraudsters use AI to get past remote onboarding, what the testing standards do and don't cover, and the controls that hold up.

## The short answer

Fraudsters use generative AI to beat remote identity checks in three ways: showing a fake face or document to the camera (a **presentation attack**), feeding synthetic video straight into the app so the camera never sees a real person (an **injection attack**), and submitting **AI-forged identity documents**. In November 2024 the US Treasury's FinCEN warned financial institutions about a rise in suspicious-activity reports describing deepfake media used to get around identity verification. No single check stops all three. What holds up is layers: document forensics, passive liveness that has been independently tested, injection-attack detection, a face match, and a check against the issuing government's records where one exists.

## Three ways AI is used to beat eKYC

This guide describes each attack at the level you need to judge a defence. It does not explain how to carry one out.

### 01 · Presentation attacks

Something fake is shown to the real camera: a printed photo, a video replayed on another screen, or a mask. Liveness detection is designed to catch these, and ISO/IEC 30107-3 is the standard used to test it.

*What stops it:* Passive liveness that confirms a live person is in front of the camera, tested by an independent lab.

### 02 · Injection attacks

The camera is bypassed. Pre-recorded or AI-generated video is fed into the app or browser as if it came from the camera, for example through virtual-camera software, a device emulator or a tampered app. Because the picture can be flawless, checks that only look at the face can miss it.

*What stops it:* Signals from the device and session showing the feed is not coming from a genuine camera.

### 03 · AI-forged documents

Generative AI makes it cheap to alter a real ID or produce a convincing fake. [FinCEN](https://www.fincen.gov/sites/default/files/shared/FinCEN-Alert-DeepFakes-Alert508FINAL.pdf) reports that the deepfake schemes it sees often involve criminals altering or creating fraudulent identity documents.

*What stops it:* Document forensics, plus a check of the details against the issuing government's records.

## What the testing standards cover

When a vendor says its liveness is “certified”, ask which standard, which lab, which level and when. Two documents matter.

### ISO/IEC 30107-3:2023 (Presentation attacks)

The international standard for testing and reporting on biometric presentation attack detection.

- **What it covers:** Principles and methods for assessing presentation attack detection, how results are reported, and a classification of known attack types ([ISO](https://www.iso.org/standard/79520.html)).
- **Its limit:** The attacks it considers take place at the capture device during presentation; anything else is out of scope ([IEC](https://webstore.iec.ch/publication/81714)).
- **How it's tested:** Labs such as iBeta test to it at graded levels. iBeta added a Level 3 for face biometrics in 2025 to cover more sophisticated, targeted attacks ([Biometric Update](https://www.biometricupdate.com/202506/ibetas-biometric-presentation-attack-detection-testing-levels-up)).

### CEN/TS 18099:2024 (Injection attacks)

A European technical specification for biometric data injection attack detection.

- **What it covers:** Definitions and use cases for injection attacks, the instruments used, and how to build a test plan for an injection-attack detection system ([EVS](https://www.evs.ee/en/cen-ts-18099-2024)).
- **Status:** Approved by CEN on 13 October 2024 for provisional application and published in November 2024 ([specification text](https://normy.normoff.gov.sk/norma/139936/nahlad)). Its editor describes it as the basis for a future ISO/IEC 25456 ([NIST IFPC 2025](https://pages.nist.gov/ifpc/2025/presentations/09.pdf)).
- **Example defences it describes:** Camera anti-tampering, session metadata analysis, code obfuscation, runtime application self-protection and mobile-device emulator detection ([NIST IFPC 2025](https://pages.nist.gov/ifpc/2025/presentations/09.pdf)).

**The takeaway:** a presentation-attack test result on its own doesn't show that a system resists injection attacks. Ask for evidence on both.

## What regulators and police are reporting

Deepfakes have moved from demonstration to casework.

### Nov 2024 · FinCEN alert to US financial institutions

FinCEN issued [FIN-2024-Alert004](https://www.fincen.gov/sites/default/files/shared/FinCEN-Alert-DeepFakes-Alert508FINAL.pdf) after a rise in suspicious-activity reports describing deepfake media. The reports show fraudsters using GenAI to open accounts and then funnel money through them in check fraud, credit card fraud, authorised push payment fraud and loan fraud ([summary](https://www.consumerfinancemonitor.com/2024/11/20/fincen-alert-fraud-schemes-using-generative-artificial-intelligence-to-circumvent-financial-institutions-identity-verification-authentication-and-due-diligence-controls/)).

### Feb 2024 · HK$200 million deepfake video call

Hong Kong police reported that an employee of a multinational, later confirmed as Arup, made 15 transfers totalling HK$200 million after a video conference in which the “CFO” and colleagues were all deepfakes ([SCMP](https://scmp.com/news/hong-kong/law-and-crime/article/3263151/uk-multinational-arup-confirmed-victim-hk200-million-deepfake-scam-used-digital-version-cfo-dupe)). It was not an eKYC case, but it shows a live face on video can no longer be taken at face value.

### Apr 2024 · Liveness is a required module in Malaysia

Bank Negara Malaysia's revised e-KYC Policy Document requires liveness detection as one of three modules, alongside document verification and biometric matching, and cites ISO/IEC 30107-3 for assessing it. See our [BNM e-KYC guide](https://idmetagroup.com/ekyc-malaysia).

## Controls that hold up against deepfakes

Each layer catches what the one before it can miss.

1. **Check the document itself.** Look for tampering and forgery, template and font inconsistencies, expiry and MRZ errors, not just whether a photo is present.
2. **Confirm the details with the issuer.** Where a government source exists (DVS in Australia, PhilSys and other registries in the Philippines, Dukcapil in Indonesia), a forged document with made-up details fails. One carrying real stolen details can pass, which is why the face checks below still matter. See [stolen ID documents](https://idmetagroup.com/stolen-id-documents-data-breach).
3. **Use passive liveness with test evidence.** Ask for the lab, the standard, the level and the date of the most recent test.
4. **Detect injection, not just spoofing.** Use device and session signals that show whether the video really came from a camera.
5. **Match the selfie to the ID photo.** Liveness proves a live person is present; the face match proves it's the person on the document.
6. **Keep watching after onboarding.** AML screening, transaction monitoring and checks for the same face appearing under several identities catch what slips through.
7. **Give reviewers the evidence.** Route edge cases to a person, with the signals that triggered the review.

## Questions to ask an eKYC vendor about deepfakes

- Has your presentation attack detection been tested to ISO/IEC 30107-3? By which lab, at what level, and when?
- How do you detect injection attacks such as virtual cameras and emulators? Has that been tested, for example against CEN/TS 18099?
- Which document forensics do you run, and can you check the details against the issuing government's records in each market we operate in?
- What do you return when a check fails: a reason we can act on and audit, or just a score?
- How do you update defences as new deepfake tools appear, and how will we be told?
- Where is biometric data processed and stored, and for how long?

## How IDmeta helps

IDmeta is among the providers with accredited or authorised access to government verification services across markets including Australia, Indonesia and the Philippines.

- **Document verification:** OCR, tampering and forgery detection, expiry and MRZ checks.
- **Biometrics:** Passive liveness with deepfake and injection-attack signals, and selfie-to-ID face match.
- **Government-source validation:** PhilSys, NBI, PRC, TIN and LTO in the Philippines; Dukcapil NIK in Indonesia; DVS via IDmatch in Australia.
- **AML screening:** AML, PEP and sanctions screening with ongoing monitoring.
- **Transaction monitoring:** [IDmeta KYT](https://idmetagroup.com/kyt) for activity after onboarding.

Status:
- Certified: ISO/IEC 27001
- In progress, not yet issued: iBeta ISO/IEC 30107-3 presentation attack detection

## Frequently asked questions

### What is a deepfake KYC attack?

It is an attempt to pass remote identity verification using AI-generated or AI-altered media: a synthetic face or video in place of the real customer, or a forged identity document. The goal is usually to open an account in someone else's name or a made-up name, then use it for fraud or to move money.

### What is the difference between a presentation attack and an injection attack?

A presentation attack shows something fake to the real camera, such as a printed photo, a screen replay or a mask. An injection attack bypasses the camera and feeds synthetic or pre-recorded video into the app as if it were the camera feed. They need different defences.

### Does ISO/IEC 30107-3 certification cover injection attacks?

No. ISO/IEC 30107-3 covers attacks at the capture device during presentation, and other attacks are outside its scope. CEN/TS 18099, published in November 2024, addresses biometric data injection attack detection.

### Is liveness detection enough on its own?

No. Liveness shows a live person is in front of a genuine camera. You also need injection-attack detection, document forensics, a face match to the ID, and, where possible, a check against government records.

### Can a government database check stop deepfakes?

Partly. A check against the issuing government's records stops forged documents with invented details. It cannot tell whether the person presenting real, stolen details is their owner, so it must be paired with liveness and a face match.

### Is IDmeta's liveness iBeta certified?

Not yet. IDmeta is ISO/IEC 27001 certified, and its iBeta ISO/IEC 30107-3 presentation attack detection certification is in progress and not yet issued. We will publish the result when it is.

## Sources

1. [FinCEN, Alert on Fraud Schemes Involving Deepfake Media Targeting Financial Institutions, FIN-2024-Alert004, 13 November 2024](https://www.fincen.gov/sites/default/files/shared/FinCEN-Alert-DeepFakes-Alert508FINAL.pdf)
2. [ISO, ISO/IEC 30107-3:2023 Biometric presentation attack detection — Part 3: Testing and reporting](https://www.iso.org/standard/79520.html)
3. [EVS, CEN/TS 18099:2024 Biometric data injection attack detection](https://www.evs.ee/en/cen-ts-18099-2024)
4. [NIST IFPC 2025, presentation on CEN/TS 18099 and ISO/IEC 25456](https://pages.nist.gov/ifpc/2025/presentations/09.pdf)
5. [Biometric Update, iBeta's biometric presentation attack detection testing levels up, June 2025](https://www.biometricupdate.com/202506/ibetas-biometric-presentation-attack-detection-testing-levels-up)
6. [South China Morning Post, Arup confirmed as victim of HK$200 million deepfake scam, May 2024](https://scmp.com/news/hong-kong/law-and-crime/article/3263151/uk-multinational-arup-confirmed-victim-hk200-million-deepfake-scam-used-digital-version-cfo-dupe)
7. [Bank Negara Malaysia, Policy Document on Electronic Know-Your-Customer (e-KYC), 15 April 2024](https://www.bnm.gov.my/-/pd-ekyc-en)

## Related guides

- [Stolen ID documents](https://idmetagroup.com/stolen-id-documents-data-breach.md)
- [Account takeover](https://idmetagroup.com/account-takeover-sim-swap-fraud.md)
- [eKYC Malaysia](https://idmetagroup.com/ekyc-malaysia.md)
- [Buyer's guide](https://idmetagroup.com/apac-identity-verification-guide.md)

Contact: verify@idmetagroup.com · https://idmetagroup.com/contact
