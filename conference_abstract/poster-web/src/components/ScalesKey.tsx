// Numbered scale callouts, aligned approximately with the 7 panels
// of the hero illustration (top→bottom: Å, nm, μm, 10μm, mm, cm, m).

type Scale = {
  n: number
  label: string
  detail: string
}

const scales: Scale[] = [
  {
    n: 1,
    label: 'Ångström',
    detail:
      'Luciferin + ATP + O₂ → excited oxyluciferin. Relaxation emits one photon at ~560 nm.',
  },
  {
    n: 2,
    label: 'Nanometre',
    detail:
      'The luciferase active-site pocket holds luciferin in the catalytic geometry.',
  },
  {
    n: 3,
    label: 'Micrometre',
    detail:
      'A single photocyte — ~10⁶ luciferase molecules at μM concentration.',
  },
  {
    n: 4,
    label: '10 μm',
    detail:
      'Photocytes packed into sheets. Reflector layer of uric acid crystals backs each one.',
  },
  {
    n: 5,
    label: 'Millimetre',
    detail:
      'Lantern organ. Tracheal valves gate O₂ to the photocytes — this is what controls the flash.',
  },
  {
    n: 6,
    label: 'Centimetre',
    detail:
      'A Photinus firefly. The lantern sits on the ventral surface of the abdomen.',
  },
  {
    n: 7,
    label: 'Metre',
    detail:
      'A jar of fireflies vs. a candle — the folk "40 fireflies ≈ 1 candle" image. Corrected: thousands.',
  },
]

export function ScalesKey() {
  return (
    <div className="flex flex-col gap-[6mm] py-[6mm]">
      {scales.map((s) => (
        <div key={s.n} className="flex gap-[3mm]">
          {/* Number circle */}
          <div className="shrink-0 w-[10mm] h-[10mm] rounded-full bg-amber text-paper font-display font-black text-[6mm] flex items-center justify-center leading-none shadow-[0_1mm_3mm_rgba(230,160,40,0.4)]">
            {s.n}
          </div>
          {/* Text */}
          <div className="flex-1">
            <div className="font-sans font-bold text-navy text-[4.5mm] leading-none">
              {s.label}
            </div>
            <div className="mt-[1.5mm] font-body italic text-charcoal text-[3.8mm] leading-[1.25]">
              {s.detail}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
