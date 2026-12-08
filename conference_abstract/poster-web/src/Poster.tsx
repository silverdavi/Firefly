import { Header } from './components/Header'
import { HeroPanel } from './components/HeroPanel'
import { ScalesKey } from './components/ScalesKey'
import { ResultCallout } from './components/ResultCallout'
import { ConvergenceChart } from './components/ConvergenceChart'
import { TwoEraArtifacts } from './components/TwoEraArtifacts'
import { Timeline } from './components/Timeline'
import { MethodsPanel } from './components/MethodsPanel'
import { AmmoBar } from './components/AmmoBar'

// A0 portrait = 841 × 1189 mm.
// Layout:
//   HEADER                                         [full width, 175mm]
//   LEFT {HERO 295mm | SCALES 135mm}  |  RIGHT     [body]
//   AMMOBAR                                        [full width bottom, 160mm]
export function Poster() {
  return (
    <div className="relative w-full h-full text-charcoal font-body">
      {/* Header */}
      <div className="absolute left-[25mm] right-[25mm] top-[25mm] h-[175mm]">
        <Header />
      </div>

      {/* Body: hero + scales-key + right stacked content */}
      <div className="absolute left-[25mm] right-[25mm] top-[215mm] bottom-[185mm] grid grid-cols-[295mm_135mm_1fr] gap-[15mm]">
        {/* Hero column */}
        <div className="min-h-0">
          <HeroPanel />
        </div>

        {/* Scales key column */}
        <div className="min-h-0 overflow-hidden">
          <ScalesKey />
        </div>

        {/* Right content column — EVERY section flex-1 to fill height */}
        <div className="flex flex-col gap-[10mm] min-h-0">
          <ResultCallout />
          <ConvergenceChart />
          <TwoEraArtifacts />
          <Timeline />
          <MethodsPanel />
        </div>
      </div>

      {/* Ammo bar */}
      <div className="absolute left-0 right-0 bottom-0 h-[160mm] px-[25mm] pt-[10mm]">
        <AmmoBar />
      </div>
    </div>
  )
}
