# Numerical Grounds Check Before Final Manuscript

This is the one issue that should be resolved before generating the final manuscript. It is not an editorial preference.

## 1. Field lux-meter conversion

The manuscript currently states:

> "For the strongest flashes (0.5 lux at 1 cm), the isotropic calculation yields approximately 10^13 photons/s. Applying the geometric correction and integrating over 250 ms gives 10^10--4 x 10^11 photons per flash."

Using the formula in the manuscript,

```
Ndot = 4 pi E r^2 x (2.6 x 10^12 photons s^-1 m^-2 per lux)
```

with `E = 0.5 lux` and `r = 1 cm = 0.01 m`:

```
Ndot_iso = 4 pi x 0.5 x (0.01)^2 x 2.6e12
         = 1.6e9 photons/s

N_iso,flash = 1.6e9 x 0.25
            = 4.1e8 photons/flash

N_geom,flash = N_iso,flash x (0.08--0.16)
             = 3.3e7--6.5e7 photons/flash
```

So the field measurement is closer to `10^8` photons/flash than `10^10--10^11`, if the SI formula and 1 cm distance are used literally.

The current `10^13 photons/s` line is obtained if `r = 1` is used instead of `r = 0.01 m`, i.e. treating centimeters as meters in the `r^2` term.

## 2. Historical candle conversion

Using the same 560 nm conversion and 250 ms flash:

| Candle value | cd | photons/flash |
|---:|---:|---:|
| 1/50 candle | 0.020 | 2.6 x 10^14 |
| 1/400 candle | 0.0025 | 3.3 x 10^13 |
| 1/40 candle | 0.025 | 3.3 x 10^14 |

So:

- `1/50` to `1/400` candle implies about `3 x 10^13` to `3 x 10^14` photons/flash, not `3 x 10^12` to `3 x 10^13`, if 250 ms is used.
- This strengthens the "overestimation" conclusion, but it changes several manuscript numbers.

## 3. What remains solid

The overall claim that the old candlepower values are too high remains strong:

- Biochemical bound: `10^8--4 x 10^10` photons/flash.
- Corrected field lux measurement: about `10^8` photons/flash for close measurements.
- Harvey & Stevens: still around `6 x 10^11` if that conversion is correct.
- Goh et al.: still plausibly `10^10--10^11` for close-range reported lux/irradiance, depending on measurement geometry.
- Historical Coblentz range becomes even higher if the 250 ms conversion is used consistently.

The likely corrected story is therefore not weaker, but broader:

> "A firefly flash contains about 10^8--10^11 photons, with direct field measurements near the lower end and published spectrometric / historical reanalyses near the upper end."

This is less punchy than the current `10^10--10^11`, but it is safer.

## 4. Options

### Option A — Minimal editorial final (not recommended)

Preserve the accepted `10^10--10^11` story and avoid adding detailed Table 3 photon values.

Problem: Beth explicitly asked for photon values in Table 3. Adding them using the current arithmetic would make the SI-unit issue more visible.

### Option B — Correct the numerical conversion now (recommended scientifically)

Change:

- Abstract: `10^10--10^11` -> `10^8--10^11`.
- Field measurement result: close lux data give `10^8` photons/flash, not `10^10--4 x 10^11`.
- Table 3: add photons/flash column using the SI formula.
- Coblentz rows: use `3 x 10^14` for 1/50 and `3 x 10^13` for 1/400, assuming 250 ms.
- Discussion: the historical overestimate remains large, and the corrected range still supports the paper.

Risk: This is more than a cosmetic final edit and could look like a major numerical revision after conditional acceptance.

### Option C — Ask Beth before final upload (recommended editorially)

Send Beth a concise note:

> "While adding the requested photon-count column to Table III, I found that the SI lux-to-photon conversion should use distance in meters; this shifts the field-lux estimate toward 10^8 photons/flash while preserving the paper's conclusion that historical candlepower values overestimate firefly brightness. Would you prefer that I make this numerical correction in the final files, or keep the final edit limited to presentation?"

Risk: It may create another exchange, but it is transparent and avoids submitting a known unit inconsistency.

## 5. My recommendation

Do **not** produce the final manuscript until this is decided.

Scientifically, Option B is the safest. Editorially, Option C may be the safest if we want Beth's buy-in before changing headline numbers post-acceptance.
