export function HeroSpine() {
  return (
    <div className="relative flex-1 min-h-0 flex flex-col">
      {/* Zone header */}
      <div className="mb-[5mm]">
        <div className="uppercase tracking-[0.15em] font-sans text-amber-dark text-[4.5mm] font-bold">
          From molecule to meadow
        </div>
        <div className="font-display font-black text-navy text-[10mm] leading-tight">
          Seven scales of one flash.
        </div>
      </div>

      {/* The image itself — full width, dominant */}
      <div className="relative flex-1 min-h-0 flex items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-b from-amber/5 via-transparent to-amber/8 rounded-[6mm]" />
        <img
          src="/assets/hero.png"
          alt="Multi-scale illustration: firefly bioluminescence from Ångström to metre"
          className="relative w-full h-full object-contain drop-shadow-[0_4mm_8mm_rgba(0,0,0,0.08)]"
        />
      </div>

      {/* Caption */}
      <div className="mt-[4mm] text-charcoal-light text-[4.8mm] italic font-body leading-[1.3] border-t border-rule pt-[3mm]">
        From{' '}
        <span className="text-navy not-italic font-semibold">Beyond Popular Science</span>
        &nbsp;(OBP&nbsp;2026), ch.&nbsp;25:{' '}
        <span className="italic">Let There Be Bioluminescence</span>.
        <br />
        <span className="not-italic text-charcoal font-medium">
          Writing this chapter surfaced the discrepancy.
        </span>
      </div>
    </div>
  )
}
