function LaborPattern() {
  const riceSeedling = (
    <svg viewBox="0 0 24 40" className="labor-icon rice-icon" fill="currentColor">
      <path d="M12 4v32M10 4c0 4 1 8 2 12v16M14 4c0 4-1 8-2 12v16" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <path d="M12 8l-3 2M12 14l-4 1M12 20l-3-1M12 8l3 2M12 14l4 1M12 20l3-1" stroke="currentColor" strokeWidth="1.2" fill="none" strokeLinecap="round" />
    </svg>
  )

  const items = [
    { x: '10%', y: '90%', icon: riceSeedling, size: 34 },
    { x: '25%', y: '92%', icon: riceSeedling, size: 30 },
    { x: '40%', y: '88%', icon: riceSeedling, size: 32 },
    { x: '55%', y: '91%', icon: riceSeedling, size: 30 },
    { x: '70%', y: '89%', icon: riceSeedling, size: 34 },
    { x: '85%', y: '92%', icon: riceSeedling, size: 28 },
    { x: '5%', y: '82%', icon: riceSeedling, size: 26 },
    { x: '95%', y: '84%', icon: riceSeedling, size: 26 },
    { x: '50%', y: '85%', icon: riceSeedling, size: 28 },
    { x: '20%', y: '78%', icon: riceSeedling, size: 24 },
    { x: '80%', y: '80%', icon: riceSeedling, size: 24 },
  ]

  return (
    <div className="labor-pattern" aria-hidden>
      <div className="labor-glow" />
      {items.map((item, i) => (
        <div
          key={i}
          className="labor-item"
          style={{
            left: item.x,
            top: item.y,
            width: item.size,
            height: item.size * 1.5,
          }}
        >
          {item.icon}
        </div>
      ))}
    </div>
  )
}

export default LaborPattern
