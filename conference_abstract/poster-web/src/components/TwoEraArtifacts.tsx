export function TwoEraArtifacts() {
  return (
    <div className="flex-1 min-h-[230mm] flex flex-col">
      <div className="mb-[3mm]">
        <div className="uppercase tracking-[0.15em] font-sans text-amber-dark text-[4.3mm] font-bold">
          The persistence of error
        </div>
        <h2 className="font-display font-black text-navy text-[12mm] leading-[0.95]">
          Same range, 50 years apart.
        </h2>
      </div>

      <p className="text-charcoal font-body italic text-[4.8mm] leading-[1.3] mb-[4mm]">
        When NASA calibrated Glenn's orbital observations in 1962, the reference
        for firefly brightness was Coblentz&nbsp;1912 — quoted verbatim, half a
        century later.
      </p>

      <div className="grid grid-cols-2 gap-[5mm] flex-1">
        <ArtifactCard
          year="1912"
          author="W. W. Coblentz"
          venue="Carnegie Institution, Washington"
          img="/assets/coblentz_quote.png"
          quote="variation from 1/50 candle to 1/400 candle, the predominating values being 1/400 candle."
        />
        <ArtifactCard
          year="1962"
          author="NASA MA-6 · J. A. O'Keefe"
          venue="Calibrating John Glenn's orbit"
          img="/assets/nasa_quote.png"
          quote="indicate from 1/50 to 1/400 candle, when the light is turned on."
        />
      </div>
    </div>
  )
}

function ArtifactCard({
  year,
  author,
  venue,
  img,
  quote,
}: {
  year: string
  author: string
  venue: string
  img: string
  quote: string
}) {
  return (
    <div className="relative bg-paper-warm/40 rounded-[3mm] border border-rule p-[4mm] flex flex-col gap-[2.5mm] shadow-[0_1.5mm_5mm_rgba(0,0,0,0.05)] min-h-0">
      <div className="flex items-baseline gap-[3mm]">
        <div className="font-display font-black text-amber text-[13mm] leading-none">
          {year}
        </div>
        <div className="flex flex-col leading-tight">
          <div className="font-sans font-semibold text-navy text-[4.2mm]">
            {author}
          </div>
          <div className="font-body italic text-charcoal-light text-[3.5mm]">
            {venue}
          </div>
        </div>
      </div>

      <img
        src={img}
        alt={`${year} quote`}
        className="w-full flex-1 min-h-[80mm] object-contain rounded-[2mm] border border-rule bg-white/60 p-[1mm]"
      />

      <div className="text-charcoal-light font-body italic text-[3.9mm] leading-[1.25] border-l-[1mm] border-amber pl-[2.5mm]">
        &ldquo;{quote}&rdquo;
      </div>
    </div>
  )
}
