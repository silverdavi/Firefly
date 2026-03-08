# AJP Revision Checklist

**MS #AJP26-AR-00142**  
**Deadline: April 17, 2026**

## Summary of Reviews

| Reviewer | Recommendation | Tone |
|----------|---------------|------|
| #1 | Major revisions | Critical but supportive |
| #2 | Minor revisions | Positive |
| #3 | Minor revisions | Enthusiastic |

**Overall**: Paper is publishable; R2 & R3 see strong pedagogical value. R1 raises valid technical points but some requests are beyond scope for AJP (e.g., 50-100 flash samples, integrating sphere).

---

## Priority Tasks

### HIGH PRIORITY (must address)

- [ ] **R1.1, R1.8**: Fix claim about "arbitrary units" → acknowledge quantum yield reporting
- [ ] **R1.3**: Add reference for "1/40 candle" claim
- [ ] **R1.5**: Find better references than MadSci forum (actual textbooks)
- [ ] **R1.7, R1.9**: Add luciferin as rate-limiting substrate to theoretical framework
- [ ] **R1.10**: Derive/explain keff = 0.01 s⁻¹ 
- [ ] **R1.16**: Add standard deviations to Table III
- [ ] **R1.18**: Derive geometric correction factor explicitly
- [ ] **R1.19**: Add paragraph on our measurement uncertainties
- [ ] **R2.2**: Reduce repetition between Abstract/Intro/Discussion

### MEDIUM PRIORITY (should address)

- [ ] **R1.2**: Add 1-2 sentences of bioluminescence context + cite recent reviews
- [ ] **R1.4**: Soften "misread" language (speculation → possibility)
- [ ] **R1.6**: Supplement Shimomura (2006) with recent reviews
- [ ] **R1.11**: Discuss QY variability (0.41-0.88 range)
- [ ] **R1.12**: Note biodiversity in photocyte count
- [ ] **R1.13, R1.14**: Discuss spectral width effects on conversion
- [ ] **R1.17**: Acknowledge species uncertainty
- [ ] **R2.1**: Acknowledge integrating sphere would be ideal

### LOW PRIORITY (acknowledge but may push back)

- [ ] **R1.15**: Integrating sphere - acknowledge limitation; impractical for field work
- [ ] **R1.16 (sample size)**: Acknowledge but note convergence of 4 independent methods

---

## New References to Add

### Suggested by R1:
1. https://chemistry-europe.onlinelibrary.wiley.com/doi/full/10.1002/cbic.202400106
2. https://pubs.acs.org/doi/full/10.1021/acs.chemrev.1c01047  
3. https://www.nature.com/articles/s41570-020-00238-1

### Need to find:
- Textbooks citing "1/40 candle" figure
- More reliable educational sources
- Recent luciferin kinetics papers

---

## Response Strategy

### Where to push back (politely):

1. **Complete rewrite of intro (R1.2)**: AJP is physics pedagogy journal, not bioluminescence journal. Our intro focuses on the physics problem.

2. **50-100 flashes with integrating sphere (R1.15-16)**: This would require returning to Malaysia with specialized equipment. We have four independent convergent methods; even with large uncertainty, all point to 10^10-10^11.

3. **Species identification (R1.17)**: Fair point, but note that different species (Malaysian Pteroptyx vs. American Photinus) all converge on similar values, suggesting the result is robust.

### Where to concede:

1. **Arbitrary units claim**: Overstated. Quantum yields are absolute, even if photon counts weren't reported.

2. **Luciferin limitation**: Valid biochemistry point. Strengthens our bound.

3. **Error bars**: Should have included them.

4. **Geometric correction derivation**: Fair request; we should show the math.

---

## Files in this folder

- `reviews.txt` - Full reviewer comments
- `response_to_reviewers.tex` - Response letter template (LaTeX)
- `main_revised.tex` - Manuscript for revision
- `REVISION_CHECKLIST.md` - This file

---

## Timeline

| Date | Task |
|------|------|
| Mar 6 | Reviews received |
| Mar 7-14 | Address high-priority items |
| Mar 15-21 | Address medium-priority items |
| Mar 22-28 | Finalize response letter |
| Apr 1-10 | Final polish, compile, proofread |
| Apr 17 | **DEADLINE** |
