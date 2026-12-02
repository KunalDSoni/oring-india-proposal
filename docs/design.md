# O Ring Massage & Spa India — Partnership Proposal Page (design)

**Intent.** A single, bilingual (English / Thai) web page that Modern Group shares with
O Ring Massage & Spa Thailand ahead of the Pattaya negotiation. It replaces a 14-slide deck
with a scrolling story told from the licensor's side: who we are → the problem →
the model → stores → academy → what Thailand gets → terms → next steps.

**Look.** Theme copied from modernbusiness.co (style only, no content):
white page, navy `#221416`, ink `#4a3b3d`, muted `#74676a`, red `#d92d3a`,
warm band `#fafaf8`, borders `#e7e5e4`; Source Serif 4 for headlines and body,
Geist for UI/labels; small red uppercase eyebrows; cards with white illustrated top
and navy bottom; red announcement bar; navy footer with red-dot wordmark.
Thai glyphs fall back to Noto Serif Thai / IBM Plex Sans Thai.

**Approach chosen.** One self-contained static `index.html` for GitHub Pages
(vs. private artifact or a Next.js site). `noindex` meta.

**Decisions.**
- 8 chapters, not 14 slides; hand-built charts (India city map with year stepper,
  store floor plan, 210-dot academy matrix, academy P&L bars, licensor royalty bars).
- Language switch flips every string (English inline, Thai in `data-th`); remembered,
  and `?lang=th` deep-links. Money is formatted per language: Lakh/Crore in English,
  ล้าน in Thai, plus an indicative THB figure at ₹1 = ฿0.38 (one constant).
- "Download PDF" = browser print; A4 landscape, each chapter on a new page,
  current language.
- Brief's numbers used as given. Royalty chart shows mature run-rate
  (Y1 ₹34.2 L, Y2 ₹80.7 L, Y3 ₹1.46 Cr) with a ramp-up footnote.

**Non-goals.** No backend, no forms, no third-party logos, no affiliation with
modernbusiness.co. Thai copy needs a native-speaker review before sending.
