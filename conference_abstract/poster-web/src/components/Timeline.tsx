type Entry = {
  year: number
  label: string
  sub?: string
  highlight?: boolean
}

const entries: Entry[] = [
  { year: 1887, label: 'Dubois', sub: 'luciferin + O₂' },
  { year: 1912, label: 'Coblentz', sub: '1/50–1/400', highlight: true },
  { year: 1928, label: 'Harvey & Stevens' },
  { year: 1962, label: 'NASA MA-6', sub: 'repeats 1912', highlight: true },
  { year: 2001, label: 'Timmins', sub: 'O₂ gating' },
  { year: 2008, label: 'Ando', sub: 'Φ = 0.41' },
  { year: 2022, label: 'Goh et al.' },
  { year: 2025, label: 'this work', sub: '10¹⁰–10¹¹', highlight: true },
]

export function Timeline() {
  return (
    <div className="shrink-0 min-h-[110mm]">
      <div className="mb-[3mm]">
        <div className="uppercase tracking-[0.15em] font-sans text-amber-dark text-[4.3mm] font-bold">
          Timeline
        </div>
        <h2 className="font-display font-black text-navy text-[11mm] leading-[0.95]">
          One century of persistence.
        </h2>
      </div>

      <div className="relative pt-[3mm] pb-[1mm]">
        <div className="absolute left-0 right-0 top-[9mm] h-[0.7mm] bg-navy" />

        <div className="grid grid-cols-8 gap-[1mm] relative">
          {entries.map((e) => (
            <div key={e.year} className="flex flex-col items-center text-center">
              <div
                className={`relative z-10 ${
                  e.highlight
                    ? 'w-[4.5mm] h-[4.5mm] bg-amber ring-[1.2mm] ring-amber/30'
                    : 'w-[3mm] h-[3mm] bg-navy'
                } rounded-full mt-[5mm]`}
              />

              <div
                className={`mt-[2.5mm] font-display font-black leading-none ${
                  e.highlight
                    ? 'text-amber-dark text-[6.5mm]'
                    : 'text-navy text-[5.8mm]'
                }`}
              >
                {e.year}
              </div>

              <div
                className={`mt-[1mm] font-sans leading-[1.05] text-[3.6mm] ${
                  e.highlight ? 'font-bold text-charcoal' : 'text-charcoal-light'
                }`}
              >
                {e.label}
              </div>

              {e.sub && (
                <div className="mt-[0.3mm] font-body italic text-charcoal-light text-[3.1mm] leading-[1.05]">
                  {e.sub}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
