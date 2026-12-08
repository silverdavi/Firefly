#!/usr/bin/env python3
"""Extract all annotations (comments, highlights, notes) from a PDF using PyMuPDF."""
import fitz
import sys

pdf_path = sys.argv[1] if len(sys.argv) > 1 else "AJP26-AR-00142edited_1777418488_1.pdf"
doc = fitz.open(pdf_path)

out_lines = []
total = 0

for pno, page in enumerate(doc, start=1):
    annots = list(page.annots() or [])
    if not annots:
        continue
    page_text = page.get_text("text")
    for a in annots:
        total += 1
        info = a.info or {}
        atype = a.type[1] if a.type else "?"
        rect = a.rect
        # Get the underlying text covered by the annotation (for highlights/underlines)
        underlying = ""
        try:
            quads = a.vertices
            if quads and atype in ("Highlight", "Underline", "Squiggly", "StrikeOut"):
                # vertices are groups of 4 points per quad
                spans = []
                for i in range(0, len(quads), 4):
                    qpts = quads[i:i+4]
                    if len(qpts) == 4:
                        xs = [p[0] for p in qpts]
                        ys = [p[1] for p in qpts]
                        r = fitz.Rect(min(xs), min(ys), max(xs), max(ys))
                        spans.append(page.get_textbox(r))
                underlying = " ".join(s.strip() for s in spans if s.strip())
            else:
                underlying = page.get_textbox(rect).strip()
        except Exception as e:
            underlying = f"(err: {e})"

        contents = (info.get("content") or "").strip()
        author = info.get("title", "")
        subj = info.get("subject", "")

        out_lines.append(f"## p{pno} — [{atype}] by {author}")
        if subj:
            out_lines.append(f"*Subject:* {subj}")
        if underlying:
            out_lines.append(f"**Selected text:** {underlying}")
        if contents:
            out_lines.append(f"**Comment:** {contents}")
        out_lines.append("")

print(f"Total annotations: {total}\n")
print("\n".join(out_lines))
