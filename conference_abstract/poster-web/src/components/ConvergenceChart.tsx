type Datum = {
  label: string
  sublabel?: string
  lo: number
  hi: number
  color: string
  emphasis?: 'ours' | 'error' | 'neutral'
}

const data: Datum[] = [
  {
    label: 'Coblentz 1912',
    sublabel: '1/50 – 1/400 candle',
    lo: 3e12,
    hi: 3e13,
    color: '#B32D2D',
    emphasis: 'error',
  },
  {
    label: 'Harvey & Stevens 1928',
    sublabel: 'our re-analysis',
    lo: 3e11,
    hi: 1e12,
    color: '#13326E',
    emphasis: 'neutral',
  },
  {
    label: 'Goh et al. 2022',
    sublabel: 'our re-analysis',
    lo: 1e10,
    hi: 1e11,
    color: '#13326E',
    emphasis: 'neutral',
  },
  {
    label: 'Biochemical bound',
    sublabel: 'first-principles',
    lo: 1e8,
    hi: 4e10,
    color: '#E6A028',
    emphasis: 'ours',
  },
  {
    label: 'Lux-metry',
    sublabel: 'Malaysia, 2025',
    lo: 1e10,
    hi: 4e11,
    color: '#E6A028',
    emphasis: 'ours',
  },
]

const X_MIN = 1e7
const X_MAX = 1e15
const TICKS = [1e8, 1e10, 1e12, 1e14]

const logPos = (v: number) => {
  const lmin = Math.log10(X_MIN)
  const lmax = Math.log10(X_MAX)
  return ((Math.log10(v) - lmin) / (lmax - lmin)) * 100
}

export function ConvergenceChart() {
  return (
    <div className="relative flex flex-col flex-1 min-h-[220mm]">
      <div className="mb-[3mm]">
        <div className="uppercase tracking-[0.15em] font-sans text-amber-dark text-[4.3mm] font-bold">
          Four methods
        </div>
        <h2 className="font-display font-black text-navy text-[12mm] leading-[0.95]">
          One converging answer.
        </h2>
      </div>

      <p className="text-charcoal font-body italic text-[4.8mm] leading-[1.3] mb-[3mm]">
        Biochemical bound, direct lux-metry on wild Malaysian fireflies, and
        re-analyses of Harvey&nbsp;&amp;&nbsp;Stevens (1928) and
        Goh&nbsp;et&nbsp;al.&nbsp;(2022) all land on&nbsp;
        <span className="not-italic font-bold text-amber-dark">10¹⁰–10¹¹</span>.
        Coblentz (red) sits 1–3 orders of magnitude above.
      </p>

      <svg viewBox="0 0 1000 320" className="w-full flex-1" preserveAspectRatio="xMidYMid meet">
        {/* Convergence band */}
        <rect
          x={160 + (logPos(1e10) / 100) * 820}
          y={10}
          width={((logPos(1e11) - logPos(1e10)) / 100) * 820}
          height={260}
          fill="#E6A028"
          opacity={0.09}
        />
        <text
          x={160 + (logPos(3.2e10) / 100) * 820}
          y={286}
          textAnchor="middle"
          className="font-sans"
          style={{ fontSize: 14, fill: '#B87D16', fontWeight: 700, letterSpacing: '0.05em' }}
        >
          CORRECTED RANGE
        </text>

        {/* Grid */}
        {TICKS.map((t) => {
          const x = 160 + (logPos(t) / 100) * 820
          return (
            <g key={t}>
              <line x1={x} x2={x} y1={10} y2={270} stroke="#D8D1C2" strokeWidth={1} />
              <text
                x={x}
                y={304}
                textAnchor="middle"
                className="font-sans"
                style={{ fontSize: 15, fill: '#5C5C62' }}
              >
                10{sup(Math.log10(t))}
              </text>
            </g>
          )
        })}

        {/* Rows */}
        {data.map((d, i) => {
          const y = 30 + i * 48
          const x1 = 160 + (logPos(d.lo) / 100) * 820
          const x2 = 160 + (logPos(d.hi) / 100) * 820
          const isPoint = Math.abs(x2 - x1) < 4
          const barH = d.emphasis === 'ours' ? 16 : d.emphasis === 'error' ? 18 : 10
          return (
            <g key={d.label}>
              {/* Row shading for 'ours' */}
              {d.emphasis === 'ours' && (
                <rect
                  x={0}
                  y={y - 22}
                  width={1000}
                  height={44}
                  fill="#E6A028"
                  opacity={0.05}
                />
              )}
              <text
                x={150}
                y={y + 1}
                textAnchor="end"
                className="font-sans"
                style={{
                  fontSize: 16,
                  fontWeight: d.emphasis === 'ours' ? 700 : 500,
                  fill:
                    d.emphasis === 'ours'
                      ? '#B87D16'
                      : d.emphasis === 'error'
                        ? '#B32D2D'
                        : '#2D2D32',
                }}
              >
                {d.label}
              </text>
              {d.sublabel && (
                <text
                  x={150}
                  y={y + 18}
                  textAnchor="end"
                  className="font-sans"
                  style={{ fontSize: 11, fill: '#5C5C62', fontStyle: 'italic' }}
                >
                  {d.sublabel}
                </text>
              )}

              {isPoint ? (
                <circle cx={x1} cy={y} r={8} fill={d.color} />
              ) : (
                <>
                  <rect
                    x={x1}
                    y={y - barH / 2}
                    width={x2 - x1}
                    height={barH}
                    fill={d.color}
                    rx={barH / 2}
                  />
                  <line
                    x1={x1}
                    x2={x1}
                    y1={y - barH / 2 - 4}
                    y2={y + barH / 2 + 4}
                    stroke={d.color}
                    strokeWidth={2}
                  />
                  <line
                    x1={x2}
                    x2={x2}
                    y1={y - barH / 2 - 4}
                    y2={y + barH / 2 + 4}
                    stroke={d.color}
                    strokeWidth={2}
                  />
                </>
              )}
            </g>
          )
        })}
      </svg>
    </div>
  )
}

function sup(n: number) {
  const map: Record<string, string> = {
    '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴',
    '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻',
  }
  return n.toString().split('').map((c) => map[c] ?? c).join('')
}
