# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Primary (confirmed):** compliance and risk leads at regulated businesses in Asia-Pacific, such as banks, lenders and fintechs. They are checking whether IDmeta meets their regulator's rules and can be defended in an audit.

**Also served by existing pages:** business and product owners comparing providers, and developers assessing the API, SDK and documentation.

## Product Purpose

IDmeta is an identity verification and compliance platform. Regulated businesses use it to verify customers and companies remotely, screen them, and keep monitoring them. The website should help a compliance or risk lead understand the rules in their market, see how IDmeta addresses them, and book a demo.

## Positioning

**Confirmed lead message:** IDmeta checks identity data against government sources, going beyond the photo of an ID.

Supporting points: market-specific coverage for APAC rules, and one platform for several kinds of check. Source coverage differs by market, so this message must be qualified where a source is not available.

## Operating Context

- Markets: Australia, the Philippines, Indonesia, Malaysia and Singapore.
- Regulatory references used on the site include BSP, AMLC, OJK, BNM and AUSTRAC.
- Main actions: book a demo (`/contact`, or `/id/kontak` in Bahasa Indonesia) and read the developer docs (`docs.idmetagroup.com`).
- Content is in English, with a set of Bahasa Indonesia pages under `/id/`. Some English pages have an Indonesian twin linked with `hreflang`.

## Capabilities and Constraints

- Document verification, biometric liveness and face match, government-source validation, AML/PEP/sanctions screening, KYB/UBO, transaction monitoring (IDmeta KYT) and digital risk protection (Fraudphishing).
- Delivered by API, SDK or no-code Direct Link. A configured journey is called a **Trust Flow**.
- Government sources named on the site: DVS (Australia); PhilSys, NBI, PRC, TIN/BIR and LTO (Philippines); Dukcapil, where authorised for the use case (Indonesia).
- IDmeta does not currently offer verification against JPN records in Malaysia.
- Existing codebase: static HTML, CSS and JavaScript with no build step. The shared navigation and footer are rendered by `scripts.js`.
- Most guide pages have a matching `.md` file, listed in `llms.txt`.

## Brand Commitments

- Name: IDmeta. Legal name: IDmeta Pty Ltd.
- Existing logos are in `brand_assets/`.
- Copy uses Australian/British spelling.

## Evidence on Hand

- ISO/IEC 27001 certified.
- Approved Australian Government DVS gateway service provider, listed on the IVS agreements register.
- iBeta ISO/IEC 30107-3 certification is in progress, not issued.
- The independent assessment under BNM Appendix 3 is not completed (site status at 14 December 2026).
- The homepage customer outcomes are labelled illustrative, not audited case data. There are no signed-off, referenceable case studies on the site.
- Do not fabricate testimonials, customer names, results, certifications or statistics.

## Product Principles

1. **Approved claims only.** Add no new statistic, certification or customer result without sign-off. Pending items stay marked as pending.
2. **Lead with the source.** Show which authoritative record is checked, and say plainly where one is not available.
3. **Help the reader defend the decision.** Give compliance and risk leads specific rules, references and status.
4. **Preserve search content.** Redesigns keep page addresses, titles, descriptions, FAQs, structured data and matching `.md` files unless a change is explicitly requested.

## Accessibility & Inclusion

Target WCAG 2.2 AA, including contrast, keyboard use and reduced motion. This is a requirement for future work; the existing site has not been audited against it.
