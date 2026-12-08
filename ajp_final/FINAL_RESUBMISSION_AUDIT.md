# Final Resubmission Audit for AJP26-AR-00142R

This audit reconciles the editor's email, AJP formatting instructions, and the files in `UPLOAD_READY/`.

## 1. What AJP/Beth Asked For

From Beth's email:

- Upload the **compiled PDF as the manuscript file**.
- Upload the **TeX source** and any non-figure files needed to compile it, such as `.bib` files, labelled as "Additional TeX File."
- Upload a **response letter**.
- Upload supplementary material as individual recognized files when possible; zip only if the system does not recognize a file type.
- Upload a **Highlight Image** in EPS, TIF, or JPEG, roughly square.
- Upload an **alt text file** with 25-50 word descriptions for figures and tables.
- Re-add names, affiliations, and acknowledgments.
- Add Author Contributions only if there is more than one author.

From the AJP formatting page:

- Pages should be numbered.
- At conditional acceptance, include author names/affiliations and acknowledgments.
- If supplementary material is included, add a short **Supplementary Material** section in the manuscript after the main text and before acknowledgments.
- Include an Author Declarations section as appropriate.
- Tables should be numbered with Roman numerals.

## 2. What We Fixed After Audit

- Added a `Supplementary Material` section to `main_final.tex`.
- Added an `Author Declarations` section:
  - Conflict of Interest
  - Ethics Approval
  - Data Availability
- Changed table numbering to Roman numerals.
- Recompiled `main_final.pdf`; compile log has no warnings/errors.
- Cleaned `UPLOAD_READY/` so it contains no `.aux`, `.log`, `.out`, or `.blg` build clutter except the intentional `.bbl`.
- Removed unused setup photos from the upload supplement folder; only the two captioned photos remain.

## 3. Line Numbers

The manuscript currently keeps line numbers (`lineno`) in `main_final.pdf`.

Reason: this is still a resubmitted, conditionally accepted editorial revision with a response letter, and line numbers help the editor verify changes. AJP instructions require page numbers but do not prohibit line numbers. If AJP later asks for production files without line numbers, remove `\usepackage{lineno}` and `\linenumbers` from the TeX source and recompile.

Recommendation: **keep line numbers for this resubmission**.

## 4. Exact Files to Upload Individually

Do **not** upload only the zip if the system lets you upload individual files. Beth explicitly asked for individual files. Use `ajp_upload_ready.zip` only as a convenience/archive.

### Manuscript

Upload:

- `UPLOAD_READY/manuscript/main_final.pdf`
  - File type: Manuscript
- `UPLOAD_READY/manuscript/main_final.tex`
  - File type: Additional TeX File
- `UPLOAD_READY/manuscript/references_final.bib`
  - File type: Additional TeX File
- `UPLOAD_READY/manuscript/main_final.bbl`
  - File type: Additional TeX File, if the system accepts it

Rationale: Email asks for compiled PDF as manuscript, plus TeX and `.bib` files. The `.bbl` is extra insurance for production.

### Response

Upload:

- `UPLOAD_READY/response/response_to_editor.pdf`
  - File type: Response Letter

Copy/paste helper, not necessarily upload:

- `UPLOAD_READY/response/response_to_editor_copy_paste.html`

Cover note helper:

- `UPLOAD_READY/response/cover_note_copy_paste.html`

If using the cover note in an actual email and CC'ing Yunus, keep the Yunus sentence. If pasting only into PeerX and not CC'ing him, shorten that sentence.

### Supplementary Material

Upload:

- `UPLOAD_READY/supplementary/supplementary_data.pdf`
  - File type: Supplementary Material
- `UPLOAD_READY/supplementary/field_lux_main_data.csv`
  - File type: Supplementary Material / Data

Do not upload the rough original notebook PDFs unless Beth explicitly asks.

The two photos used in the supplement are embedded in `supplementary_data.pdf`. Upload the PNGs only if the system needs them to compile the supplementary TeX:

- `UPLOAD_READY/supplementary/photos/setup_02_geometry_30cm_baseline.png`
- `UPLOAD_READY/supplementary/photos/setup_03_fireflies_in_jar.png`

### Accessibility and Highlight Image

Upload:

- `UPLOAD_READY/accessibility/alt_text.txt`
  - File type: Alt Text
- `UPLOAD_READY/accessibility/highlight_image.jpg`
  - File type: Highlight Image

Check highlight image dimensions in the system preview; Beth asked for roughly square, height/width within 30%.

### Optional Visualizations

These are **not supplementary material**. Attach to the same email only if you want to offer them as optional visual assets:

- `UPLOAD_READY/optional_visualizations_NOT_SUPPLEMENTARY/scales_figure.pdf`
- `UPLOAD_READY/optional_visualizations_NOT_SUPPLEMENTARY/photometry_units.pdf`

Suggested wording:

> I am also attaching two optional standalone visualizations (not supplementary material): an illustration by Jessica DG Hayes and a photometry-units reference sheet. They are included only in case they are useful for an online feature, accessible visual summary, or editorial use.

## 5. Diff Version

Available:

- `UPLOAD_READY/optional_diff/main_latexdiff.pdf`

Recommendation: **do not upload unless requested**. It is visually busy and highlights more changes than the editor needs to inspect. The response letter is cleaner.

## 6. Things Not to Upload

- `ARCHIVE_WORKING_FILES/`
- `visual_assets/` directly
- `ajp_upload_with_optional_diff.zip` unless you decide to include the diff
- `Test 1.pdf` / `Test Day 2.pdf`
- `AJP26-AR-00142edited_1777418488_1.pdf`
- Build logs (`.aux`, `.log`, `.out`, `.blg`)

## 7. Final Status

- `main_final.pdf` compiles cleanly.
- `supplementary_data.pdf` compiles cleanly.
- `response_to_editor.pdf` compiles cleanly.
- Upload-ready folder has been cleaned.
- Optional visualizations are available in the upload-ready folder but clearly marked not supplementary.
- The only unresolved human-process item is Yunus. Since he has been contacted and may not respond, do not block submission on him. If he responds positively before final upload, update author list and add Author Contributions.
