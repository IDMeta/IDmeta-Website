# Account takeover and SIM-swap fraud: what APAC regulators now expect

Canonical page: https://idmetagroup.com/account-takeover-sim-swap-fraud  
Publisher: IDmeta (IDmeta Pty Ltd, Melbourne, Australia)  
Updated: 2026-12-29

If a one-time code is all that stands between a fraudster and your customer's money, that code can be phished or rerouted. Here's how takeovers happen in Malaysia, the Philippines and Australia, what the rules now say, and the check that actually stops them.

## The short answer

Account takeover is when a criminal gets control of someone else's bank or e-wallet account, usually by phishing their login or moving their phone number to a SIM they control so the one-time codes go to them. Regulators across the region are moving away from SMS codes. Bank Negara Malaysia told banks to migrate off SMS OTPs in 2022. In the Philippines, BSP Circular 1213 required covered banks and e-wallets to replace SMS and email OTPs by June 2026. Australia's ACMA makes telcos run multi-factor identity checks before a SIM swap. The common answer: check the person again, with a live selfie rather than a code, at the moments a takeover depends on, such as a new device, a changed phone number or a first big transfer.

At a glance:
- Malaysia: SMS OTP migration (BNM, 2022)
- Philippines: AFASA · BSP Circular 1213
- Australia: ACMA ID rules (2022)
- The fix: Liveness, Face match, Monitoring

## How accounts get taken over

Most cases come down to three routes. Each one exploits a check that trusts a code or a phone number instead of the person.

### 01 · Phishing and social engineering

The victim is tricked into handing over their login or approving a payment, through a fake website, a message or a phone call that looks like it's from their bank.

### 02 · SIM swap

The victim's number is moved to a SIM the criminal controls, so codes and alerts go to the wrong phone. Unauthorised SIM swaps were more than 80% of mobile number fraud reported to Australia's ACMA in the first five months of 2021 ([ACMA](https://acma.gov.au/articles/2021-11/combating-phone-fraud-have-your-say-new-rules)).

### 03 · Mule accounts

Accounts opened or borrowed to receive and move the stolen money. The Philippines' AFASA treats opening an account under a fake name, or with someone else's ID, as money muling ([RA 12010](https://lawphil.net/statutes/repacts/ra2024/ra_12010_2024.html)).

## What regulators now require

Every market is heading the same way: fewer codes, more checks on the person, and more liability on the institution.

### MY · Malaysia: BNM's five measures

In September 2022 Bank Negara Malaysia told banks to move off SMS OTPs, tighten fraud detection, add a cooling-off period for first-time enrolment of online banking or a secure device, limit customers to one authorised device, and set up scam hotlines ([Bernama](https://www.bernama.com/en/news.php?id=2211427)). BNM later reported a 58% drop in unauthorised online banking transactions reported to the National Scam Response Centre over five months ([Malay Mail](https://malaysia.news.yahoo.com/bank-negara-reports-58pc-reduction-043910875.html)).

### PH · Philippines: AFASA and BSP Circular 1213

The Anti-Financial Account Scamming Act ([RA 12010](https://lawphil.net/statutes/repacts/ra2024/ra_12010_2024.html)), signed on 20 July 2024, makes money muling and social engineering forms of financial account scamming, and institutions can have to reimburse customers if they fall short of their obligations ([BusinessWorld](https://www.bworldonline.com/?p=639913)). Under BSP Circular 1213, issued in May 2025, covered banks and e-wallets had to replace SMS and email OTPs with stronger methods such as biometrics by June 2026 ([Daily Tribune](https://tribune.net.ph/2026/06/25/bsp-no-more-sms-email-otps)).

### AU · Australia: ACMA and the Scams Prevention Framework

Since 2022, ACMA rules have required telcos to use multi-factor identity checks before high-risk actions such as SIM swaps ([ACMA](https://www.acma.gov.au/articles/2024-07/telstra-penalised-15m-scam-rule-breaches)); one telco was penalised $1.5 million over 168,000 interactions without them. The Scams Prevention Framework Act 2025 adds duties for banks, telcos and digital platforms, now set to start on 1 July 2027 ([iTnews](https://www.itnews.com.au/news/gov-delays-scam-prevention-framework-by-three-months-631224)).

## Stop the takeover at the moment it happens

A takeover has to pass through a few predictable moments. Put a check on the person at each one.

1. **Take down the phishing sites.** Lookalike login pages and fake apps are registered in bulk and swapped out fast. Finding and removing them early, then stepping up checks on any customer whose details were captured, cuts losses before accounts are drained. See [Fraudphishing](https://idmetagroup.com/fraudphishing).
2. **Re-check the person at high-risk moments.** When a new device is added, a phone number or email changes, a password is reset or a new payee gets a large first payment, ask for a live selfie and match it to the customer's ID. A stolen code or a swapped SIM can't pass that.
3. **Add a cooling-off period.** Hold high-value activity for a short time after a new device or contact detail appears, and tell the customer through the channel they already use.
4. **Stop mule accounts at the door.** Liveness, a face match and a government-source check make it much harder to open accounts in other people's names. See [stolen ID documents](https://idmetagroup.com/stolen-id-documents-data-breach).
5. **Check phone and email risk.** Look at how established a phone number or email address is before trusting it for account recovery or alerts.
6. **Watch the money.** Fast movement of funds, new payees and unusual patterns are often the first sign an account has changed hands.
7. **Keep the evidence.** Record what was checked and why each step was allowed or blocked. Under AFASA, institutions that can't show they met their obligations may carry the loss.

## How IDmeta helps

IDmeta is among the providers with accredited or authorised access to government verification services across markets including Australia, Indonesia and the Philippines, and runs these checks in one configurable Trust Flow by API, SDK or no-code Direct Link.

- **Fraudphishing:** Finds and takes down the phishing pages, fake apps and scam ads used to steal logins, and flags the accounts exposed. [How Fraudphishing works](https://idmetagroup.com/fraudphishing).
- **Biometric re-verification:** Passive liveness and selfie-to-ID face match, which you can add to any step of a Trust Flow or call by API.
- **Phone and email risk:** Signals on the phone number and email address a customer gives you.
- **Government-source checks:** PhilSys, NBI, PRC, TIN and LTO in the Philippines; Dukcapil in Indonesia where authorised; the DVS in Australia.
- **AML screening:** AML, PEP and sanctions screening with ongoing monitoring.
- **Transaction monitoring:** [IDmeta KYT](https://idmetagroup.com/kyt) for explainable, rule-based alerts.

Status:
- Certified: ISO/IEC 27001
- In progress, not yet issued: iBeta ISO/IEC 30107-3 presentation attack detection

## Frequently asked questions

### What is account takeover fraud?

It's when someone gets access to and control of another person's financial account, as the Philippines' AFASA defines it. It usually follows phishing, a SIM swap or malware, and the account is then used to move money out.

### How does a SIM-swap attack work?

The victim's mobile number is moved to a SIM the criminal controls, usually by tricking the telco. SMS codes and alerts then go to the criminal, who can reset passwords and approve payments.

### Why are regulators phasing out SMS one-time passwords?

SMS codes can be intercepted through a SIM swap or handed over by a customer who's been tricked. Bank Negara Malaysia told banks to move off SMS OTPs in 2022, and the Philippines' BSP required covered institutions to replace them by June 2026.

### What does AFASA mean for banks and e-wallets in the Philippines?

RA 12010, signed in July 2024, makes money muling and social engineering schemes forms of financial account scamming and gives the BSP stronger investigation powers. Institutions can be liable to reimburse customers when they don't meet their obligations.

### What does BSP Circular 1213 require?

Issued in May 2025, it required covered banks and e-wallets, those processing more than an average of P75 million in online transactions a month, to replace SMS and email OTPs with stronger authentication such as biometrics by June 2026.

### How does a selfie check stop account takeover?

A takeover usually has to add a device, change a phone number or make a big first transfer. Asking for a live selfie matched to the customer's ID at those moments means a stolen password, code or SIM isn't enough.

## Sources

1. [ACMA, Combating phone fraud: have your say on new rules, November 2021](https://acma.gov.au/articles/2021-11/combating-phone-fraud-have-your-say-new-rules)
2. [ACMA, Telstra penalised $1.5m for scam rule breaches, July 2024](https://www.acma.gov.au/articles/2024-07/telstra-penalised-15m-scam-rule-breaches)
3. [Republic Act No. 12010, Anti-Financial Account Scamming Act, 20 July 2024](https://lawphil.net/statutes/repacts/ra2024/ra_12010_2024.html)
4. [BusinessWorld, on AFASA obligations and reimbursement](https://www.bworldonline.com/?p=639913)
5. [Daily Tribune, BSP: No more SMS, email OTPs, 25 June 2026](https://tribune.net.ph/2026/06/25/bsp-no-more-sms-email-otps)
6. [Bernama, Major banks have implemented BNM's countermeasures](https://www.bernama.com/en/news.php?id=2211427)
7. [Malay Mail, Bank Negara reports 58pc reduction in online banking fraud reports](https://malaysia.news.yahoo.com/bank-negara-reports-58pc-reduction-043910875.html)
8. [iTnews, Government delays Scams Prevention Framework by three months](https://www.itnews.com.au/news/gov-delays-scam-prevention-framework-by-three-months-631224)

## Related guides

- [Fraudphishing](https://idmetagroup.com/fraudphishing.md)
- [Deepfake attacks on eKYC](https://idmetagroup.com/deepfake-kyc-attacks.md)
- [Stolen ID documents](https://idmetagroup.com/stolen-id-documents-data-breach.md)
- [eKYC Philippines](https://idmetagroup.com/ekyc-philippines.md)

Contact: verify@idmetagroup.com · https://idmetagroup.com/contact
