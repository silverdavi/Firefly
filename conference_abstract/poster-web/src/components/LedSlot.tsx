export function LedSlot() {
  return (
    <div className="relative shrink-0 h-[154mm] rounded-[6mm] bg-gradient-to-br from-amber/15 via-paper to-paper-warm/60 border-[1.5mm] border-amber border-dashed p-[6mm] flex gap-[6mm] items-center">
      {/* Left: the circle */}
      <div className="relative w-[58mm] h-[58mm] shrink-0">
        <div className="absolute inset-0 rounded-full bg-amber/25 blur-[3mm]" />
        <div className="relative w-full h-full rounded-full border-[2mm] border-amber border-dashed flex items-center justify-center bg-paper">
          <div className="text-amber-dark font-sans font-bold text-[6mm] leading-[1.1] text-center">
            LED
            <br />
            cut-out
          </div>
        </div>
      </div>

      {/* Right: the caption */}
      <div className="flex-1 flex flex-col justify-center">
        <div className="uppercase tracking-[0.12em] text-amber-dark font-sans font-bold text-[4.3mm] mb-[2mm]">
          Physical demonstration
        </div>
        <div className="font-display font-black text-navy text-[9mm] leading-[0.95] mb-[1mm]">
          One real firefly.
        </div>
        <div className="font-sans font-semibold text-amber-dark text-[5.5mm] leading-tight mb-[3mm]">
          As it actually looks.
        </div>
        <p className="text-charcoal text-[4.5mm] font-body italic leading-[1.3]">
          Dim amber LED calibrated to{' '}
          <span className="not-italic font-semibold text-navy">
            10¹⁰ photons per flash
          </span>
          . To match one candle:{' '}
          <span className="not-italic font-semibold text-amber-dark">
            thousands
          </span>{' '}
          of fireflies — not forty.
        </p>
      </div>
    </div>
  )
}
