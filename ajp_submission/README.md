# AJP Submission: How Bright Is a Firefly?

## Submission to the American Journal of Physics

This package contains the manuscript prepared for submission to the American Journal of Physics (AJP).

### Files

- `main.tex` - Complete manuscript with embedded bibliography (AJP requirement)
- `README.md` - This file

### Formatting Notes

The manuscript follows AJP's LaTeX formatting requirements:

1. **Document class**: Uses REVTeX 4-1 with `prb,preprint` options (AJP style)
2. **Anonymous review**: Author information and acknowledgments are commented out for initial submission
3. **Bibliography**: All references are embedded in `thebibliography` environment (AJP does not accept BibTeX files for production)
4. **Citation style**: Follows AJP format with article titles in quotes, page ranges with en-dashes, issue numbers in parentheses
5. **Figures**: TikZ-generated diagrams embedded directly

### Pre-submission Checklist

- [x] REVTeX 4-1 format with `prb,preprint` class
- [x] Author name/affiliation omitted for anonymous review
- [x] Acknowledgments commented out for anonymous review
- [x] Abstract included (required for regular articles)
- [x] All equations numbered
- [x] Tables use Roman numerals and `ruledtabular` environment
- [x] Figures referenced as "Fig." (abbreviated) except at sentence start
- [x] Author declarations section with Conflict of Interest and Data Availability
- [x] References in AJP format with titles and page ranges
- [x] References embedded (not using external .bib file)

### To Compile

```bash
pdflatex main.tex
pdflatex main.tex  # Run twice for references
```

### Post-Acceptance Steps

After conditional acceptance, uncomment:
1. Author name and affiliation (lines 17-19)
2. Acknowledgments section (lines ~350-356)
3. Add Author Contributions statement

### Word Count

The manuscript is approximately 3,500 words (excluding equations, tables, and figures), which is within AJP's recommended range of 4,000-6,000 words.

### Contact

Corresponding author information to be added after acceptance.
