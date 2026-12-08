export function AmmoBar() {
  return (
    <div className="relative flex-1 min-h-0 pt-[6mm] border-t-[1.5mm] border-navy grid grid-cols-[1fr_auto] gap-[8mm] items-start">
      {/* Biochemical bound */}
      <div>
        <div className="uppercase font-sans tracking-[0.12em] text-amber-dark text-[4.2mm] font-bold mb-[2mm]">
          The biochemical ceiling
        </div>
        <div className="font-display text-navy text-[8mm] font-bold leading-[1.05] mb-[2mm]">
          N<sub>γ</sub> = N<sub>cells</sub> · N<sub>enz</sub> · k<sub>eff</sub> · Φ · t
        </div>
        <div className="text-charcoal font-body text-[4mm] leading-[1.3]">
          10⁵ photocytes · 10⁶ luciferase · k<sub>eff</sub> = 0.01–1&nbsp;s⁻¹ ·
          Φ = 0.41 · t = 0.25–1&nbsp;s&nbsp;≤&nbsp;
          <span className="font-bold text-amber-dark">4 × 10¹⁰</span> photons.
          Four orders of magnitude below the canonical value — regardless of species.
        </div>

        <div className="mt-[4mm] pt-[3mm] border-t border-rule">
          <div className="flex items-baseline justify-between">
            <div className="font-display font-black text-navy text-[8mm] leading-none">
              David H. Silver
            </div>
            <div className="font-sans text-charcoal text-[4mm]">
              Remiza AI · david@remiza.ai
            </div>
          </div>
          <div className="mt-[1.5mm] font-sans text-charcoal-light text-[3.8mm]">
            ORCID 0000-0002-3071-304X&nbsp;·&nbsp;Paper:&nbsp;
            <span className="italic">Am. J. Phys.</span>, in revision (2026)&nbsp;·&nbsp;
            Book:&nbsp;
            <span className="italic text-navy font-semibold">Beyond Popular Science</span>
            , OBP 2026.
          </div>
        </div>
      </div>

      {/* QR */}
      <div className="flex flex-col items-center shrink-0">
        <div className="uppercase font-sans tracking-[0.12em] text-charcoal-light text-[3.8mm] font-semibold mb-[2mm]">
          Scan
        </div>
        <div className="w-[42mm] h-[42mm] bg-charcoal rounded-[2mm] p-[2mm]">
          <div className="w-full h-full bg-white grid grid-cols-[repeat(21,1fr)] grid-rows-[repeat(21,1fr)]">
            {Array.from({ length: 441 }).map((_, i) => (
              <div
                key={i}
                className={
                  (i * 37 + (i % 7) * 13) % 11 < 4 ? 'bg-charcoal' : 'bg-white'
                }
              />
            ))}
          </div>
        </div>
        <div className="mt-[1.5mm] font-sans text-charcoal-light text-[3.4mm]">
          remiza.ai/firefly
        </div>
      </div>
    </div>
  )
}
