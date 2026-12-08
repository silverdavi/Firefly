"""
Independent verification of every photometric/photon/biochemical conversion
in the final manuscript (final_R3) and the photometry_units supplement.

Everything is computed from first principles and then compared against the
numbers actually printed in the paper. No value from the paper is trusted;
each is recomputed.
"""

import math

# ----------------------------------------------------------------------
# Fundamental constants
# ----------------------------------------------------------------------
h = 6.62607015e-34      # J s
c = 2.99792458e8        # m/s
lam = 560e-9            # firefly peak emission, m
E_gamma = h * c / lam   # J per 560-nm photon

K_m = 683.0             # lm/W at 555 nm (photopic max)
V560 = 0.995            # V(560 nm), the value the paper uses

print("="*70)
print("STEP 0  Photon energy and the lumen -> photons/s bridge at 560 nm")
print("="*70)
print(f"E_gamma (560 nm)              = {E_gamma:.3e} J   (paper: 3.55e-19)")

# 1 lumen of 560-nm light -> radiant watts -> photons/s
W_per_lm = 1.0 / (K_m * V560)          # watts of 560-nm light per lumen
photons_per_s_per_lm = W_per_lm / E_gamma
print(f"1 lm of 560-nm light          = {W_per_lm:.3e} W")
print(f"1 lm  ->                        {photons_per_s_per_lm:.3e} photons/s")
print(f"1 lux (=1 lm/m^2) ->            {photons_per_s_per_lm:.3e} photons/s/m^2")
print(f"eq:luxconvert coefficient 1/(K_m*V*E_gamma) = {1/(K_m*V560*E_gamma):.3e}")
print()
print("  Supplement states the lux->photon-flux-density constant is 2.6e12.")
print(f"  Recomputed constant is {photons_per_s_per_lm:.3e}.")
print(f"  RATIO (correct / paper-supplement) = {photons_per_s_per_lm/2.6e12:.0f}x")
print()

# Sanity checks against textbook facts -------------------------------------
print("  Sanity checks:")
# green 1 mW laser at 532 nm
lam2 = 532e-9
V532 = 0.883
photons_laser = 1e-3 / (h*c/lam2)
lm_laser = 1e-3 * K_m * V532
print(f"   1 mW @532nm = {photons_laser:.2e} ph/s and {lm_laser:.3f} lm "
      f"-> {photons_laser/lm_laser:.2e} ph/s per lm (expect ~4e15)")
# full sunlight ~120000 lux
print(f"   120000 lux * (correct const) = {120000*photons_per_s_per_lm:.2e} "
      f"ph/s/m^2 (visible sunlight ~1e21, order OK)")
print(f"   120000 lux * 2.6e12          = {120000*2.6e12:.2e} "
      f"ph/s/m^2 (far too low)")
print()

def lux_to_Ngamma(E, r, t=0.25, fgeom=(0.08, 0.16), const=None):
    """Photons per flash from eq:luxconvert: 4 pi E r^2 /(K_m V E_gamma)."""
    if const is None:
        coeff = 1.0 / (K_m * V560 * E_gamma)
    else:
        coeff = const
    Ndot = 4*math.pi * E * r**2 * coeff
    return Ndot, (Ndot*t*fgeom[0], Ndot*t*fgeom[1])

# ----------------------------------------------------------------------
print("="*70)
print("STEP 1  Field lux-meter table (Table III) recomputed via eq:luxconvert")
print("="*70)
rows = [
    ("1 cm", 0.5, 0.01, "(3-7)e7"),
    ("2 cm", 0.5, 0.02, "(1-3)e8"),
    ("3 cm", 0.2, 0.03, "(1-2)e8"),
    ("4 cm", 0.2, 0.04, "(2-4)e8"),
    ("5 cm", 0.2, 0.05, "(3-7)e8"),
]
print(f"{'dist':5} {'maxlux':>6} {'r(m)':>5}  "
      f"{'CORRECT N/flash':>26}  {'paper prints':>10}")
for name, E, r, printed in rows:
    _, (lo, hi) = lux_to_Ngamma(E, r)
    _, (lo_w, hi_w) = lux_to_Ngamma(E, r, const=2.6e12)
    print(f"{name:5} {E:6.1f} {r:5.2f}  "
          f"[{lo:.1e}, {hi:.1e}]  {printed:>10}   "
          f"(with 2.6e12: [{lo_w:.1e},{hi_w:.1e}])")
print()

# ----------------------------------------------------------------------
print("="*70)
print("STEP 2  Coblentz candlepower -> photons/flash (isotropic, t=0.25 s)")
print("="*70)
for cp, label, printed in [(1/50, "1/50 candle", "3e14"),
                           (1/400, "1/400 candle", "3e13")]:
    flux_lm = 4*math.pi * cp          # isotropic: total lm from cd
    Nps = flux_lm * photons_per_s_per_lm
    Nflash = Nps * 0.25
    print(f"{label:14} = {cp:.4f} cd -> {flux_lm:.3e} lm -> "
          f"{Nflash:.2e} photons/flash   (paper: {printed})")
print()

# ----------------------------------------------------------------------
print("="*70)
print("STEP 3  Harvey & Stevens (1928) click-beetle luminance")
print("="*70)
lambert = 0.045
L = lambert * (1/math.pi) * 1e4        # cd/m^2
A = 1e-6                               # m^2
flux = L * A * math.pi                 # Lambertian
Nps = flux * photons_per_s_per_lm
print(f"0.045 lambert -> {L:.1f} cd/m^2 (paper 143), flux {flux:.2e} lm, "
      f"{Nps:.2e} ph/s, {Nps*0.25:.2e}/flash (paper ~6e11)")
print()

# ----------------------------------------------------------------------
print("="*70)
print("STEP 4  Biochemical bound (Table II)")
print("="*70)
cols = {
    "Min": (1e5, 1e6, 0.01, 0.41, 0.25),
    "Mid": (1e5, 1e6, 0.10, 0.48, 0.25),
    "Max": (1e5, 1e6, 1.00, 0.88, 1.00),
}
printed = {"Min": "1.0e8", "Mid": "1.2e9", "Max": "8.8e10"}
for k, (Nc, Ne, keff, phi, t) in cols.items():
    N = Nc*Ne*keff*phi*t
    print(f"{k}: {Nc:.0e} x {Ne:.0e} x {keff} x {phi} x {t} = "
          f"{N:.2e}   (paper: {printed[k]})")
print()

# ----------------------------------------------------------------------
print("="*70)
print("STEP 5  Normalized luminous efficacy of firefly emission (radiant basis)")
print("="*70)
print(f"K(560) = 683 * V(560) = {K_m*V560:.1f} lm/W")
print(f"K(560)/683 = {V560:.3f}   -> firefly radiant-basis efficiency ~ {V560:.2f}")
print("  (NOT 0.06-0.09; that low value is chemical-input efficiency.)")
