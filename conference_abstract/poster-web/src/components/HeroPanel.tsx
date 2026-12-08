export function HeroPanel() {
  return (
    <div className="relative w-full h-full overflow-hidden rounded-[4mm]">
      {/* Subtle warm gradient backdrop */}
      <div className="absolute inset-0 bg-gradient-to-b from-amber/8 via-paper-warm/30 to-amber/12" />

      {/* Image */}
      <img
        src="/assets/hero.png"
        alt="Seven-scale zoom: molecular reaction → lantern → population"
        className="relative w-full h-full object-contain object-center"
      />

      {/* Scale number overlays on the image itself, aligned with each panel */}
      {/* These use percentage-based positioning that matches the illustration's 7 scales */}
      {[
        { n: 1, topPct: 4 },
        { n: 2, topPct: 19 },
        { n: 3, topPct: 29 },
        { n: 4, topPct: 42 },
        { n: 5, topPct: 54 },
        { n: 6, topPct: 70 },
        { n: 7, topPct: 87 },
      ].map((s) => (
        <div
          key={s.n}
          className="absolute right-[4mm] w-[11mm] h-[11mm] rounded-full bg-amber text-paper font-display font-black text-[6mm] flex items-center justify-center leading-none shadow-[0_1mm_3mm_rgba(230,160,40,0.5)] ring-[1mm] ring-paper"
          style={{ top: `${s.topPct}%` }}
        >
          {s.n}
        </div>
      ))}

      {/* Book attribution pinned bottom-left */}
      <div className="absolute left-[3mm] bottom-[3mm] text-charcoal-light text-[3.8mm] font-body italic leading-[1.2] bg-paper/85 backdrop-blur-sm px-[3mm] py-[2mm] rounded-[2mm]">
        Illustration from{' '}
        <span className="text-navy not-italic font-semibold">
          Beyond Popular Science
        </span>
        , ch.&nbsp;25.
      </div>
    </div>
  )
}
