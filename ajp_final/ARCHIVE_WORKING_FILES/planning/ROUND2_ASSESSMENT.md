# Round 2 Assessment: Final AJP Editorial Revision

Manuscript: AJP26-AR-00142R, conditionally accepted.

Purpose of this document: make sure the final edit does exactly what Beth Parks asked for, closes every practical concern in the marked-up PDF, and does not reopen the science or create a new review-style argument.

Bottom line: the editor is not asking for a new scientific revision. She is asking for a clearer AJP article: simpler prose, better reader guidance, more transparent field-measurement details, photon counts next to the lux data, cleaner figures, and clean supplementary material. If we implement the plan below, we are conforming closely to the request.

---

## 1. Editorial posture

This is the correct posture for the final round:

- Keep the accepted findings unchanged: a firefly flash is about 10^10-10^11 photons, with independent estimates below the inflated historical values.
- Do not re-litigate the reviewers' science. The reviewers accepted the revision.
- Answer the editor's exact reader-facing concerns.
- Smooth over rough edges without hiding limitations.
- Use supplementary material for transparency, not as a dumping ground.
- Do not upload the original rough PDFs as raw data. Use a clean CSV and a nicely formatted supplementary PDF/TeX.

The response letter should be short and calm: "We implemented the editor's suggestions, simplified the prose, reorganized the measurement sections, added instrument details and supplementary data/photos, and clarified the few points noted below."

---

## 2. What we sent

Current manuscript state, based on `ajp_revision/main_revised.tex`:

- The manuscript is anonymization-restored with author info already present.
- It has an abstract claiming the key result and four converging lines of evidence.
- It has a long Introduction that combines:
  - bioluminescence context,
  - Coblentz's 1912 1/50-1/400 candle range,
  - NASA/O'Keefe confirmation of that historical range,
  - the biochemical bound.
- Current Section 2 is "Experimental" with subsections for theoretical framework, units, field measurements, conversion, and reanalysis.
- Current Section 3 is "Results" and collects all photon-count results after the methods.
- Table 3 reports lux-meter data but not the converted photons/flash.
- Table 4 compares sources, but the 1/400-candle row should be quietly corrected from 3 x 10^13 to 3 x 10^12 photons/flash.
- Figure 2 is full-width and the caption has a confusing "point estimate" phrase.
- Discussion includes "Error 1", "Error 2", persistence of the error, and uncertainties in our work.

This version already passed peer review. The final edit should preserve that accepted story.

---

## 3. What Beth flagged and how we close it

### 3.1 Abstract and framing

What she flagged:

- "All four lines..." sentence structure is hard for non-native English readers.
- "The error persisted because modern bioluminescence research..." may overstate what modern research can or cannot determine.
- "Lacked a reliable answer for over a century" is too strong, since reliable values existed but incorrect/popular values persisted.

Plan:

- Split long sentences.
- Replace the "unconstrained by contemporary measurements" claim with a softer, accurate statement:
  - Modern work often reports quantum yields and relative intensities.
  - Absolute photons/flash require additional in-vivo substrate/turnover information.
  - This made the historical comparison difficult and rarely made, not impossible.
- Replace "lacked a reliable answer" with "has been widely misreported" or similar.

Assessment:

- This is exactly what she wants. It reduces overstatement without weakening the result.

---

### 3.2 Intro chemistry simplification

What she flagged:

- "62-kDa", "oxygenase", and detailed biochemical language may not be accessible to physicists.

Plan:

- Remove the unnecessary molecular descriptors.
- Explain only the physics-relevant part:
  - luciferase catalyzes a reaction involving luciferin, ATP, and oxygen;
  - each catalytic cycle can emit at most one photon;
  - total flash output is bounded by available substrate/enzyme times quantum yield.
- Refer readers to the bioluminescence reviews for the chemistry.

Assessment:

- Strongly aligned with AJP. This is an editorial/pedagogical improvement, not a science change.

---

### 3.3 Theoretical bound

What she flagged:

- The three explicit min/mid/max equations are more detail than needed.
- "Every enzyme fires exactly once" should lose "exactly".
- The "tenfold higher photocyte count" looks arbitrary.
- The QY/species/pH variability sentence belongs in the Table 1 caption.
- She noticed 0.41 is the lower quantum yield.

Plan:

- Use one equation:

  `N_gamma = N_cells N_enz k_eff Phi t`

- State that Table 1 values give the range, rather than showing three lines of arithmetic.
- Delete the arbitrary 10x photocyte-count scenario.
- Say even the upper end is below the canonical 3 x 10^12 photons/flash.
- Move QY/species/pH caveat into the Table 1 caption.
- Keep 0.41 as the conservative/lower QY where it is used, with wording that makes the conservatism clear.

Assessment:

- Exactly what she asked. It makes the section shorter and less argumentative.

---

### 3.4 Photometric units

What she flagged:

- Use "candela (cd)" and "lumen (lm)" so physicist readers do not have to infer abbreviations.
- Clarify "candle" versus "candela".

Plan:

- Table 2: use `candela (cd)`, `lumen (lm)`, `lux (lm/m^2)`.
- Historical unit: write "candle" or "candlepower" when referring to Coblentz.
- SI unit: write "candela (cd)" when referring to modern SI.

Assessment:

- Straightforward. Do it exactly.

---

### 3.5 Field measurement details

What she flagged:

- What lux meter model was used, and what did it cost?
- How long are flashes?
- How does the meter respond to flashes shorter than its sampling time?
- Were flashes resolved across samples or confined to one sample?
- Can we show photos of the setup?
- Was the LED reference measured at fixed orientation and distance?
- At 0.03 lux mean with 0.1 lux resolution, were most readings 0 and a few 0.1?
- Why do the values not follow 1/r^2?
- Were flashes counted by eye?
- Was the meter always optimally positioned beneath the firefly?

Known facts from user and notebooks:

- Meter: BSIDE Digital Light Meter Lux Tester, 0.1-200,000 lux range, 0.1 lux resolution, +/-4% stated accuracy, about US$12.99.
- Product has max/min/average features.
- The data sheets say readings were recorded as maximum per flash.
- The COB keychain LED reference was used at a fixed 30 cm.
- Field date should be 4 December 2025.
- Flashes were observed and recorded manually; the low-distance signal is above the resolution floor, longer-distance values are near the floor.
- Photos are now available and should be formatted cleanly, not pasted casually.

Plan for manuscript:

- Add one concise paragraph in the field-measurement section:
  - BSIDE model and specs.
  - Approximate cost.
  - Fixed 30 cm COB reference.
  - Firefly flashes recorded as peak displayed readings/maximum per flash.
  - Typical firefly flash duration 200-300 ms, citing existing firefly flash reference.
  - Values at 3-5 cm are near the 0.1 lux resolution floor, so the 1-2 cm measurements carry the photon-count estimate.
- Do not over-explain the roughness of the field setup in the main text.
- Do not turn this into an apology. The paper already says the field measurement is one of four lines of evidence and an integrating sphere would be definitive.

Assessment:

- This closes Beth's questions directly.
- It is honest, but it does not destabilize the story.
- Keep the wording short. The field data are supporting evidence, not the whole paper.

---

### 3.6 Table 3: photons/flash next to lux data

What she flagged:

- "Converted to photon emission" is mentioned, but the results are not in Table 3.
- She specifically suggests putting photon counts in the same table as the lux data.

Plan:

- Add a `Photons/flash` column to Table 3.
- Use the same conversion framework already in the manuscript:
  - lux to photon rate,
  - 250 ms flash duration,
  - geometric correction factor.
- Keep values rounded to one significant digit or a range. Do not over-precision.
- Keep existing mean/SD values as-is. The 2 cm SD is a legitimate pooled estimate, not a mistake.

Assessment:

- This is one of the most important concrete changes. It is exactly what she asked for.
- Before editing, run a quick numeric consistency check against the existing calculations so the new table column matches the text and Figure 2. No new interpretation.

---

### 3.7 Duplicate integrating-sphere sentence

What she flagged:

- A sentence about the integrating sphere appears twice.

Plan:

- Delete the duplicate.

Assessment:

- Straightforward. Do it.

---

### 3.8 Historical reanalyses

What she flagged:

- "Using the same photometric framework" is too vague.
- She asks us to be specific about what we did for each reanalysis, possibly in supplementary material.

Plan:

- In the manuscript, add one or two explicit conversion sentences for each:
  - Harvey and Stevens: 45 millilambert surface brightness over about 1 mm^2 -> luminous flux -> photon flux -> photons/flash.
  - Goh et al.: reported lux/irradiance values -> same photometric conversion and geometric correction -> 10^10-10^11 photons/flash.
- Do not expand into a long derivation in the main text.
- If needed, include the detailed arithmetic in the supplementary PDF.

Assessment:

- This is exactly what she wants: enough specificity for a reader to follow, not an extended appendix in the main paper.

---

### 3.9 Structure: methods separated from results

What she flagged:

- The current "Experimental" then "Results" structure forces readers to remember methods before seeing the result.
- She wants one clearer story, likely one section per measurement/calculation category.

Plan:

Use the structure in `RESTRUCTURE_PLAN.md`, with one small refinement:

1. Introduction
2. Photometric units and conversions
3. Biochemical bound
4. Field lux-meter measurement
5. Reanalysis of Harvey and Stevens
6. Reanalysis of Goh et al.
7. Synthesis
8. Discussion

Assessment:

- This is exactly what she asked for.
- It is the biggest edit, but it is mostly moving paragraphs and headings.
- It should not alter the science. The response letter should say: "We reorganized the measurement and result sections so each line of evidence is presented with its conversion and conclusion."

Important guardrail:

- Do not use the restructuring as an excuse to rewrite the accepted paper from scratch.
- Keep the Introduction and Discussion mostly intact except for the editor's specific simplifications.

---

### 3.10 Flash duration and meter response

What she flagged:

- How is 250 ms known?
- Does the meter report peak or average?

Plan:

- Cite the existing firefly flash-duration reference for 200-300 ms.
- Say the data sheets recorded maximum readings per flash; the BSIDE meter has max/min functionality; values are treated as peak displayed illuminance readings for each observed flash.
- Acknowledge that sub-sample time structure is not resolved by the meter, which is why the field measurement is reported as an order-of-magnitude estimate and compared with independent bounds.

Assessment:

- This answers without opening a new instrumentation debate.
- Use "peak displayed reading" rather than overclaiming "true optical peak".

---

### 3.11 "Predominant", "consistent with", "cd", "point estimate"

What she flagged:

- Several word-level edits:
  - "predominant" -> "lower"
  - "consistent with" -> "overlaps with"
  - "cd" ambiguity
  - Figure caption says "point estimate" although the plot shows a range.

Plan:

- Apply exactly.
- Figure caption should say:
  - "Bar shows the Coblentz (1912) range, 1/400 to 1/50 candle."
- Quietly fix the Table 4 1/400-candle row to 3 x 10^12 photons/flash.

Assessment:

- These are exact editor asks. Do not fight them.

---

### 3.12 Figure 2 width

What she flagged:

- The graph should fit one column, 8.5 cm wide.

Plan:

- Set the plot width to 8.5 cm.
- Adjust tick labels if needed.
- Keep the same data and axes.

Assessment:

- Exact compliance.

---

### 3.13 Reference for visual photometry bias

What she flagged:

- "Observers tend to match peak rather than time-integrated intensity, inflating the estimate by 2-4" needs a reference.

Deep-search result:

- The relevant visual psychophysics is the Broca-Sulzer effect.
- Correct citation to add:

  Katz, M. S., "Brief flash brightness," Vision Research 4(7-8), 361-373 (1964), doi:10.1016/0042-6989(64)90009-4.

- This paper explicitly concerns the Broca-Sulzer effect and reports that briefer equal-luminance flashes can appear brighter under appropriate conditions.

Plan:

- Add `Katz1964` to `references.bib`.
- Replace the old phrase:
  - "observers tend to match peak rather than time-integrated intensity, inflating the estimate by a factor of 2-4"
- With softer, citable wording:
  - "the Broca-Sulzer effect, in which brief flashes can appear brighter than longer flashes of equal luminance, can plausibly bias a visual photometric match upward by a factor of order two"

Assessment:

- This is better than what we had.
- It preserves the idea but removes the unsupported 4x.
- Important correction: do not cite Stewart here; the verified reference is Katz 1964.

---

### 3.14 Persistence of error / repeated perceptual paragraph

What she flagged:

- "Never tested against contemporary data" is too strong.
- The perceptual amplification sentence repeats an earlier point.

Plan:

- Soften to:
  - "was rarely compared directly with contemporary absolute measurements"
  - or "did not routinely enter modern absolute photon-count comparisons"
- Delete the repeated perceptual amplification sentence.

Assessment:

- Exactly what she wants. The story remains intact and less combative.

---

### 3.15 Yunus authorship

What she flagged:

- Field measurements often qualify for authorship if the contributor also reviews and approves the manuscript.

Plan:

- Re-contacted Yunus.
- CC `naqiudeen.m.yunus@gmail.com` in relevant correspondence.
- If he agrees to read/approve and accept accountability:
  - add him as co-author,
  - add Author Contributions.
- If he declines or does not respond:
  - keep him in Acknowledgments,
  - explain briefly in the cover/response letter that authorship was offered but AIP authorship criteria require review/approval/accountability.

Assessment:

- This is the right handling. It is ethical and aligns with AIP policy.
- Do not add him as author without approval.

---

### 3.16 Supplementary material

What she flagged:

- "Could you include this as supplementary material? It seems there is not all that much."

Plan:

Do not upload `Test 1.pdf` or `Test Day 2.pdf` as the data. Instead make polished supplementary files:

1. `supplementary_data.tex` -> compiled `supplementary_data.pdf`
   - Title: "Supplementary Material: Field Lux-Meter Data and Setup"
   - Equipment table:
     - BSIDE meter specs
     - COB reference light
     - distance geometry
   - Figure S1:
     - two-panel photo figure using photos 2 and 3
     - panel (a): setup geometry with tape measure, container, meter
     - panel (b): fireflies in transparent container
   - Table S1:
     - clean per-flash data, grouped by distance/firefly
     - columns: distance, flash number, delta lux, notes if needed
   - Table S2:
     - summary statistics matching manuscript Table 3
   - Short note:
     - original field notes are held by the author; the supplementary table is a clean transcription.

2. `raw_lux_data.csv`
   - Clean machine-readable version.
   - Do not include rough PDF files in submission unless specifically requested later.

Assessment:

- This is exactly the right answer to Beth's supplementary-material request.
- It gives transparency without making the paper look messy.

---

## 4. Refs and bibliography assessment

Current reference state:

- The major reference audit was completed in the previous revision.
- The accepted peer-review round did not flag remaining reference problems.
- The only new reference needed for this final round is Katz 1964 for the Broca-Sulzer effect.

Add:

```bibtex
@article{Katz1964,
  author  = {Katz, Milton S.},
  title   = {Brief flash brightness},
  journal = {Vision Research},
  volume  = {4},
  number  = {7--8},
  pages   = {361--373},
  year    = {1964},
  doi     = {10.1016/0042-6989(64)90009-4}
}
```

Do not add weak web sources.
Do not cite the Amazon page; instrument details can be stated as manufacturer/product specifications from the meter listing/manual, no formal reference needed.

Response-letter wording:

- "We added a reference to the Broca-Sulzer effect and softened the claimed magnitude of this bias."

---

## 5. Submission package assessment

From the email, final upload should include:

- Compiled manuscript PDF as the manuscript file.
- TeX source as "Additional TeX File".
- Bib file or BBL, depending system request; safest is TeX + Bib + BBL if allowed.
- Supplementary material PDF.
- Clean CSV if accepted as supplemental data, or packaged with the supplementary material.
- Highlight image, square-ish, EPS/TIF/JPEG.
- Alt text file for figures and tables.
- Response/cover letter explaining changes, especially any suggestion not implemented.

Need to create:

- `main_final.tex` or equivalent final manuscript source.
- `main_final.pdf`
- `supplementary_data.tex`
- `supplementary_data.pdf`
- `raw_lux_data.csv` (polished)
- `alt_text.txt`
- `highlight_image.jpg` or `.tif`
- `response_to_editor.tex` or `.pdf`

Assessment:

- Yes, we should provide the polished data and photo supplement.
- No, we should not provide the rough notebook PDFs unless the editor asks.

---

## 6. What not to do

Do not:

- Rewrite the whole paper.
- Add new caveats that were not requested.
- Apologize for the field setup.
- Say the lux-meter data are weak in a way that undermines the paper.
- Change the headline photon range.
- Change Table 3 SDs.
- Mention "bad PDFs" or messy raw notes in the response letter.
- Over-explain why Yunus is or is not an author.
- Add uncited or weak references just to look comprehensive.
- Keep "2-4" unless we have a precise citation for that magnitude.

---

## 7. Final implementation checklist

### Manuscript

- Abstract: simplify and soften modern-literature claim.
- Introduction: replace "lacked a reliable answer" with "widely misreported".
- Chemistry paragraph: simplify jargon.
- Theoretical section: one equation; no arbitrary 10x photocyte scenario.
- Table 1 caption: move QY/species/pH variability there.
- Table 2: spell out units.
- Date: change to 4 December 2025.
- Field methods: add BSIDE meter, cost, specs, fixed 30 cm LED, peak displayed readings.
- Table 3: add photons/flash column; keep existing means/SDs.
- Delete duplicate integrating-sphere sentence.
- Reanalysis sections: specify the conversions.
- Structure: reorganize into one section per evidence line.
- Figure 2: one-column width, caption fixed.
- Discussion: add Katz/Broca-Sulzer citation; soften to order-two bias; soften "never tested"; delete repeated perceptual sentence.
- Acknowledgments/authorship: update once Yunus replies.
- Data availability: point to clean supplementary data and CSV.

### Supplement

- Make a polished LaTeX supplement.
- Include photos 2 and 3 as Figure S1.
- Include clean data tables, not the original PDFs.
- Include clean CSV as machine-readable data.
- Ensure the supplement table matches manuscript Table 3 treatment.

### References

- Add Katz 1964.
- Ensure it appears in bibliography.
- No Amazon reference.
- No weak web references.

### Response letter

- Short point-by-point to Beth's main themes.
- Mention that most suggestions were implemented.
- If Yunus is not author: one sentence explaining authorship criteria and outcome.
- If no setup photos beyond supplement: say photos are included in supplementary material.
- If any suggestion not implemented: only mention if needed; otherwise do not over-explain.

---

## 8. Final assessment

If implemented as above, this is exactly aligned with the editor's request:

- The paper becomes easier for AJP readers.
- The field measurement becomes more reproducible.
- The lux data and photon conversion are visible in the same place.
- The historical reanalyses are less hand-wavy.
- The visual-photometry bias has a real citation and a softer magnitude.
- The supplement is clean, professional, and transparent.
- We avoid a third round caused by preventable presentation issues.

The only remaining external dependency is Yunus's authorship approval. Everything else is ready to execute.
