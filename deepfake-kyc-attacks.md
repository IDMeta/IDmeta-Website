# Deepfake attacks on eKYC: how they work, and how to stop them

Canonical page: https://idmetagroup.com/deepfake-kyc-attacks  
Bahasa Indonesia version: https://idmetagroup.com/id/serangan-deepfake-ekyc  
Publisher: IDmeta (IDmeta Pty Ltd, Melbourne, Australia)  
Updated: 2026-12-29

A face on a screen used to be good evidence. Not any more. Here's how fraudsters use AI to get past remote onboarding, what the testing standards really cover, and which checks still hold.

## The short answer

Fraudsters use AI in three ways to beat remote identity checks. They hold something fake up to the camera (a **presentation attack**). They feed a synthetic video straight into the app so the camera never sees a real person (an **injection attack**). Or they submit an **AI-made fake ID**. In November 2024 the US Treasury's FinCEN warned banks it was seeing more suspicious activity reports describing exactly this. No single check stops all three. What works is layers: document forensics, independently tested liveness, injection detection, a face match, and a check against government records, such as Dukcapil or the DVS, where it's available.

At a glance:
- Attack routes: Presentation, Injection, Fake ID
- Liveness standard: ISO/IEC 30107-3
- Injection standard: CEN/TS 18099 (Nov 2024)
- Regulator warning: FinCEN FIN-2024-Alert004

## Three ways AI gets used against eKYC

We explain each one only as far as you need to judge your defences, not how to do it.

### 01 · Presentation attacks

Something fake is shown to a real camera: a printed photo, a video playing on another screen, a mask. Liveness detection exists to catch this, and [ISO/IEC 30107-3](https://www.iso.org/standard/79520.html) is how it gets tested.

*What stops it:* Passive liveness that confirms a living person is in front of the camera, tested by an independent lab.

### 02 · Injection attacks

Here the camera is skipped entirely. A recorded or AI-generated video is slipped into the app or browser as if it came from the camera, often through virtual-camera software, an emulator or a tampered app. Because the picture can be flawless, a check that only looks at the face can be fooled.

*What stops it:* Device and session signals that show the video didn't come from a real camera.

### 03 · AI-made fake IDs

Generative AI makes it cheap to edit a real ID or invent a convincing one. [FinCEN](https://www.fincen.gov/sites/default/files/shared/FinCEN-Alert-DeepFakes-Alert508FINAL.pdf) says the deepfake schemes it sees often involve altered or made-up identity documents.

*What stops it:* Document forensics, plus checking the details against the issuer's own records.

## What the testing standards actually cover

When a vendor says its liveness is “certified”, it's fair to ask: certified against what, by which lab, at what level, and when? Two documents matter.

### ISO/IEC 30107-3:2023 (Presentation attacks)

The international standard for testing and reporting biometric presentation attack detection.

- **What it covers:** How to assess presentation attack detection, how to report the results, and how known attack types are classified ([ISO](https://www.iso.org/standard/79520.html)).
- **Where it stops:** It looks at attacks on the capture device during the presentation. Other attacks are out of scope ([IEC](https://webstore.iec.ch/publication/81714)).
- **How labs use it:** Labs such as iBeta test in levels. In 2025 iBeta added a Level 3 for face biometrics, aimed at more sophisticated, targeted attacks ([Biometric Update](https://www.biometricupdate.com/202506/ibetas-biometric-presentation-attack-detection-testing-levels-up)).

### CEN/TS 18099:2024 (Injection attacks)

A European technical specification for detecting injection attacks on biometric data.

- **What it covers:** What injection attacks are, the tools used, and how to build a test plan for detecting them ([EVS](https://www.evs.ee/en/cen-ts-18099-2024)).
- **Status:** Approved by CEN on 13 October 2024 for provisional use and published in November 2024 ([specification text](https://normy.normoff.gov.sk/norma/139936/nahlad)). Its editor describes it as the basis for a future ISO/IEC 25456 ([NIST IFPC 2025](https://pages.nist.gov/ifpc/2025/presentations/09.pdf)).
- **Typical defences:** Camera anti-tamper, session metadata analysis, code obfuscation, runtime app protection and emulator detection ([NIST IFPC 2025](https://pages.nist.gov/ifpc/2025/presentations/09.pdf)).

**In short:** a pass on presentation-attack testing tells you nothing about injection attacks. Ask for evidence on both.

## This isn't hypothetical any more

Regulators and police are now describing real cases.

### Nov 2024 · FinCEN warns US banks

FinCEN issued [FIN-2024-Alert004](https://www.fincen.gov/sites/default/files/shared/FinCEN-Alert-DeepFakes-Alert508FINAL.pdf) after a rise in suspicious activity reports describing deepfake media. The reports show criminals using generative AI to open accounts and then move money through them ([summary](https://www.consumerfinancemonitor.com/2024/11/20/fincen-alert-fraud-schemes-using-generative-artificial-intelligence-to-circumvent-financial-institutions-identity-verification-authentication-and-due-diligence-controls/)).

### Feb 2024 · A HK$200 million video call

Hong Kong police reported that an employee at a multinational, later confirmed as Arup, made 15 transfers totalling HK$200 million after a video meeting in which the “CFO” and colleagues were all deepfakes ([SCMP](https://scmp.com/news/hong-kong/law-and-crime/article/3263151/uk-multinational-arup-confirmed-victim-hk200-million-deepfake-scam-used-digital-version-cfo-dupe)). It wasn't an eKYC case, but it shows a face on video can no longer be taken at face value.

### Apr 2024 · Malaysia makes liveness a required module

Bank Negara Malaysia's revised e-KYC Policy Document lists liveness detection as one of three required modules and points to ISO/IEC 30107-3 for assessing it. See our [BNM e-KYC guide](https://idmetagroup.com/ekyc-malaysia).

## The checks that still hold up

Each layer catches what could slip past the one before.

1. **Look hard at the document.** Check for edits and forgery, template and font mismatches, and expiry problems, not just whether there's a photo.
2. **Ask the issuer.** Checking details against the issuing agency's records (the DVS in Australia, PhilSys in the Philippines, Dukcapil in Indonesia where authorised) means an AI-invented ID with made-up details fails. Stolen real details can still pass, which is why the face checks below matter. See [stolen ID documents](https://idmetagroup.com/stolen-id-documents-data-breach).
3. **Use passive liveness with test evidence.** Ask for the lab, the standard, the level and the date of the last test.
4. **Detect injection, not just spoofing.** Use device and session signals that tell you whether the video really came from a camera.
5. **Match the selfie to the ID photo.** Liveness proves someone real is there. The face match proves it's the person on the document.
6. **Keep watching after onboarding.** AML screening, transaction monitoring and spotting the same face under different names catch what got through.
7. **Give reviewers the full picture.** Send borderline cases to a person, along with the signals that flagged them.

## Questions to ask an eKYC vendor about deepfakes

- Has your presentation attack detection been tested against ISO/IEC 30107-3? Which lab, what level, and when?
- How do you detect injection attacks such as virtual cameras and emulators? Has that been tested, for example against CEN/TS 18099?
- What document forensics do you run, and can you check data against government records in each of our markets?
- When a check fails, what do we get back: a reason we can act on and audit, or just a score?
- How do you keep up as new deepfake tools appear, and how will you tell us?
- Where is biometric data processed and stored, and for how long?

## How IDmeta helps

IDmeta is among the providers with accredited or authorised access to government verification services across markets including Australia, Indonesia and the Philippines, and runs these checks in one configurable Trust Flow by API, SDK or no-code Direct Link.

- **Document verification:** OCR, tamper and forgery detection, expiry and MRZ checks.
- **Biometrics:** Passive liveness with deepfake and injection-attack signals, plus selfie-to-ID face match.
- **Government-source checks:** PhilSys and other registries in the Philippines; Dukcapil in Indonesia where authorised; the DVS in Australia.
- **AML screening:** AML, PEP and sanctions screening with ongoing monitoring.
- **Transaction monitoring:** [IDmeta KYT](https://idmetagroup.com/kyt) for what happens after onboarding.

Status:
- Certified: ISO/IEC 27001
- In progress, not yet issued: iBeta ISO/IEC 30107-3 presentation attack detection

## Frequently asked questions

### What is a deepfake attack on KYC?

It's an attempt to get through remote identity checks using AI-made or AI-edited media: a synthetic face or video in place of the real customer, or a fake ID. The aim is usually to open an account in someone else's name, or an invented one, and use it for fraud or to move money.

### What's the difference between a presentation attack and an injection attack?

A presentation attack shows something fake to a real camera, such as a printed photo, a video on a screen or a mask. An injection attack bypasses the camera and feeds synthetic or recorded video into the app as if it came from the camera. They need different defences.

### Does ISO/IEC 30107-3 certification cover injection attacks?

No. ISO/IEC 30107-3 covers attacks on the capture device during presentation; other attacks are out of scope. CEN/TS 18099, published in November 2024, deals with injection attacks on biometric data.

### Is liveness detection enough on its own?

No. Liveness shows a living person is in front of a real camera. You also need injection detection, document forensics, a face match to the ID and, where you can, a check against government records.

### Can a government database check stop deepfakes?

Partly. A check against the issuer's records stops fake IDs with invented details. It can't tell you that the person using stolen real details is their owner, so pair it with liveness and a face match.

### Is IDmeta's liveness iBeta-certified?

Not yet. IDmeta is ISO/IEC 27001 certified, and its iBeta ISO/IEC 30107-3 presentation attack detection certification is in progress and not yet issued. We'll publish the result when it is.

## Sources

1. [FinCEN, Alert on Fraud Schemes Involving Deepfake Media Targeting Financial Institutions, FIN-2024-Alert004, 13 November 2024](https://www.fincen.gov/sites/default/files/shared/FinCEN-Alert-DeepFakes-Alert508FINAL.pdf)
2. [ISO, ISO/IEC 30107-3:2023 Biometric presentation attack detection, Part 3: Testing and reporting](https://www.iso.org/standard/79520.html)
3. [EVS, CEN/TS 18099:2024 Biometric data injection attack detection](https://www.evs.ee/en/cen-ts-18099-2024)
4. [NIST IFPC 2025, presentation on CEN/TS 18099 and ISO/IEC 25456](https://pages.nist.gov/ifpc/2025/presentations/09.pdf)
5. [Biometric Update, iBeta's biometric presentation attack detection testing levels up, June 2025](https://www.biometricupdate.com/202506/ibetas-biometric-presentation-attack-detection-testing-levels-up)
6. [South China Morning Post, Arup confirmed as victim of HK$200 million deepfake scam, May 2024](https://scmp.com/news/hong-kong/law-and-crime/article/3263151/uk-multinational-arup-confirmed-victim-hk200-million-deepfake-scam-used-digital-version-cfo-dupe)
7. [Bank Negara Malaysia, Policy Document on Electronic Know-Your-Customer (e-KYC), 15 April 2024](https://www.bnm.gov.my/-/pd-ekyc-en)

## Related guides

- [Stolen ID documents](https://idmetagroup.com/stolen-id-documents-data-breach.md)
- [Account takeover](https://idmetagroup.com/account-takeover-sim-swap-fraud.md)
- [Fraudphishing](https://idmetagroup.com/fraudphishing.md)
- [APAC buyer's guide](https://idmetagroup.com/apac-identity-verification-guide.md)

Contact: verify@idmetagroup.com · https://idmetagroup.com/contact
