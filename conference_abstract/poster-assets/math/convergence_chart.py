"""
Firefly convergence chart — compact horizontal layout for the poster.
Run:  uv run --python 3.13 --with matplotlib --with seaborn python3 convergence_chart.py
Out:  convergence_chart.png  (transparent, 9.2" × 2.4" @ 400 dpi)
"""

from pathlib import Path
import matplotlib as mpl
import matplotlib.pyplot as plt
import matplotlib.font_manager as fm
import seaborn as sns

HERE = Path(__file__).parent
FONT_DIR = HERE / "fonts"
OUT = HERE.parent / "images" / "09_convergence_chart.png"

# ── Register Aleo variable font ───────────────────────────────────────────
for ttf in FONT_DIR.glob("*.ttf"):
    fm.fontManager.addfont(str(ttf))

# ── Poster palette ────────────────────────────────────────────────────────
NAVY       = "#13326E"
AMBER      = "#E6A028"
AMBER_DARK = "#B87D16"
CHARCOAL   = "#2D2D32"
GREY       = "#5C5C62"
PAPER_WARM = "#F3EDDD"
RULE       = "#D8D1C2"
CRIMSON    = "#B32D2D"

# ── Global style ──────────────────────────────────────────────────────────
sns.set_theme(style="ticks")
mpl.rcParams.update({
    "font.family"       : "Source Serif 4",
    "font.size"         : 14,
    "axes.edgecolor"    : CHARCOAL,
    "axes.linewidth"    : 0.8,
    "axes.labelcolor"   : CHARCOAL,
    "axes.titlecolor"   : NAVY,
    "xtick.color"       : GREY,
    "ytick.color"       : CHARCOAL,
    "text.color"        : CHARCOAL,
    "xtick.labelsize"   : 13,
    "ytick.labelsize"   : 14,
    "figure.facecolor"  : "none",
    "axes.facecolor"    : "none",
    "savefig.facecolor" : "none",
    "savefig.edgecolor" : "none",
})

# ── Data ──────────────────────────────────────────────────────────────────
# (label, sublabel, lo, hi, kind)  kind: "prev" (previous work) or "ours"
rows = [
    ("Coblentz 1912",               "1/50 – 1/400 candle",  3e12, 3e13, "prev"),
    ("Harvey & Stevens 1928",       "our re-analysis",      3e11, 1e12, "prev"),
    ("Goh et al. 2022",             "our re-analysis",      1e10, 1e11, "prev"),
    ("Biochemical bound",           "first-principles",     1e8,  4e10, "ours"),
    ("Lux-metry  ·  Malaysia 2025", "this work",            1e10, 4e11, "ours"),
]

PREV_FILL  = NAVY
OURS_FILL  = AMBER
OURS_EDGE  = AMBER_DARK
BAR_HEIGHT = 0.40          # all bars identical thickness

# ── Figure ────────────────────────────────────────────────────────────────
fig, ax = plt.subplots(figsize=(9.6, 3.0), dpi=600)

X_MIN, X_MAX = 1e7, 1e15
ax.set_xscale("log")
ax.set_xlim(X_MIN, X_MAX)
ax.set_ylim(-0.9, len(rows) - 0.5)
ax.invert_yaxis()

# convergence band
ax.axvspan(1e10, 1e11, color=AMBER, alpha=0.10, lw=0)

# Major ticks at 10^8, 10^10, 10^12, 10^14
ax.set_xticks([1e8, 1e10, 1e12, 1e14])
ax.set_xticklabels([r"$10^{8}$", r"$10^{10}$", r"$10^{12}$", r"$10^{14}$"])
ax.xaxis.set_minor_locator(mpl.ticker.NullLocator())

# light vertical grid
ax.grid(axis="x", which="major", color=RULE, lw=0.6, zorder=0)

# ── Draw bars (all same thickness; outlined when "ours") ─────────────────
from matplotlib.patches import FancyBboxPatch, Rectangle

for i, (label, sub, lo, hi, kind) in enumerate(rows):
    if kind == "ours":
        fill, edge, lw = OURS_FILL, OURS_EDGE, 1.6
        ax.axhspan(i - 0.47, i + 0.47, color=AMBER, alpha=0.06, lw=0)
    else:
        fill, edge, lw = PREV_FILL, PREV_FILL, 0.0

    # rectangle with rounded caps
    rect = Rectangle(
        (lo, i - BAR_HEIGHT / 2),
        hi - lo,
        BAR_HEIGHT,
        facecolor=fill,
        edgecolor=edge,
        linewidth=lw,
        joinstyle="round",
        capstyle="round",
        zorder=3,
    )
    ax.add_patch(rect)

# ── Y-tick labels: two-line (method | sub) ────────────────────────────────
ax.set_yticks(range(len(rows)))
ylabels = []
for label, sub, *_ in rows:
    ylabels.append(label)
ax.set_yticklabels(ylabels, fontsize=14)

# binary label colouring: ours = amber bold, previous = charcoal
for tick, (_, _, _, _, kind) in zip(ax.get_yticklabels(), rows):
    if kind == "ours":
        tick.set_color(AMBER_DARK)
        tick.set_fontweight("bold")
    else:
        tick.set_color(CHARCOAL)

# italic grey sub-label just below each main label
for i, (_, sub, *_rest) in enumerate(rows):
    ax.annotate(
        sub,
        xy=(0, i), xycoords=("axes fraction", "data"),
        xytext=(-8, -18), textcoords="offset points",
        ha="right", va="center",
        fontsize=11, color=GREY, style="italic",
        annotation_clip=False,
    )

# ── Labels ────────────────────────────────────────────────────────────────
ax.set_xlabel("Photons per flash  (log scale)", fontsize=13, color=CHARCOAL, labelpad=8)
ax.tick_params(axis="x", length=4, pad=4)
ax.tick_params(axis="y", length=0, pad=10)

# ── "CORRECTED RANGE" label on the band ───────────────────────────────────
ax.text(3.2e10, -0.6, "C O R R E C T E D   R A N G E",
        fontsize=11, fontweight="bold", color=AMBER_DARK,
        ha="center", va="bottom")

# Spines
for spine in ("top", "right"):
    ax.spines[spine].set_visible(False)
ax.spines["left"].set_color(RULE)
ax.spines["bottom"].set_color(RULE)

plt.tight_layout(pad=0.2)
fig.savefig(OUT, dpi=600, transparent=True, bbox_inches="tight", pad_inches=0.1)
print(f"wrote {OUT}")
