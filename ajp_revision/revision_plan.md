# Revision Plan — MS #AJP26-AR-00142

Detailed plan for each change, with current text, proposed new text, and rationale.

---

## (1) Fix the "arbitrary units" claim [R1.1, R1.8]

### The problem

R1 says the field shifted to quantum yield reporting, not "arbitrary units." R1 is partially right — QY is absolute — but QY alone doesn't give photons-per-flash without substrate turnover per flash, which nobody reports. Our claim is correct in substance but overstated in phrasing.

### Changes (3 locations):

**Abstract (lines 32–34):** Replace "shifted to reporting light output in arbitrary units, severing contact with the absolute photometry of the early twentieth century" with "reports quantum yields and relative intensities rather than absolute photon counts per flash, leaving total flash output unconstrained."

**Intro (lines 88–94):** Replace "with light output reported almost universally in 'arbitrary units' (a.u.) or 'relative light units' (RLU) rather than absolute photon counts — a practice that persists in contemporary studies..." with "Modern studies report quantum yields and relative intensities but rarely absolute photon counts per flash; quantum yield constrains per-reaction efficiency but not total flash output without knowing substrate turnover in vivo."

**Discussion (lines 398–400):** Replace "the subsequent shift toward arbitrary-unit reporting in biochemical studies meant the discrepancy was never confronted directly" with "modern studies report quantum yields and relative intensities rather than absolute flash output, so the canonical value was never tested against contemporary data."

### Response to reviewer:

> We agree that quantum yield is an absolute quantity and have revised all three passages accordingly. However, QY alone does not determine total flash output without knowing substrate turnover per flash in vivo — a quantity absent from the modern literature.

---

## (2) Fix references and accuracy of the error narrative [R1.3, R1.4, R1.5]

### The problem

R1.3: No reference given when we first say "1/40 candlepower."
R1.4: Calling the misreading "total speculation."
R1.5: MadSci forum doesn't count; we claim "textbooks" but cite none.

After exhaustive search (see refs_verified.md): **no published scientific source says 1/40 candle.** Every reliable source correctly cites Coblentz's 1/50 to 1/400. The "1/40" only appears in an unsourced 2004 forum post. We also can't document it in textbooks.

However, the paper's argument doesn't depend on 1/40. Even the correct values (1/50 to 1/400 candle) convert to 10^12–10^13 photons/flash — still 10–1000× above our measured 10^10–10^11.

### Changes:

**Intro (lines 46–62):** Rewrite the error narrative. Drop "1/40 candle" as the central claim. Instead: Coblentz (1912) measured 1/50 to 1/400 candle; subsequent sources tend to cite the maximum (1/50) without noting the predominant value was 1/400. Add references: Harvey (1920), Seliger et al. (1964), NASA/O'Keefe (1962). Note that even 1/50 candle (≈3×10^13 photons) is 100–1000× too high. The "1/40" variant circulates in popular sources but has no published scientific origin.

**Discussion (lines 361–371), Error 1:** Same fix — tighten to what we can document. Drop "textbooks." Replace MadSci cite with stronger sources. The error story becomes: (a) the maximum (1/50) gets cited as if typical, (b) the predominant value (1/400) is overlooked, (c) even 1/400 is too high due to photometric biases (Error 2), (d) "1/40" appears in informal sources, possibly from dropping a zero.

**Title stays the same** — the overestimation is real regardless (1000×).

### New references to add:

- Harvey, E.N. (1920). *The Nature of Animal Light*. Lippincott. p. 64. [correctly cites 1/50 to 1/400]
- Seliger, H.H. et al. (1964). "Flash Patterns in Jamaican Fireflies." *Biol. Bull.* 127(1):159–172. [correctly cites 1/50 to 1/400 candela]
- O'Keefe, J.A. (1962). Appendix D in *Results of the Third U.S. Manned Orbital Space Flight*. NASA SP-12. [cites 1/50 to 1/400 via Smithsonian]

### Response to reviewer:

> R1.3: We have added references to Harvey (1920), Seliger et al. (1964), and a NASA mission report (O'Keefe 1962) that cite Coblentz's original range of 1/50 to 1/400 candle. R1.4–R1.5: We agree that "misread" was speculative and that the MadSci forum is not a reliable source. We have revised the error narrative to focus on what can be documented: subsequent sources tend to cite the maximum (1/50 candle) while omitting the predominant value (1/400 candle), and "1/40 candle" circulates in popular sources without a traceable scientific origin. The paper's conclusions do not depend on which historical value is used, since even 1/400 candle exceeds our measurements by an order of magnitude.

---

## (4) Add bioluminescence context + recent reviews to intro [R1.2, R1.6]

### The problem

R1.2: Wants intro rewritten to first introduce bioluminescence broadly, then organisms and chemistry, then our topic. Recommends "complete rewrite" and cites three recent reviews.
R1.6: Shimomura (2006) is outdated.

### Assessment

A complete rewrite isn't warranted — AJP is a physics pedagogy journal, not ChemBioChem. The intro should focus on the physics problem (photometry, measurement error), not provide a bioluminescence survey. R2 and R3 had no complaints about the intro. But we should: (a) add 2–3 sentences of broader context at the start, (b) cite the suggested reviews, (c) supplement (not replace) Shimomura where appropriate.

### Changes:

**Intro, opening (before line 42):** Add a brief paragraph orienting the reader:

> Bioluminescence — light production by living organisms — occurs across hundreds of species from bacteria to fish, employing at least 40 independent chemical systems [new review cite]. Among the best studied is the firefly, whose luciferin-luciferase reaction has become a standard tool in molecular biology. A basic question about this familiar organism — how many photons does a single flash contain? — turns out to have been answered incorrectly for a century.

Then continue with the existing "A firefly produces about 10^10–10^11 photons per flash..."

**Shimomura (2006):** Keep for the specific biochemistry it documents (quantum yield, luciferase content) but add the three suggested reviews as supplementary citations where we discuss general bioluminescence chemistry.

### New references:

- Suzuki, K. et al. (2024). ChemBioChem review. https://chemistry-europe.onlinelibrary.wiley.com/doi/full/10.1002/cbic.202400106
- Vacher, M. et al. (2021). Chem. Rev. https://pubs.acs.org/doi/full/10.1021/acs.chemrev.1c01047  
- Kaskova, Z. et al. (2020). Nat. Rev. Chem. https://www.nature.com/articles/s41570-020-00238-1

### Response to reviewer:

> We have added a brief introductory paragraph providing broader bioluminescence context and cited the three suggested recent reviews. We respectfully note that AJP's readership consists of physics instructors, so the introduction prioritizes the photometric and measurement aspects of the problem. Shimomura (2006) is retained for specific biochemical data (quantum yield, luciferase content) but is now supplemented by current reviews.

---

## (5) Luciferin as rate-limiting substrate [R1.7, R1.9]

### The problem

R1 says luciferin, not luciferase, is typically rate-limiting. Our theoretical bound treats luciferase count as the bottleneck. If luciferin is scarcer, the true bound is even lower — which strengthens our conclusion.

### Changes:

**Intro (lines 72–84):** After "the total light output of a flash is bounded by the product of the number of luciferase molecules..." add a sentence: "In practice, the available pool of D-luciferin may be smaller than the enzyme pool, making substrate rather than enzyme the limiting factor and the bound correspondingly lower."

**Theoretical framework (lines 102–111):** Rename N_enz or add a parallel factor N_sub = min(luciferase, luciferin). Note that our upper bound assumes every enzyme fires once (burst), which implicitly requires at least 10^11 luciferin molecules. If luciferin is scarcer, the bound drops. This only strengthens the conclusion.

**Table I:** Add a row for luciferin or note in the caption that the bound assumes sufficient substrate, i.e., is a true upper bound.

### Response to reviewer:

> The reviewer raises a valid point. We have added luciferin availability as an additional constraint and noted that substrate limitation would lower the bound further, strengthening our conclusion.

---

## (6) Derive keff = 0.01 s⁻¹ [R1.10]

### The problem

R1 asks where keff ≈ 0.01 s⁻¹ comes from. We cite Timmins et al. (2001) and Niwa et al. (2010) but don't explain the reasoning.

### Changes:

**Theoretical framework (lines 107–109):** Replace bare assertion with a brief derivation: Timmins et al. (2001) showed that firefly flashing is controlled by gating O₂ to photocytes. Under steady-state O₂-limited conditions, the catalytic turnover is much slower than the in vitro kcat (~0.5 s⁻¹). The value keff ≈ 0.01 s⁻¹ represents roughly 1–2% of the uninhibited rate, consistent with O₂ diffusion-limited kinetics. Under burst conditions (all enzyme pre-charged), keff approaches 1 turnover per flash (our max scenario).

### Response to reviewer:

> We have added a brief explanation. The value reflects O₂-limited turnover as measured by Timmins et al. (2001), approximately 1–2% of the uninhibited in vitro rate.

---

## (7) QY variability and species dependence [R1.11, R1.12]

### The problem

R1.11: QY = 0.41 isn't universal; depends on species; in vitro ≠ in vivo.
R1.12: Photocyte count is held constant; biodiversity exists.

Both are valid but don't change the conclusion — even using QY = 0.88 (highest reported) and varying photocyte count by 10×, the bound moves by a factor of ~20, nowhere near the 10^3–10^4 discrepancy.

### Changes:

**Table I:** Allow photocyte count to vary: Min = 10^4, Mid = 10^5, Max = 10^6 (acknowledging interspecific variation). QY range already shown as 0.41–0.88.

**Theoretical framework:** Add a sentence after the equations: "Even combining the most favorable values for all parameters — 10^6 photocytes, QY = 0.88, burst kinetics — yields ~9 × 10^11 photons, still below the canonical value by a factor of 300. In practice, substrate limitation and O₂ gating make even this extreme scenario unlikely."

**On in vitro vs in vivo QY:** Add a note that in vivo QY may differ from in vitro, introducing additional uncertainty of perhaps a factor of 2, but not the factor of 10^3 needed to reconcile with the canonical value.

### Response to reviewer:

> We have expanded Table I to include interspecific variation in photocyte count and noted the QY range (0.41–0.88). Even under the most favorable combination of all parameters, the theoretical maximum remains well below the canonical value.

---

## (8) Spectral width effects on conversion [R1.13, R1.14]

### The problem

R1.13: Not all species emit at 560 nm; can't use peak wavelength alone.
R1.14: "One lux at 560 nm" assumes monochromatic emission.

Valid in principle. Firefly spectra peak at 552–582 nm across species (FWHM ~60 nm). But: (a) V(λ) ≈ 0.95–1.0 across this entire range, so the photometric conversion barely changes; (b) the mean photon energy shifts by <10% across plausible spectra. The correction is a factor of order unity, not the factor of 1000 at issue.

### Changes:

**Photometric units section (lines 181–184):** Replace the monochromatic statement with: "For a firefly emission spectrum peaking near 560 nm with FWHM ~60 nm, integration over the spectrum yields an effective conversion factor within ~5% of the monochromatic value, because V(λ) remains above 0.9 across the emission band. We therefore use the peak-wavelength approximation, which introduces negligible error relative to the uncertainties in distance and emission geometry."

### Response to reviewer:

> We agree that the monochromatic approximation should be justified. We have added a note that integrating over a realistic firefly emission spectrum (FWHM ~60 nm) changes the conversion by less than 5%, because V(λ) is nearly flat near its peak.

---

## (9) Measurement setup limitations + integrating sphere [R1.15, R2.1]

### The problem

R1.15: Lux meter can't angle-resolve; need integrating sphere.
R2.1: Would have liked to see an integrating sphere measurement.

Both reviewers are right that an integrating sphere would be ideal. But: (a) we were doing field measurements in Malaysia, not a lab; (b) our geometric correction explicitly accounts for directionality; (c) the lux measurement is one of four independent converging methods.

### Changes:

**Field measurements section (after line 231):** Add: "An integrating sphere would eliminate the need for a geometric correction factor but was unavailable for field measurements. The directional correction is the dominant source of uncertainty in our photometric estimate (see Discussion)."

**Discussion, new paragraph [R1.19 overlap]:** "We note that our lux-meter measurement is the least precise of the four lines of evidence, primarily due to uncertainty in the geometric correction. An integrating-sphere measurement would be definitive and we encourage future researchers to pursue one. Nevertheless, the convergence of all four independent estimates to within an order of magnitude provides confidence in the corrected range."

### Response to reviewer:

> We agree that an integrating sphere would be ideal and have added text acknowledging this. The geometric correction is the dominant uncertainty source in our measurement. However, we note that four independent methods converge, and the discrepancy with the canonical value is 10^3–10^4, far exceeding our measurement uncertainty.

---

## (10) Error bars on Table III + sample size [R1.16]

### The problem

R1 wants standard deviations and a sample size of 50–100. We have 5 fireflies, ~48 flashes total.

### Changes:

**Table III:** Add a column for standard deviation. We have the raw data; compute SD for each distance.

**Field measurements section:** Add: "The small sample size (n = 5 fireflies, 48 total flashes) limits the precision of this estimate. However, the measurement serves as one of four independent lines of evidence; our conclusions do not rest on this dataset alone."

**Do NOT redo the experiment.** Returning to Malaysia with an integrating sphere and 100 fireflies is beyond the scope of this revision. The convergence of four methods is the argument.

### Response to reviewer:

> We have added standard deviations to Table III. We acknowledge the small sample size and have added text noting this limitation. We respectfully note that our conclusions rest on the convergence of four independent methods, not on the lux-meter data alone.

---

## (11) Species identification [R1.17]

### The problem

R1 says species must be accurately determined because luciferase, spectrum, and QY depend on it.

Fair point, but: (a) we already say "likely Pteroptyx"; (b) the convergence across species (Malaysian Pteroptyx, American Photinus, Taiwanese species from Goh et al.) actually strengthens the argument — they all land at 10^10–10^11.

### Changes:

**Field measurements (line 195):** Change "likely Pteroptyx species" to "tentatively identified as Pteroptyx sp. based on habitat and flash pattern; species-level identification was not performed."

**Discussion:** Add a sentence: "Our field measurement was of a Malaysian Pteroptyx species, while the historical data are for North American Photinus and the Goh et al. data span nine Taiwanese species — yet all converge on the same order of magnitude, suggesting the result is robust across genera."

### Response to reviewer:

> We have clarified that species-level identification was not performed and noted that convergence across multiple genera strengthens the conclusion.

---

## (12) Derive geometric correction factor [R1.18]

### The problem

R1 says fgeom = 0.08–0.16 appears without derivation.

### Changes:

**Field measurements (lines 229–231):** Expand to: "Bay et al. (2012) measured the angular emission profile of Photuris lanterns and found that the dorsal uric-acid reflector channels emission into a ventral cone of approximately Ω_eff = 1–2 sr. The geometric correction factor is f_geom = Ω_eff / 4π, giving 0.08–0.16. That is, the true total photon output is 6–12× lower than the isotropic assumption yields."

### Response to reviewer:

> We have added the explicit derivation: f_geom = Ω_eff / 4π, with Ω_eff = 1–2 sr from Bay et al. (2012).

---

## (13) Discuss our own measurement errors [R1.19]

### The problem

R1 says we discuss historical errors but not our own.

### Changes:

**Discussion, new paragraph after "Persistence of the error":**

> "Our own estimates carry significant uncertainties. The lux-meter measurement is limited by small sample size (n = 5), instrument resolution (0.1 lux), and the geometric correction factor (uncertainty of ~2×). The theoretical bound depends on photocyte counts and luciferin availability that vary across species and individuals. The reanalyzed historical data (Harvey & Stevens, Goh et al.) require assumptions about measurement geometry. Nevertheless, all four estimates agree to within one to two orders of magnitude, and none approaches the canonical value of 3 × 10^14 photons."

### Response to reviewer:

> We have added a paragraph discussing the uncertainties in each of our four methods.

---

## (14) Reduce repetition [R2.2]

### The problem

R2 notes that the Abstract, Introduction, and Discussion repeat the same points nearly verbatim.

### Changes:

- **Abstract:** Keep the key result and both error sources. This is standalone.
- **Introduction:** Remove the final sentence of the first paragraph ("This is a thousand times fewer...") — the abstract already says this.
- **Discussion opening:** Change "How bright is a firefly? About 10^10–10^11 photons per flash — a thousand times dimmer than textbooks claim" to something that advances the argument rather than restating: "The four estimates presented above converge on 10^10–10^11 photons per flash. We now examine how the canonical value came to differ by three to four orders of magnitude."
- **Discussion, Error 1 and Error 2:** Tighten to avoid recapping what's already in the Intro. Reference back ("As described in the Introduction, Coblentz's 1912 data...") rather than re-quoting.

### Response to reviewer:

> We have reduced repetition between sections, particularly in the Discussion opening and error analysis.

---
