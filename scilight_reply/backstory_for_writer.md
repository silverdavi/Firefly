# Backstory for the Scilight writer (Anashe Bandari)

This file collects raw material the writer can pull from. Two origin stories
for the firefly paper are sketched below; the first is fully drafted, the
second is a stub waiting for David's notes.

---

## Story 1 — From a "flight magazine" to a 100-year-old error

### The book project

The whole thing started not as a research project but as a book. Around
2023, before a long transatlantic trip, David put together a small
"flight magazine" of science explainers for his family — quick notes on
questions that look simple but turn out to be intricate (why gold is yellow
because of relativity; why apples fall from trees and clocks run slow because
of time dilation). The pamphlet kept growing. It eventually became a
50-chapter book, *Beyond Popular Science*, funded on Kickstarter, written
under the conviction that mainstream science communication tends to
*tell* people something is mind-blowing rather than letting wonder arise
from the ideas themselves.

Each chapter follows the same scaffold: backdrop, plain-language
phenomenon, then a "hardcore analysis" with the equations and references
that justify the earlier text.

### Chapter 25: a photon's full story

David wanted one chapter to follow a single photon end to end — the full
multidisciplinary chain a firefly's flash actually runs through:

> social signal → neural control of tracheal valves → oxygen gating in the
> lantern → ATP-driven luciferase chemistry → an excited oxyluciferin
> molecule → a quantum electronic transition → a 560 nm photon → the
> reflective uric-acid layer → 1–2 sr ventral cone → your eye.

That requires putting numbers on every layer.

### The napkin calculation that wouldn't close

David's training is in gene-expression profiling (Itai Yanai's lab) and,
later, more than a decade of work on imaging systems at Apple and Intel —
including time-of-flight depth and IR cameras, where you spend your life
counting photons and converting between watts, lumens, and lux. He had
also built a synthetic-biology project with Roee Amit in 2008 trying
(and failing) to design a theoretical light-emitting tree that could
rival an LED, so he had a strong prior that biological emitters are
*not* easy.

So a bottom-up estimate was natural:

| | Order of magnitude |
|---|---|
| photocytes per lantern | 10⁵ |
| luciferase molecules per cell | 10⁶ |
| in vivo turnover | ~1 reaction / s (lab values) |
| quantum yield | 0.41 |
| flash duration | 0.25 s |
| **expected photons per flash** | **~10¹⁰–10¹¹** |

The textbook number, repeated since Coblentz (1912) as "1/40 candle," works
out to **~10¹³–10¹⁴ photons per flash** — a hundred- to thousandfold gap.
The gap was suspicious in a very specific way: David had spent years
modelling silicon sensitivity and knew exactly how hard it is to get a
millimetre-scale source to emit at this rate. As he put it in early notes,
*"I just couldn't believe that it's so easy to generate such a strong
light in such a small animal."*

### Asking the experts

In March 2025 David emailed two world experts on firefly biology and
biochemistry — and got generous, detailed answers that pointed in the
same direction:

**Sarah E. Lower (Bucknell, firefly genomics)** suggested he contact:

**Lynn Faust** — author of *Fireflies, Glow-worms, and Lightning Bugs*,
the standard field guide to North American fireflies. Her reply (4 Mar
2025) confirmed that real fireflies look much dimmer on camera than LEDs
of comparable apparent brightness, and that nature documentary teams
notice their cameras pick up *more* flashes than the human eye every
year:

> "LED is MUCH brighter! ... Some of the most recent cameras are now
> picking up MORE flashes than I can see..."

**Timothy R. Fallon** (Scripps / UCSD, firefly biochemistry) replied the
same day with a remarkably matter-of-fact note that the bottom-up
calculation was probably right:

> "From my notebook, my calculation for how much a *Photinus pyralis*
> flash was, came out to ~10⁸–10⁹ photons (4 × 10¹² × 0.25 s). Bottom
> line, your calculation seems well founded. ... I might double check
> your photons per firefly flash measurement; it's non-trivial to
> absolutely measure light production."

He also pointed out that the flash terminates when O₂ is consumed in the
lantern, and that "integrating sphere" — the modern term for the
calibrated optical setup you'd use to do this properly — wasn't even
common terminology in the 1960s–70s, when these measurements would have
been redone most carefully.

That was the moment the project pivoted from "write a book chapter" to
"there is a hundred-year-old number in textbooks that no one ever
re-checked, and I should write a paper."

### The pivot to AJP

The paper does four independent things, all converging on the same
answer of ~10⁸–10¹¹ photons per flash:

1. A **biochemical upper bound** from luciferase abundance × quantum yield.
2. **Direct field measurements** with a calibrated lux meter on
   *Pteroptyx* sp. fireflies in Sungai Petani, Malaysia (December 2025).
3. A **reanalysis of Coblentz (1912)** showing the original range was
   1/50–1/400 candle, with 1/400 predominating — not 1/40 — and that the
   visual photometer he used would have matched peak intensity and
   assumed an isotropic source even though firefly emission is beamed
   ventrally into only ~1–2 sr.
4. A **reanalysis of Harvey & Stevens (1928)** and a comparison with
   modern lux-meter work by Goh et al. (2022).

All four lines of evidence agree. The "1/40 candle" canon turns out to
be a unit-conversion ghost: a visually matched, directionally emitted,
century-old estimate that was quietly miscopied and then propagated
through textbooks long after the underlying photometry had been
forgotten — exactly because bioluminescence research moved on to
relative units (RLU, fold-change) and lost contact with absolute
photometry.

### Quotable lines (paraphrasable)

- "I started bottom-up because I wanted the full life of a single
  photon — from a quantum excitation in a luciferase active site to a
  social signal in a Malaysian forest."
- "I'd spent more than a decade modelling silicon sensitivity in
  cameras, so I had a sharp prior for how hard it is to make a
  millimetre-scale object emit that brightly. The textbook number
  failed that prior by a factor of a hundred."
- "Two emails from world experts in March 2025 said the same thing,
  independently: your bottom-up estimate is the right order, and
  nobody has actually redone the absolute photometry in fifty years."
- "The error survived for a century not because anyone defended it,
  but because the field shifted to relative light units and stopped
  asking about absolute photons."

---

## Story 2 — *(to be filled in by David)*

David has indicated there is a second framing of how the project came to
be. Placeholder: notes / dates / characters TBD.

---

## Useful supporting numbers (for the writer's reference)

- Coblentz (1912) range: 1/50–1/400 candle, predominant value 1/400.
- "1/40 candle" textbook value (Ives & Coblentz, 1924, paraphrased) →
  ~3 × 10¹³–3 × 10¹⁴ photons per 250 ms flash.
- Biochemical bound: ~10⁸ (min) to ~8.8 × 10¹⁰ (max) photons / flash.
- Field measurement (this work): ~10⁸ photons / flash, Sungai Petani,
  Malaysia, Dec 2025.
- Harvey & Stevens (1928) reanalysis: ~6 × 10¹¹ photons / flash.
- Goh et al. (2022) reanalysis: 10¹⁰–10¹¹ photons / flash.
- Independent validation: Ando et al. (2008) measured ~10¹¹ total
  photons from 2.98 × 10¹¹ luciferin molecules in vitro (Φ ≈ 0.41).

## Visual assets included with the email

- `highlight_image.jpg` — article highlight (firefly at flash peak).
- `main_final.pdf` — accepted manuscript.
- `scales_figure.pdf` / `scales_illustration.png` — "seven scales of
  bioluminescence," Ångström chemistry to meter-scale field measurement.
- `photometry_units.pdf` — one-page field guide to lumen / candela / lux
  that anchors the "1/40 candlepower" story for general readers.
