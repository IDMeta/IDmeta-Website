---
name: IDmeta
description: Deep navy verification consoles, sky-blue actions and monospaced evidence labels for regulated APAC buyers.
colors:
  midnight: "#00004a"
  sky: "#00B2FA"
  sky-hover: "#22bfff"
  violet: "#3C48CF"
  console: "#040830"
  deep-top: "#0b0f63"
  deep-bottom: "#090c55"
  panel-top: "#0d1170"
  panel-bottom: "#070a4e"
  button-ink: "#060845"
  ink: "#0b0f4a"
  body-ink: "#1A1A3E"
  muted: "#5d6382"
  muted-home: "#6B7280"
  line: "#e3e7f2"
  slate: "#E6E7E8"
  white: "#FFFFFF"
  mist: "#f3f6fd"
  mist-home: "#F0F4FF"
  icon-wash: "#e6f6fe"
  chip-ink: "#0a5c8c"
  chip-wash: "#e9f6fe"
  tag-ink: "#2b2f9e"
  tag-wash: "#eef0ff"
  mint: "#00D4AA"
  green: "#10B981"
  amber: "#F59E0B"
  red: "#EF4444"
typography:
  display-home:
    fontFamily: "Manrope, sans-serif"
    fontSize: "46px"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "normal"
  display:
    fontFamily: "Manrope, sans-serif"
    fontSize: "44px"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Manrope, sans-serif"
    fontSize: "44px"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.035em"
  headline-home:
    fontFamily: "Manrope, sans-serif"
    fontSize: "36px"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "normal"
  title:
    fontFamily: "Manrope, sans-serif"
    fontSize: "21px"
    fontWeight: 700
    letterSpacing: "-0.015em"
  answer:
    fontFamily: "Manrope, sans-serif"
    fontSize: "21px"
    fontWeight: 400
    lineHeight: 1.62
    letterSpacing: "-0.01em"
  lead:
    fontFamily: "Manrope, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.7
  body:
    fontFamily: "Manrope, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "IBM Plex Mono, monospace"
    fontSize: "12px"
    fontWeight: 600
    letterSpacing: "0.2em"
  tag:
    fontFamily: "IBM Plex Mono, monospace"
    fontSize: "11px"
    fontWeight: 600
    letterSpacing: "0.1em"
rounded:
  sm: "6px"
  md: "8px"
  control: "10px"
  icon: "12px"
  faq: "16px"
  card: "18px"
  answer: "22px"
  panel: "24px"
  pill: "999px"
spacing:
  gutter: "20px"
  card-gap: "20px"
  card-pad: "26px"
  head-gap: "48px"
  band-mobile: "60px"
  band-tablet: "72px"
  band-home: "80px"
  band: "96px"
components:
  button-primary:
    backgroundColor: "{colors.sky}"
    textColor: "{colors.midnight}"
    rounded: "{rounded.md}"
    padding: "14px 32px"
  button-primary-hover:
    backgroundColor: "{colors.sky-hover}"
    textColor: "{colors.midnight}"
  button-outline:
    textColor: "{colors.white}"
    rounded: "{rounded.md}"
    padding: "13px 32px"
  button-compact:
    backgroundColor: "{colors.sky}"
    textColor: "{colors.midnight}"
    rounded: "{rounded.sm}"
    padding: "8px 18px"
  button-inline:
    backgroundColor: "{colors.sky}"
    textColor: "{colors.button-ink}"
    rounded: "{rounded.control}"
    padding: "12px 20px"
  card:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "26px 28px 28px"
  chip:
    backgroundColor: "{colors.chip-wash}"
    textColor: "{colors.chip-ink}"
    rounded: "{rounded.md}"
    padding: "5px 10px"
  tag:
    backgroundColor: "{colors.tag-wash}"
    textColor: "{colors.tag-ink}"
    typography: "{typography.tag}"
    rounded: "{rounded.sm}"
    padding: "5px 9px"
  icon-tile:
    backgroundColor: "{colors.icon-wash}"
    textColor: "{colors.sky}"
    rounded: "{rounded.icon}"
    size: "44px"
  input:
    backgroundColor: "{colors.mist-home}"
    textColor: "{colors.body-ink}"
    rounded: "{rounded.control}"
    padding: "12px 14px"
---

# Design System: IDmeta

## Overview

**Creative North Star: "The Verification Console"**

The site should feel like watching a verification check run. Deep navy surfaces hold the working parts: the live verification demo, product panels, Trust Flow steps and source records. Monospaced labels name each check, thin borders separate the parts, and status colours report the result.

White and pale-blue bands around those panels carry the explanation. They are open and direct, with strong headings and short supporting text. The console shows the evidence; the light bands help the reader understand it.

The reference pages are `index.html` and `ekyc-philippines.html`. The homepage has its own 36px headings and interactive product panels. Inner pages follow the Philippines page. `partners-delphix.html` is an exception: it follows the homepage scale, with its own hero console in `delphix.css`: a working simulation drawn on canvas by `delphix.js`, where red means corrupted blocks only. The "Forensic Light" style in `forensic.css` is not part of this system.

**Key Characteristics:**
- Navy console panels alternating with white and pale-blue bands
- One sky-blue action colour
- Manrope for reading, IBM Plex Mono for evidence and status
- Thin borders at rest, with depth added on hover
- Specific sources, rules and check states shown as interface elements

## Colors

Cool, saturated navy and blue, with bright status colours reserved for results.

### Primary
- **Midnight Navy** (#00004a): navigation, footer, homepage dark bands and the text on sky-blue buttons.
- **Signal Sky** (#00B2FA): primary buttons, emphasis on navy, active states and icon strokes. Hover is Lifted Sky (#22bfff).

### Secondary
- **Audit Violet** (#3C48CF): text links and small labels on light backgrounds.

### Tertiary
- **Pass Mint** (#00D4AA) and **Approved Green** (#10B981): passed and active checks.
- **Pending Amber** (#F59E0B): in progress or needs attention.
- **Threat Red** (#EF4444): threats, failures and missing coverage.

### Neutral
- **Console Black-Navy** (#040830): product demo and spotlight panels.
- **Deep Band** (#0b0f63 to #090c55): full-width dark sections on inner pages.
- **Deep Panel** (#0d1170 to #070a4e): featured cards inside light sections.
- **Record Ink** (#0b0f4a): headings on inner pages. **Body Ink** (#1A1A3E): longer text.
- **Muted Slate-Blue** (#5d6382): supporting text on inner pages. The homepage uses #6B7280.
- **Hairline** (#e3e7f2): card borders and dividers. The homepage uses #E6E7E8.
- **Mist** (#f3f6fd): alternating pale bands. The homepage uses #F0F4FF.

### Named Rules

**The Sky on Navy Rule.** Sky-blue text belongs on navy, where its contrast is 7.96:1. On white it is 2.4:1, so small text on light backgrounds uses Audit Violet (6.95:1).

**The Navy Ink Rule.** Text on a sky-blue button is navy, never white.

**The Status Means Status Rule.** Mint, green, amber and red report a state. Pair each with a word or icon.

*Known gap:* section labels now follow the Sky on Navy Rule. Smaller sky-blue details on light surfaces still need review, including the "+" icons in the homepage FAQ and step numbers on the Delphix page. Faint labels (#8a90aa) are 3.16:1 on white and also miss 4.5:1.

## Typography

**Display and Body Font:** Manrope (with sans-serif fallback)
**Label Font:** IBM Plex Mono (with monospace fallback)

Manrope is clear and slightly geometric, and its bold weight carries every heading. IBM Plex Mono gives labels, codes and results the look of system output.

`styles.css` still names Sora and Work Sans in older rules. Page-level overrides replace them on the reference pages; they are not part of this system.

### Hierarchy
- **Display** (700, 44px, 1.12, -0.03em): inner-page hero titles. The homepage hero is 46px with normal tracking. 31px on phones for inner pages.
- **Headline** (700, 44px, 1.08, -0.035em): inner-page section headings. 34px at 900px wide and below, 28px at 640px and below.
- **Homepage Headline** (700, 36px, 1.2): homepage sections only.
- **Closing Headline** (700, 52px, 1.1, -0.035em): the final call to action on inner pages. The homepage uses 42px.
- **Title** (700, 21px, -0.015em): card headings; smaller cards use 17 to 19px.
- **Answer** (400, 21px, 1.62): the "short answer" paragraph only.
- **Lead** (400, 17px, 1.7, 660px maximum): text under a section heading.
- **Body** (400, 15px, 1.65): card text. FAQ answers use 15.5px.
- **Label** (Plex Mono, 600, 12px, 0.2em, uppercase): section labels. The homepage uses 11px with 0.1em.

### Named Rules

**The Evidence in Mono Rule.** Plex Mono is for labels, codes, step numbers, results and technical values. Sentences are always Manrope.

## Layout

Content sits in a centred 1180px container with 20px side gutters. Full-width bands separate topics.

- **Inner-page bands:** 96px vertical padding, 72px at 900px and below, 60px at 640px and below. Homepage bands use 80px.
- **Grids:** two or three columns with 14 to 28px gaps, depending on card density. Related links use four columns.
- **Section heads:** either a single column, or a two-column split with the heading left and lead text right (48px gap).
- **Breakpoints:** 1100px reduces dense grids, 900px stacks split layouts, and 640px moves most content to one column.
- **Inner-page order:** hero, short answer with at a glance, topic bands, FAQ, related links, call to action.
- **Band rhythm:** white and Mist alternate, with a deep navy band for the main process or explanation.

## Elevation & Depth

Surfaces are mostly flat at rest. Thin borders and changes in background colour do the separating; shadows appear on hover or when an item is active. Homepage product panels and case cards may carry a shadow at rest.

### Shadow Vocabulary
- **Card hover** (`0 18px 40px -22px rgba(11,15,74,.25)`): cards on light bands, with a 3px lift.
- **Open answer** (`0 16px 40px -22px rgba(0,178,250,.45)`): the open FAQ item.
- **Sky action** (`0 10px 24px -10px rgba(0,178,250,.7)`): inline buttons on light surfaces.
- **Floating menu** (`0 24px 48px -20px rgba(0,0,20,.75)`): navigation dropdown.

### Named Rules

**The Flat Until Touched Rule.** Inner-page cards rest on a border. Lift and shadow are a response to the pointer.

## Shapes

Corners are rounded and grow with the size of the element: 6px for tags and small buttons, 8 to 10px for buttons and inputs, 12px for icon tiles, 16px for FAQ items, 18px for cards, and 22 to 26px for large panels. Full pills are for short labels and selectors.

Icons are 24px-grid line drawings with a 1.75px stroke and round ends, usually shown at 20px. Dark panels may carry a faint dot pattern on a 22px grid; homepage consoles use a faint line grid on a 44px grid.

## Components

### Buttons
Compact and direct, with one clear primary action.
- **Primary:** sky blue with navy text (8px radius, 14px 32px padding, 15px semibold), often ending in an arrow. Hover changes to #22bfff and lifts 1px; press returns it to rest.
- **Outline:** white text and a translucent white border, for navy surfaces only. Hover brightens the border.
- **Compact:** navigation and panel actions (6px radius, 8px 18px padding, 13px).
- **Inline:** "Book a demo" inside light panels (10px radius, 12px 20px padding, sky shadow).
- **Focus:** 2px sky outline with a 2px offset on shared buttons.

### Chips and Tags
Small pieces of evidence, not decoration.
- **Chip:** pale blue with a fine border (8px radius, 13px semibold). Used for steps in a flow; government sources use the violet version.
- **Tag:** uppercase Plex Mono on pale violet (6px radius, 11px). Used for circulars, laws and references.

### Cards
Quiet white records that lift when explored.
- **Standard:** white, Hairline border, 18px radius, about 26px padding.
- **Featured:** Deep Panel gradient with white text and a sky ribbon at the top. Use one per group, for the item that matters most.
- **Icon tile:** 44px pale-blue square with a sky line icon.

### Inputs
Calm, filled fields.
- **Default:** pale-blue fill, light border, 10px radius, 14.5px text, with a Plex Mono label above.
- **Focus:** white fill, sky border and a 3px translucent sky ring.
- **Error:** red text in a lightly tinted red box, announced with `role="alert"`.

### Navigation
A sticky 64px navy bar. Links are 13px medium in translucent white; the current page is sky blue. Dropdowns are navy panels with a 12px radius. A menu button replaces the links on small screens. A thin rule separates country eKYC pages from other solutions.

### Verification Console
The signature element. A Console Black-Navy panel with a thin sky border, containing named checks, monospaced results and status colours. The homepage hero, product spotlight and threat monitor are all versions of it. Show real product steps, and label sample data as a sample.

### Short Answer and At a Glance
The opening pair on inner pages: a pale-blue panel (22px radius) with a direct answer and highlighted key phrases, beside a white panel of labelled facts.

### Trust Flow Steps
Numbered steps on a deep band. Each has an 80px glowing navy icon tile, joined by a sky line. On phones the line turns vertical. Use only for a real sequence.

### FAQ
Bordered accordion items with bold questions. Inner pages add mono numbers and a round control that turns sky blue when open.

### Motion
Short and responsive: 0.2 to 0.25s for hover, about 0.42s for accordions (`cubic-bezier(.22,1,.36,1)`). Console animations demonstrate a check: a status or total appears only after the work that produces it. Motion must respect `prefers-reduced-motion`.

The KYT page has a small playback engine (`createRun` in `kyt.js`). The markup holds the finished result and a run animates towards it, once, when scrolled into view; it pauses offscreen. Any run longer than 5 seconds needs a Pause/Replay button.

## Do's and Don'ts

### Do:
- **Do** build new inner pages from `styles.css`, `guides.css` and `market.css`, following `ekyc-philippines.html`.
- **Do** use Audit Violet (#3C48CF) for small labels and links on light backgrounds.
- **Do** use navy text on every sky-blue button.
- **Do** name the actual source, rule or status inside chips, tags and panels.
- **Do** keep white and Mist bands alternating, with deep navy for the main process.
- **Do** keep 36px headings on the homepage and 44px headings on inner pages.

### Don't:
- **Don't** use sky-blue small text on white or Mist.
- **Don't** use `forensic.css`, its "plate" labels or its warm paper backgrounds on new pages.
- **Don't** use mint, amber or red as decoration.
- **Don't** set sentences in IBM Plex Mono.
- **Don't** add resting shadows to standard inner-page cards.
- **Don't** show a pending certification in a way that could be read as passed.
