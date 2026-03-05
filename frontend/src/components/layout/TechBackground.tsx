import StarDecoration from './StarDecoration'
import ThemePillars from './ThemePillars'
import AIPattern from './AIPattern'
import LaborPattern from './LaborPattern'

function TechBackground() {
  return (
    <div className="tech-bg" aria-hidden>
      <ThemePillars />
      <AIPattern />
      <LaborPattern />
      <StarDecoration />
      <div className="tech-grid" />
      <div className="tech-glow tech-glow-1" />
      <div className="tech-glow tech-glow-2" />
      <div className="tech-glow tech-glow-3" />
      <div className="tech-glow tech-glow-4" />
    </div>
  )
}

export default TechBackground
