export function MethodsPanel() {
  return (
    <div className="shrink-0 bg-gradient-to-br from-amber/8 via-paper to-navy/5 rounded-[4mm] border-l-[2mm] border-amber px-[6mm] py-[5mm]">
      <div className="uppercase tracking-[0.15em] font-sans text-amber-dark text-[4.3mm] font-bold mb-[2mm]">
        The 2025 field measurement
      </div>
      <h2 className="font-display font-black text-navy text-[10mm] leading-[0.95] mb-[3mm]">
        Sungai Petani, Malaysia.
      </h2>
      <p className="text-charcoal font-body text-[4.5mm] leading-[1.3]">
        Five wild-caught fireflies (tentatively <span className="italic">Pteroptyx sp.</span>),
        isolated in transparent containers, measured with a calibrated digital
        lux-meter (0.1&nbsp;lux resolution, 2&nbsp;Hz sampling) at distances of
        1–5&nbsp;cm. Peak flashes: 0.2–0.5&nbsp;lux at 1–2&nbsp;cm.
      </p>
      <p className="text-charcoal font-body text-[4.5mm] leading-[1.3] mt-[2mm]">
        After the{' '}
        <span className="font-semibold text-navy">ventral-cone geometric correction</span>{' '}
        (lanterns beam into 1–2 sr, not 4π), photon output is{' '}
        <span className="font-bold text-amber-dark">10¹⁰–4×10¹¹</span> per flash.
      </p>
    </div>
  )
}
