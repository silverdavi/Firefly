# Poster Design Guidelines — Firefly Overestimation

**Conference:** Pioneering Israeli Science, NYC, May 18, 2026
**Goal:** Win Best Visual Poster.

---

## 0. Core Philosophy

A winning modern scientific poster is **not** a miniaturized paper stuck to a board. It is a **scientific billboard** with an interactive deep-dive available on request. Most attendees will glance at it for 3 seconds while walking past; a few will stop for 30 seconds; fewer still will engage for 5 minutes. The poster must reward all three audiences.

We have three natural advantages:

1. **A counterintuitive, memorable finding** — "the textbook value is 1000× too high."
2. **A hero illustration** — the multi-scale zoom from Ångström to metre, already drawn for the book.
3. **A detective story** — Coblentz 1912, NASA 1962, our 2025 Malaysia field trip. Real human drama, real dates.

We should lean into all three.

---

## 1. The Billboard Headline (single most important design choice)

Dedicate the **top third** of the poster to a single, massive statement readable from 3 metres away.

**Candidate headlines** (pick one):

- **"A firefly is 1000× dimmer than the textbooks say."**
- **"One century. Four methods. One corrected answer."**
- **"How bright is a firefly? Not what you were told."**

The headline should occupy ~150–200 pt, take the full width of the top zone, and stand completely alone — no logos, no author list crowding it, no subtitle smaller than 60 pt.

Directly beneath, in ~40 pt: a one-sentence sub-headline with the actual number. Example:

> *A firefly flash contains 10¹⁰–10¹¹ photons, not 10¹²–10¹⁴ as implied by the 1912 canonical measurement.*

Author names, affiliations, ORCID, and the QR code go in a thin strip at the very top or very bottom — *not* crowding the headline.

---

## 2. The Hero Illustration as Vertical Spine

The multi-scale zoom is **intrinsically vertical**: a 1 : 2.25 tall strip (432 × 972 pt), reading top-down from molecular to ecological scale:

1. **Top** — Ångström scale: luciferin → oxyluciferin + photon
2. Enzyme active site (nanometre)
3. Photocyte (1–10 μm)
4. Cell/tissue cross-section (10–100 μm)
5. Lantern organ (1–5 mm)
6. Whole firefly (centimetre)
7. **Bottom** — ~40 fireflies in a jar ≈ candlelight (metre / population scale)

**The bottom panel is our entire thesis, pre-baked into the illustration.** A jar of ~40 fireflies is roughly as bright as one candle — which is *exactly* where the "1/40 candle per firefly" folk figure originated. The zoom ends where the historical error begins. The poster should exploit this.

Placement: the illustration runs as a **vertical spine down the left third of the poster**, from just below the header down to the Ammo Bar — nearly the full height. Its natural top-down narrative becomes the poster's left-margin navigation bar.

The side annotations from `sidenote.tex` should be trimmed radically — each scale gets **one short phrase**, not a paragraph. The picture does the work.

**Do not** add axis labels, equations, or scientific clutter on top of the illustration. It is the one moment of visual pleasure on an otherwise dense poster.

---

## 3. The Historical Dimension (our differentiator)

Most physics posters have results. Very few have a **timeline**. Ours will.

Timeline entries:

- **1890** — Langley & Very, Allegheny Observatory, *Pyrophorus* measurements (1/1600 candle)
- **1912** — Coblentz, Carnegie Institution, *"1/50 to 1/400 candle, the predominating values being 1/400 candle"*
- **1920** — Harvey, *The Nature of Animal Light*
- **1928** — Harvey & Stevens, *Pyrophorus* surface brightness (45 mL)
- **1962** — NASA / O'Keefe, John Glenn orbital flight: *"indicate from 1/50 to 1/400 candle"* (identical to 1912, 50 years later)
- **2008** — Ando et al., quantum yield precisely measured at 0.41
- **2022** — Goh et al., nine Taiwanese species, lux measurements
- **2025** — Field measurements, Sungai Petani, Malaysia
- **2026** — *This work — corrected value*

### Historical artifacts already in hand

We have period-authentic scans for two of the most important timeline entries:

- **1912 (Coblentz):** title page with Cornell Library stamp `APR 27 1912`; the money-quote passage (`coblentz_1912_quote.png`); Figure 6 showing the actual photometer apparatus (`coblentz_1912_photometer.png`).
- **1962 (NASA MA-6):** full Appendix D pages 199–204; cropped Spilman quote (`nasa_ma6_spilman_quote.png`).

These two sets of scans are the poster's strongest rhetorical device: **side-by-side they show the error's literal persistence — the 1962 NASA report quotes the 1912 Coblentz range verbatim, 50 years later, to calibrate observations from the first American manned orbital spaceflight.**

The visual contrast — 1912 letterpress, 1962 Cold War printing, 2025 lux-meter readout — does more rhetorical work than any explanation we could write.

---

## 4. The Four-Methods Convergence Figure

The most scientifically compelling part of the paper is **four independent methods converging on the same answer**. This deserves a single, beautiful figure — the logarithmic bar chart from Fig. 2 of the paper, redrawn at poster scale.

Design notes:

- Use **TikZ/PGFPlots natively** for crisp vector rendering at A0 — do not screenshot the paper PDF.
- Horizontal bars, log scale on x-axis, photons per flash.
- Coblentz 1912 bar in **red** (the error). Our four converging estimates in **green**.
- One-word labels, no multi-line axis ticks.
- Title: *"Four methods. One answer."*

This figure plus the hero illustration are the two things that should be visible from across the room.

---

## 5. Zone Layout (corrected, portrait A0)

Because the hero illustration is a tall vertical strip, the poster is organized as a **two-column layout** with the illustration as the left spine:

```
A0 portrait (841 × 1189 mm)
┌──────────────────────────────────────────────────────────┐
│    BILLBOARD HEADLINE (full width)                       │
│    sub-headline with the numbers                         │
├────────────┬─────────────────────────────────────────────┤
│            │                                             │
│            │   FOUR-METHODS CONVERGENCE CHART            │
│  HERO      │   (log bar; full width of right column)     │
│  ILLUSTR.  │                                             │
│  Ångström  ├─────────────────────────────────────────────┤
│    ↓       │                                             │
│            │   TWO-ERA ARTIFACTS                         │
│    ↓       │   ┌────────────┬────────────┐              │
│            │   │ COBLENTZ   │ NASA 1962  │              │
│    ↓       │   │ 1912 quote │ Spilman    │              │
│            │   │ + photom-  │ quote      │              │
│    ↓       │   │ eter fig   │ + MA-6     │              │
│            │   └────────────┴────────────┘              │
│   metre    │                                             │
│   (≈jar of ├─────────────────────────────────────────────┤
│    40      │                                             │
│    fire-   │   TIMELINE (compact, horizontal)            │
│    flies)  │   1890 — 1912 — 1962 — 2008 — 2025 — 2026   │
│            │                                             │
├────────────┴─────────────────────────────────────────────┤
│  AMMO BAR: biochemical bound · QR code · authors         │
└──────────────────────────────────────────────────────────┘
```

**Left column (≈ 1/3 width):** the hero illustration runs as a vertical spine, top to bottom, telling the physical story from molecule to swarm. The bottom panel (jar ≈ candle) lands right above the Ammo Bar and visually anchors the whole argument.

**Right column (≈ 2/3 width):** top-to-bottom, the scientific argument.

- **Headline** straddles both columns, full width.
- **Convergence chart** — our single strongest data figure.
- **Two-era artifacts** — Coblentz 1912 (left sub-panel) and NASA 1962 (right sub-panel) side by side, showing the verbatim repetition of "1/50 to 1/400 candle" fifty years apart.
- **Timeline** — a compact horizontal strip marking the century of persistence.
- **Ammo Bar** — biochemical bound derivation, QR, authors.

**The left-column illustration and the right-column argument converge visually at the bottom of the poster**: the jar-of-fireflies panel on the left sits next to the final timeline entry on the right ("2026 — this work"). That visual rhyme closes the narrative loop.

---

## 6. Text Reduction Rules

- **No paragraph longer than 2 sentences** anywhere on the poster.
- **No sentence longer than ~20 words.**
- **Abstract = deleted.** The headline + sub-headline replaces the abstract.
- **Introduction = deleted.** The historical timeline replaces the introduction.
- **Methods = one-line captions** under each figure.
- **Results = the convergence chart.**
- **Discussion = a single "so what?" callout box**, ~40 words.

Total word count target: **under 400 words on the entire poster.**

---

## 7. Typography & Technical Setup

- **Compile with LuaLaTeX**, `microtype` enabled, for crisp kerning at A0.
- **Charter** or **Libertinus** for body text (same as CV). Consistency reads as craft.
- **Sans-serif display face** for the headline — something bold and geometric (Inter, Montserrat, or a LaTeX equivalent like TeX Gyre Heros bold).
- **No italics in the headline.** Italics for species names and journal titles only.
- **Hierarchy:** 150 pt (headline) → 60 pt (zone titles) → 24 pt (body) → 14 pt (captions). Nothing smaller than 14 pt.
- **Colour palette:** three colours maximum. Suggested: navy (authority), warm amber/gold (firefly, light), charcoal (text). White background. No gradient fills.

---

## 8. Interactive Bridge

One QR code, prominently placed bottom-right, linking to a landing page with:

- The AJP preprint (once available)
- The raw lux-meter dataset
- A short video clip of a firefly flash (if available)
- The book's OBP page (*Beyond Popular Science*)

Label it: **"Scan for the full paper, data, and book."**

One code, one link, one clear purpose. No separate GitHub/arXiv/LinkedIn/ORCID codes — it looks cluttered.

---

## 9. The Narrative Voice

Modern winning posters increasingly have a **voice**. Ours should sound like:

> For a century, textbooks said a firefly produces about 1/40 of a candle. It doesn't. It produces about a thousandth of that. Here's how we know.

Confident, specific, slightly contrarian. Not breathless ("exciting new findings!"). Not defensive ("we acknowledge limitations..."). Declarative and precise.

This voice carries through the headline, the timeline entries, and the chart captions.

---

## 10. What to Cut

When in doubt, cut:

- Institutional logos (or shrink them to footnote size).
- The word "abstract."
- "Introduction" as a heading.
- Any equation that doesn't directly produce a number shown on the poster.
- References in-line — use numbered superscripts with a tiny reference strip at the bottom.
- The words "novel," "significant," "important," "state-of-the-art."

---

## Next Steps

- [x] Locate Coblentz 1912 scans — title page, quote, photometer.
- [x] Locate NASA MA-6 Appendix D scans and Spilman-quote crop.
- [ ] **Decide on final headline** (three candidates in Section 1).
- [ ] **Confirm poster size** — A0 portrait (841 × 1189 mm) recommended; conference may specify.
- [ ] **Draft the four-methods convergence chart in TikZ/PGFPlots** at A0 scale.
- [ ] **Build the LuaLaTeX skeleton** with the two-column zone layout.
- [ ] **Write the ~400 words** of actual body copy (headline, sub-headline, caption strings, Ammo Bar derivation, QR caption).
- [ ] **Produce a field photo** from the 2025 Malaysia measurements, if available, to anchor the "modern" era.

Let's go win this.
