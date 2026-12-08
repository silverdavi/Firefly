# Supplementary Material — Raw Field Measurements

Field measurements of *Pteroptyx* sp. firefly flash illuminance, conducted by Muhammad Naqiudeen Yunus in Sungai Petani, Kedah, Malaysia, on **4 December 2025**. Two test sessions:

- **test1** (2025-12-04, 01:50 local): single firefly, distances 10 cm and 2–3 cm. The 10-cm distance produced no signal above the meter resolution; the 2–3 cm trial yielded 10 flashes (max 0.3 lux). Used as a pilot.
- **test2** (2025-12-04, 21:06–23:45 local): five fireflies (F1–F5), one per distance (1, 2, 3, 4, 5 cm). 10 attempted flashes per firefly; F4 ceased flashing after 8.

## Differential measurement

A "COB Rechargeable Keychain Light" (consumer LED keychain) was held at a fixed 30 cm from the lux meter throughout the session as an internal reference. Because the meter's reading drifted (4.2 → 3.9 → 3.2 lux over the night, likely due to temperature or AGC behavior), every firefly reading is reported as the **difference** between (firefly + COB) and the COB-only baseline taken seconds earlier:

```
delta_lux_firefly = peak_lux_total − cob_reference_lux
```

This cancels common-mode drift in the meter.

## Columns of `raw_lux_data.csv`

| Column | Meaning |
|---|---|
| `test_session` | `test1` (pilot) or `test2` (main run) |
| `date`, `time_local` | UTC+8, Malaysia |
| `firefly_id` | F0 (pilot), F1–F5 (main run) |
| `distance_cm` | sensor-to-firefly distance |
| `containment` | `jar` = transparent container; `by_hand` = held still by hand |
| `flash_no` | flash sequence number |
| `peak_lux_total` | meter reading at flash peak (firefly + COB reference) |
| `cob_reference_lux` | meter reading of COB only, just before the flash |
| `delta_lux_firefly` | firefly contribution = `peak_lux_total − cob_reference_lux` |
| `notes` | observer notes |

## Equipment

- **Lux meter**: consumer-grade digital model, 0.1 lux resolution, ±4% manufacturer-stated accuracy, 2 Hz nominal sample rate. (Specific model not recorded by the experimenter.)
- **Reference LED**: COB keychain light at fixed 30 cm.

## Per-distance summary (computed from `delta_lux_firefly`)

| Distance | n | Mean (lux) | SD | Max |
|---:|---:|---:|---:|---:|
| 1 cm  | 10 | 0.30 | 0.16 | 0.5 |
| 2 cm  | 10 | 0.23 | 0.14 | 0.5 |
| 3 cm  | 10 | 0.04 | 0.07 | 0.2 |
| 4 cm  |  8 | 0.04 | 0.07 | 0.2 |
| 5 cm  | 10 | 0.03 | 0.07 | 0.2 |

(Note: distances correspond to *different* fireflies, not the same firefly at varying distance, so the sequence is not a clean inverse-square test.)
