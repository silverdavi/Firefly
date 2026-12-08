# Restructure Plan for §2 (Experimental) and §3 (Results)

## What the editor asked

> *"The structure of separating measurements from results is frequently not optimal. It asks readers to remember all the details from many separate measurement types before the final analysis is performed and presented. Instead, give your results in the way that tells the clearest story to readers. In this case, that will be providing the photon count in the same table as the lux data. Please re-arrange. You may find that a better structure puts each of the categories of measurements/calculations in a different section."*

Translation: each *line of evidence* should be a self-contained section that walks the reader from method → measurement → conversion → photon count, instead of dumping all four methods first and all four results second. The final synthesis (the convergence figure and the comparison table) is what stays at the end.

## Current structure

```
1. Introduction
2. Experimental
   2.1 Theoretical framework         ← method + parameter table + 3 equations
   2.2 Photometric units              ← background
   2.3 Field measurements             ← method + Table 3 (lux only)
   2.4 Photometric conversion         ← geometry + lantern figure
   2.5 Reanalysis of published data   ← brief description only
3. Results                            ← all four photon counts collected together
                                        + Table 4 (comparison) + Fig. 2 (convergence)
4. Discussion
```

The reader has to read all of §2, then jump back mentally to §3 to attach numbers to methods.

## Proposed structure

```
1. Introduction
2. Photometric units and conversions   ← shared background, used by §3–§6
3. Theoretical bound from biochemistry
   3.1 Method: enzyme × turnover × QY × duration
   3.2 Result: 10^8 – 4×10^10 photons/flash
   (Table 1 = parameters; the symbolic equation; the result paragraph)
4. Field lux-meter measurement
   4.1 Setup (BSIDE meter, COB reference at 30 cm, jar geometry)
   4.2 Lantern emission geometry (lantern figure, f_geom derivation)
   4.3 Conversion (the lux→photons formula)
   4.4 Result: Table 3 with NEW "Photons/flash" column added
       → 10^10 – 4×10^11 photons/flash
5. Re-analysis of Harvey & Stevens (1928)
   5.1 Their reported value (45 mL surface brightness)
   5.2 Conversion (one short equation chain)
   5.3 Result: ~6×10^11 photons/flash
6. Re-analysis of Goh et al. (2022)
   6.1 Their reported values (1–14 lux, fiber spectrometry)
   6.2 Conversion (one short equation chain)
   6.3 Result: 10^10 – 10^11 photons/flash
7. Synthesis
   7.1 Convergence: all four estimates → 10^10 – 10^11 photons/flash
   7.2 Table 4 (comparison) and Fig. 2 (convergence chart)
8. Discussion
   (unchanged — error 1, error 2, persistence, our own uncertainties)
9. Acknowledgments / Data availability / References
```

## What changes content-wise

**Nothing.** No claim, no number, no figure, no citation is added or removed. The only mechanical changes are:

1. Promote the four `\subsection` headings inside current §2 to top-level `\section`s.
2. Move the "Photometric units" subsection (current §2.2) to its own §2 since it's used by all four downstream sections.
3. Add a **"Photons/flash"** column to Table 3 (already item B15 in the editor response plan — the editor explicitly asked for this).
4. Move the photon-flux statements for the historical/Goh re-analyses out of §3 (Results) and into the bottom of §5 and §6 respectively.
5. Move the Coblentz comparison table (Table 4) and convergence chart (Fig. 2) into a new short §7 (Synthesis).
6. The Discussion section is unchanged.

## What this fixes (editor comments addressed by this restructure)

- **B15** ("converted to photon emission — where are these results provided?") → answered by Table 3's new Photons/flash column.
- **B17** ("structure of separating measurements from results is frequently not optimal") → directly.
- **B18** ("be specific about what you have done for each of these [historical re-analyses]") → answered by giving each re-analysis its own short section with its own conversion shown.

## What this does NOT change

- All findings, photon ranges, and conclusions.
- The historical narrative in the Introduction.
- The Discussion structure (Error 1, Error 2, persistence, our own uncertainties).
- The species identification, geometric correction, biochemical bound parameters, references — all untouched.

## Estimated effort

Mostly cut-and-paste with new section headings. Roughly:
- ~5 minutes of LaTeX restructuring
- ~10 minutes adding the Photons/flash column to Table 3 and the short conversion paragraphs in §§5–6
- One compile pass to verify

## Confirmation needed

If the above looks right, I'll proceed with this exact structure. If you want adjustments — e.g. keep §§5 and 6 merged into a single "Re-analysis of historical data" section, or leave Photometric Units inside §3 — say so before I start.
