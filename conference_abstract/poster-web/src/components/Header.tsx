export function Header() {
  return (
    <div className="relative h-full flex flex-col justify-between">
      {/* Top micro-strip */}
      <div className="flex items-baseline justify-between text-charcoal-light font-sans text-[5.5mm] tracking-[0.14em] uppercase">
        <div>
          Pioneering Israeli Science&nbsp;·&nbsp;NYC&nbsp;·&nbsp;May 2026
        </div>
        <div className="font-semibold text-navy normal-case tracking-normal text-[6mm]">
          David H. Silver&nbsp;·&nbsp;Remiza AI
        </div>
      </div>

      {/* Billboard — more dramatic, tighter */}
      <div className="-mt-[4mm]">
        <h1
          className="font-display font-black text-navy leading-[0.88] tracking-tight"
          style={{ fontSize: '68mm' }}
        >
          How bright is a firefly?
        </h1>
        <h2
          className="font-display italic text-amber leading-[0.95] tracking-tight mt-[2mm]"
          style={{ fontSize: '30mm', fontWeight: 600 }}
        >
          Resolving a century of overestimation.
        </h2>
      </div>

      {/* Navy rule */}
      <div className="h-[1.8mm] bg-navy" />
    </div>
  )
}
