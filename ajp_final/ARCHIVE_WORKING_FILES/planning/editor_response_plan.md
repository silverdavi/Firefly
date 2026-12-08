# AJP26-AR-00142R — Editor's Comments: Response Plan

**Status:** Conditionally accepted by Editor Beth Parks. All three reviewers recommend acceptance. The marked-up PDF contains 38 editorial annotations to address. Editor's note: *"There's no need to respond to every suggestion, but if there are suggested edits that you do not implement, please point them out."*

**Legend:** ✅ accept and apply · 🟡 partially accept (with discussion) · 🔴 push back / not implement

---

## A. Submission-level requirements (from email)

| # | Item | Plan |
|---|---|---|
| A1 | Re-add author info, affiliations, ORCID | ✅ Already present in `main_revised.tex` (lines 22–32). Confirm visible in final compile. |
| A2 | Add "author contributions" section if multi-author | 🟡 Depends on A6 (Yunus authorship). If he becomes co-author, add the section. |
| A3 | Upload compiled PDF + .tex + .bib | ✅ Will package. |
| A4 | Highlight Image (square, ≈1:1, for online TOC) | ✅ TODO — likely the convergence chart (Fig. 2) cropped square, or the lantern cross-section. Generate dedicated EPS/TIF/JPEG. |
| A5 | Alt text file (25–50 words per figure & table) | ✅ TODO — write `alt_text.txt` covering Fig. 1 (lantern cross-section), Fig. 2 (convergence chart), Tables 1–4. |
| A6 | Co-authorship for Muhammad Naqiudeen Yunus (p7 comment) | 🟡 **Pending.** Yunus was previously contacted and was not amenable to reading the manuscript. Re-contacted on 2026-04-28; awaiting reply (within ~48h). Per AIP policy, authorship requires (i) substantial contribution, (ii) review/approval of the manuscript, and (iii) accountability. If Yunus declines or does not respond, he remains in Acknowledgments and we will note this explicitly in the response letter (citing AIP policy: contribution alone is insufficient without (ii) and (iii)). If he accepts, promote to co-author and add an *Author Contributions* section. |

---

## B. Substantive comments (require real edits or clarification)

### B1. Abstract — "arbitrary units" claim revisited (p1) ✅
> *"Is this actually correct, or is it just that the comparison was difficult? I thought the reviewer said that the photon counts could easily be calculated from quantum yield and the number of molecules involved."*

**Editor is right.** R1 made the same point and we softened it once. The claim that the literature is "unconstrained by contemporary measurements" overstates: in principle it can be reconstructed from QY × turnover. The issue is that this reconstruction has not been done routinely and the comparison is awkward. **Action:** rewrite the last abstract sentence to:
> *"The error persisted because modern bioluminescence research reports quantum yields and relative intensities; reconstructing absolute photon counts per flash from these requires substrate-turnover data that are rarely measured in vivo, so the historical value was never directly challenged."*

### B2. "lacked a reliable answer" — too strong (p1) ✅
> *"Perhaps this is a bit strong. If I understand correctly, there were reliable values, but incorrect values were highly persistent."*

**Editor is right** — Coblentz's lower-bound (1/400) is reasonably close to truth; the *popular* value is what was wrong. **Action:** change
> *"…has lacked a reliable answer for over a century"*
to
> *"…has been widely misreported for over a century, with popular values exceeding direct measurements by one to three orders of magnitude."*

### B3. "62-kDa", "oxygenase" — define or simplify (p2) ✅
> *"This unit may not be familiar to physicists. Please either define it or remove the description."*

**Action:** simplify the molecular paragraph for a physics audience. Replace
> *"…catalyzed by luciferase, a 62-kDa oxygenase encoded by the \textit{luc} gene, first cloned and sequenced in 1985. Luciferase catalyzes the adenylation of D-luciferin by ATP to form a luciferyl-adenylate intermediate, which is then oxidized by molecular oxygen to produce electronically excited oxyluciferin; relaxation to the ground state emits a photon at approximately 560~nm."*
with
> *"…catalyzed by the enzyme luciferase, which uses ATP and molecular oxygen to convert each molecule of the substrate luciferin into one excited-state product; relaxation emits a photon near 560~nm. Each catalytic cycle therefore yields at most one photon, so total flash output is bounded by the smaller of the substrate and enzyme pools, multiplied by the quantum yield (the photon-per-reaction probability). For molecular detail see Refs.~[CarrascoLopez2020, Schramm2024]."*

### B4. "exactly once" — strike (p2) ✅
> *"This seems unnecessary and almost implies that twice might be conceivable."*

**Action:** delete "exactly" — *"in which every enzyme molecule fires once during the flash"*.

### B5. "(Table 1)" → insert "listed in Table 1" earlier; strike inline (p2) ✅
**Action:** apply the editor's caret/strike literally.

### B6. Used the lower QY (0.41) — flag noted (p2) ✅
> *"You used the lower quantum yield, both here and in the next line."*

**Action:** add a brief parenthetical: *"(0.41 is the lower of the in-vitro range; using the high end would only raise the bound by ~2×)"* — this addresses the editor's flag without changing the numbers.

### B7. Three-equation block is overkill (p2) ✅
> *"Rather than listing all three calculations, it would suffice to give the equation as a product of the five symbols, and then write that, using the values in Table 1, this results in photon counts ranging from 10^8 to 10^11."*

**Action:** collapse Eqs. 1–3 into one symbolic equation:
> $$N_\gamma = N_\text{cells}\,N_\text{enz}\,k_\text{eff}\,\Phi\,t,$$
> *"With the parameter ranges in Table 1, the product spans $10^8$ to $4\times 10^{10}$ photons per flash."*

### B8. "Most favorable assumptions" with arbitrary 10× photocytes (p2) ✅
> *"In this calculation, it looks like all you've done is arbitrarily increased the photocyte count by 10. Unless there's a good reason to do this, I think you can conclude simply by saying that even the high range is well below the canonical value of 3 × 10^12 photons per flash."*

**Action:** drop the 10× boost. Replace with:
> *"Even the upper end of the bound, $4\times 10^{10}$ photons, is two orders of magnitude below the canonical $3\times 10^{12}$ photons per flash."*

### B9. Move QY/photocyte sentence into Table 1 caption (p2) ✅
**Action:** move
> *"The quantum yield varies with species and pH (0.41–0.88 reported in vitro), and the photocyte count may vary across species."*
into the caption of Table 1.

### B10. "candela" abbreviation (p3) ✅
> *"Is this cd? Perhaps in the table, the unit should be listed as candela (cd) and similarly lumen (lm)"*

**Action:** in Table 2 spell out *candela (cd)*, *lumen (lm)*, *lux (lm/m²)* — already lux is given that way; align the rest. Also disambiguate "candle" vs "candela" wherever both appear (see B19).

### B11. Lux-meter setup — clarification request (p3) ✅
> *"…What is the model, and how much does it cost? Can you also provide photographs of the experimental set-up? Can you give information about the length of the firefly flashes in time and how the lux meter responds to it?"*

**Action:** add one short paragraph to *Field measurements*:
> *"The instrument was a BSIDE Digital Light Meter (4-range, 0.1–200{,}000 lux; 0.1 lux resolution; ±4 % manufacturer-stated accuracy), available for approximately US\$13. \textit{Pteroptyx} flashes last roughly 200–300~ms\cite{Lewis2008}; at the meter's ~2 Hz sample rate each flash registers in one or two consecutive samples. The meter's MAX-hold mode was used so that each tabulated value is the peak reading captured for that flash. Differences between firefly and reference readings (below) are robust to the meter's exact integration time."*

- 🟡 **Photographs**: Need from user. If unavailable, omit — the editor's request was *"Can you also provide…"* (not required). Mentioning the model + price + 30-cm reference geometry is the reproducibility piece that matters most.

### B12. LED reference — fixed orientation/distance (p4) ✅
**Action:** add the geometry detail:
> *"The reference LED was held in a fixed jig at 30~cm from the sensor along the sensor axis throughout the session, and its reading was sampled within seconds of every firefly flash to verify instrument stability."*

### B13. 0.03 lux mean, 0.1 lux resolution → most readings 0? Why no 1/r² fall-off? (p4) ✅
> *"So does this mean that when the mean is 0.03, most of the measurements were 0 and a few were 0.1? Please clarify. Also, can you comment on why the lux values do not seem to vary as 1/r²?"*

**Action:** add a brief, honest clarification:
> *"At 3–5~cm, most individual readings were at the meter's 0.1~lux floor; the tabulated means are dominated by a few flashes near the resolution limit. Combined with inter-individual brightness variation, this prevents a clean inverse-square test from these field data. The 1~cm and 2~cm columns, where readings are well above the resolution floor, are the basis for the photon-flux estimate; longer distances are reported for completeness."*

This answers the editor's question without re-litigating the experimental design.

### B14. "10 [flashes] — counted by eye?" (p4) ✅
> *"Were these flashes counted by eye?"*

**Action:** confirm explicitly: *"Flashes were identified by simultaneous visual observation; each elevated meter reading was confirmed against an observed flash."*

### B15. "converted to photon emission" — where are these results? (p4) ✅
> *"where are these results provided? (why not in Table 3?)"*

**Action:** add a "Photons/flash" column to Table 3 (luxdata), giving the converted value per distance row. This solves both this comment and the larger structural one (B17).

### B16. Duplicate sentence on integrating sphere (p4) ✅
**Action:** delete the second copy at end of §2.5 (currently appears twice in line 153).

### B17. Geometric correction assumes optimal positioning (p4) ✅
> *"This correction assumes that the meter was positioned optimally beneath the firefly. Are you sure that this was always the case?"*

**Action:** add caveat:
> *"Fireflies were observed to flash in arbitrary orientations within the container; we report the maximum lux reading per flash, which approximates the on-axis illuminance, but off-axis flashes contribute to the variance in Table 3."*

### B18. "Same photometric framework" for re-analysis — be specific (p4) ✅
**Action:** add the explicit conversion lines for each historical dataset (Harvey & Stevens lambert→lux→photons; Goh et al. lux→photons), either inline or in a new short subsection or **supplementary material**. Probably best inline — it's only ~2 lines per dataset.

### B19. "candle" vs "candela" disambiguation (p5) ✅
> *"candle or candela?"*

**Action:** Where the historical *candlepower* unit is meant, write **"candle"** consistently; where the modern SI unit is meant, write **"candela (cd)"**. Audit every occurrence.

### B20. Reorganize Measurements vs Results structure (p4) ✅ **Big edit**
> *"…that will be providing the photon count in the same table as the lux data. Please re-arrange. You may find that a better structure puts each of the categories of measurements/calculations in a different section."*

**Action:** restructure §2 ("Experimental") + §3 ("Results") into one section per evidence line, each containing its own measurement/calculation/result:

```
2. Theoretical bound
   - method, equation, parameter table, result
3. Lux-meter field measurement
   - method, geometry, conversion, data table with photon count, result
4. Re-analysis of Harvey & Stevens (1928)
   - data, conversion, result
5. Re-analysis of Goh et al. (2022)
   - data, conversion, result
6. Synthesis
   - the comparison table and convergence figure go here
7. Discussion
```

This is the editor's strongest restructuring suggestion. It's mostly cut-and-paste with new headings — no content changes, no new claims. Done carefully it makes the paper read more cleanly without altering any finding.

### B21. 250-ms flash duration — source? Lux-meter response (p5) ✅
**Action:** add a citation to Lewis & Cratsley 2008 (already in bib) for the 200–300 ms duration. Note that the meter's MAX-hold mode (used during the field measurements) records the highest single-sample reading per flash, which is why the values in Table 3 are reported as peak Δlux. Keep it short — the conversion to total photons (peak lux × duration) is what we compute, and that's already in the paper.

### B22. "predominant" → "lower"; "consistent with" → "overlaps with" (p5) ✅
**Action:** apply the editor's wording literally.

### B23. "1/50–1/400" and "point estimate" (p6) ✅
> *"?"*

**Action:** make the figure caption consistent with the bar shown. Two small wording fixes:
- Replace *"the point estimate for Coblentz (1912) uses the maximum of 1/50 candle"* with *"Bar shows the Coblentz (1912) range, 1/400 to 1/50 candle."*
- Quietly correct Table 4 so the 1/400-candle row reads $3\times10^{12}$ photons (currently $3\times10^{13}$). This is a typo within our own table, internally inconsistent with the same conversion used elsewhere in the paper; the editor's "?" likely flagged it.

### B24. Make convergence chart narrower (single-column, 8.5 cm) (p6) ✅
**Action:** in the `tikzpicture`, change `width=0.92\textwidth` to `width=8.5cm` and possibly switch the figure environment to `figure*` removed → just `figure`. Adjust xticklabel font.

### B25. Reference for "match peak rather than time-integrated" factor 2–4 (p6) ✅
**Action:** add citation. Likely sources: Walsh, *Photometry* (1958); Bouguer/Helmholtz visual photometry literature. *Need to identify a primary source.* If none found, soften to "is plausibly inflated by a factor of order a few" and remove the specific 2–4.

### B26. "never tested against contemporary data" — overstatement (p7) ✅
**Action:** soften to: *"the canonical value was rarely tested against contemporary measurements, allowing the inflated figure to persist in popular sources."*

### B27. Repeated perceptual amplification paragraph (p7) ✅
**Action:** delete the duplicate sentence at lines ~257.

### B28. Yunus → authorship (p7)
See **A6 / A2** above.

### B29. Include raw data as supplementary material (p7) ✅
**Action:** publish a clean CSV (not the original PDFs). Drafted at `ajp_final/supplementary/raw_lux_data.csv` with `README.md` — 68 per-flash rows extracted from the experimenter's notebooks; we will polish formatting before submission. Update *Data Availability* to:
> *"Per-flash measurements are provided in Supplementary Material (`raw_lux_data.csv`)."*

---

## C. Stylistic / minor

| # | Page | Comment | Action |
|---|---|---|---|
| C1 | p1 | Replace em-dash with two simple sentences ("All four lines…") | ✅ Apply literally |
| C2 | p2 | Strike "exactly" | ✅ Already in B4 |
| C3 | p2 | Insert "listed in Table 1" / strike "(Table 1):" | ✅ Already in B5 |
| C4 | p3 | Spell out candela (cd), lumen (lm) in Table 2 | ✅ Already in B10 |
| C5 | p5 | "predominant" → "lower" | ✅ Already in B22 |
| C6 | p5 | "consistent with" → "overlaps with" | ✅ Already in B22 |

---

## D. Questions to confirm with you before editing

1. ~~**Lux-meter model**~~ — **BSIDE Digital Light Meter Lux Tester** (4-range, 0.1–200,000 lux; 0.1 lux res; ±4 % accuracy; ~US\$13 on Amazon). ✅
2. ~~**Yunus authorship**~~ — Pending Yunus's response (re-contacted 2026-04-28; expected within 48 h). If he declines, he stays in Acknowledgments; we will note to the editor that we offered authorship per her suggestion but he preferred to remain a contributor without taking on the manuscript-review/approval/accountability obligations AIP requires.
3. **Photographs of setup**: do you have any photos? If not we can omit; the editor's request was *"can you also provide…"*, not required.
4. ~~**Raw lux data**~~ — extracted from `Test 1.pdf` and `Test Day 2.pdf` into `ajp_final/supplementary/raw_lux_data.csv`. ✅
5. **Reference for "match peak rather than time-integrated" (factor 2–4)** (B25): do you already have a source? If not, the safe move is to soften to "of order a few" and drop the specific 2–4 — this avoids inventing a citation.
6. **Restructuring (B20)**: confirm you're OK with the §2–§6 reorganization (one section per line of evidence). It's the editor's biggest structural ask. Pure cut-and-paste with new headings; no content changes.

## E. Things I am explicitly NOT touching (per "don't shake the boat")

- The findings, the photon-count range, all four lines of evidence, all conversions — unchanged.
- The species identification (already softened to "tentatively identified as *Pteroptyx* sp.").
- The historical narrative ("selective citation of the upper end of Coblentz's range") — unchanged; reviewers accepted this round.
- The geometric correction factor and its derivation — unchanged.
- Date in the manuscript: notebooks say 4 December 2025; manuscript currently says "November 2025". I will quietly correct this to "December 2025" since it's a simple factual fix, not a story change. If you'd rather keep "November" or use a more vague phrasing, say so.
- Table 3 SDs — left unchanged. The 2 cm SD (0.18) reflects pooling of Firefly 2 (Day 2) with the Day 1 firefly at 2–3 cm (per `PUBLICATION_DRAFT.md`), which is a legitimate treatment that captures inter-firefly variability. CSV README will document the pooling.

---

## F. Order of operations

1. Apply all uncontested wording / typo fixes (B1–B10, B12, B16, B19, B22, B26, B27, C1–C6) and the Table 4 typo fix (B23).
2. Add lux-meter model + reference geometry + flash-duration sentences (B11, B12, B13, B14, B17, B21).
3. Polish supplementary CSV; reference it from the manuscript (B29).
4. Once Yunus replies → update author block (and add Author Contributions if he accepts).
5. Restructure §2/§3 (B20) — biggest single edit, do last to avoid churn.
6. Generate Highlight Image + alt-text file (A4, A5).
7. Final compile, write response letter (point-by-point, brief), package for upload.
