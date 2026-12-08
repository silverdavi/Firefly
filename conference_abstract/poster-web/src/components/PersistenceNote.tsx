export function PersistenceNote() {
  return (
    <div className="flex-1 min-h-0 bg-gradient-to-br from-navy/5 via-paper to-amber/5 border-l-[2mm] border-amber rounded-r-[3mm] px-[6mm] py-[5mm]">
      <div className="uppercase tracking-[0.15em] font-sans text-amber-dark text-[4.3mm] font-bold mb-[2mm]">
        Why it persisted
      </div>
      <p className="font-body text-charcoal text-[5.2mm] leading-[1.35]">
        Classical photometry moved on after the 1920s; modern bioluminescence
        research reports{' '}
        <span className="font-semibold text-navy">quantum yields</span> and{' '}
        <span className="font-semibold text-navy">relative intensities</span>{' '}
        rather than absolute photon counts per flash. For a hundred years the
        canonical value was never tested against contemporary data. Fireflies
        also appear far brighter to dark-adapted human eyes than to cameras —
        their emission peaks precisely at 555&nbsp;nm, the peak of photopic
        sensitivity — which reinforced confidence in the inflated historical
        number.
      </p>
    </div>
  )
}
