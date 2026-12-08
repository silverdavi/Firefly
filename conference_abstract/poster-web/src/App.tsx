import { useEffect, useState } from 'react'
import './index.css'
import { Poster } from './Poster'

function App() {
  const [scale, setScale] = useState(0.35)

  useEffect(() => {
    const fit = () => {
      const availH = window.innerHeight - 60
      // 1mm = 3.7795px at 96dpi → A0 portrait is 841 × 3.7795 ≈ 3180 px wide,
      // 1189 × 3.7795 ≈ 4494 px tall.  Pick the scale that fits the viewport.
      const posterHpx = 1189 * 3.7795
      setScale(availH / posterHpx)
    }
    fit()
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [])

  return (
    <div style={{ transform: `scale(${scale})`, transformOrigin: 'top center' }}>
      <div className="poster-canvas paper-grain">
        <Poster />
      </div>
    </div>
  )
}

export default App
