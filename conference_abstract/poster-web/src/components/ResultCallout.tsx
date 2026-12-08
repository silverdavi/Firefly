export function ResultCallout() {
  return (
    <div className="shrink-0 bg-gradient-to-br from-navy/5 via-paper-warm/30 to-amber/10 rounded-[5mm] border border-rule p-[8mm] shadow-[0_2mm_6mm_rgba(0,0,0,0.05)]">
      <div className="uppercase tracking-[0.15em] text-amber-dark font-sans font-bold text-[4.5mm] mb-[2mm]">
        The corrected answer
      </div>
      <div className="flex items-baseline gap-[6mm]">
        <div className="font-display font-black text-navy leading-[0.9]" style={{ fontSize: '28mm' }}>
          10<sup className="text-[14mm]">10</sup>–10<sup className="text-[14mm]">11</sup>
        </div>
        <div className="flex-1 font-sans text-charcoal text-[5.5mm] leading-[1.2]">
          <span className="font-semibold text-navy">photons per flash</span>
          <br />
          <span className="text-charcoal-light italic">
            not 10¹²–10¹⁴ as the canonical 1912 value implied
          </span>
        </div>
      </div>
    </div>
  )
}
