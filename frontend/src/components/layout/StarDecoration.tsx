function StarDecoration() {
  const stars = [
    { x: '5%', y: '8%', size: 44, opacity: 0.65, color: 'red' },
    { x: '92%', y: '12%', size: 40, opacity: 0.62, color: 'red' },
    { x: '15%', y: '85%', size: 42, opacity: 0.6, color: 'red' },
    { x: '88%', y: '78%', size: 38, opacity: 0.58, color: 'red' },
    { x: '50%', y: '92%', size: 36, opacity: 0.55, color: 'red' },
    { x: '3%', y: '45%', size: 34, opacity: 0.6, color: 'red' },
    { x: '97%', y: '55%', size: 38, opacity: 0.58, color: 'red' },
    { x: '25%', y: '25%', size: 32, opacity: 0.62, color: 'red' },
    { x: '75%', y: '35%', size: 34, opacity: 0.58, color: 'red' },
    { x: '45%', y: '15%', size: 30, opacity: 0.6, color: 'red' },
    { x: '55%', y: '72%', size: 40, opacity: 0.58, color: 'red' },
    { x: '8%', y: '62%', size: 26, opacity: 0.55, color: 'red' },
    { x: '85%', y: '22%', size: 28, opacity: 0.56, color: 'red' },
    { x: '50%', y: '5%', size: 38, opacity: 0.68, color: 'red' },
    { x: '35%', y: '50%', size: 24, opacity: 0.52, color: 'red' },
    { x: '65%', y: '60%', size: 28, opacity: 0.54, color: 'red' },
    { x: '12%', y: '35%', size: 22, opacity: 0.5, color: 'red' },
    { x: '95%', y: '38%', size: 24, opacity: 0.52, color: 'red' },
    { x: '18%', y: '12%', size: 26, opacity: 0.56, color: 'red' },
    { x: '82%', y: '88%', size: 30, opacity: 0.54, color: 'red' },
    { x: '42%', y: '42%', size: 20, opacity: 0.48, color: 'red' },
    { x: '58%', y: '28%', size: 22, opacity: 0.5, color: 'red' },
    { x: '72%', y: '75%', size: 26, opacity: 0.52, color: 'red' },
    { x: '28%', y: '68%', size: 24, opacity: 0.5, color: 'red' },
    { x: '5%', y: '95%', size: 28, opacity: 0.56, color: 'red' },
    { x: '95%', y: '5%', size: 30, opacity: 0.6, color: 'red' },
    { x: '50%', y: '50%', size: 18, opacity: 0.45, color: 'gold' },
    { x: '20%', y: '45%', size: 16, opacity: 0.5, color: 'gold' },
    { x: '80%', y: '55%', size: 18, opacity: 0.48, color: 'gold' },
    { x: '38%', y: '78%', size: 14, opacity: 0.46, color: 'gold' },
    { x: '62%', y: '15%', size: 16, opacity: 0.5, color: 'gold' },
  ]

  const starPath = 'M12 2L14.09 8.26L21 9.27L16 14.14L17.18 21.02L12 17.77L6.82 21.02L8 14.14L3 9.27L9.91 8.26L12 2Z'

  return (
    <div className="star-decoration" aria-hidden>
      {stars.map((star, i) => (
        <svg
          key={i}
          className={`star-svg star-${star.color}`}
          style={{
            left: star.x,
            top: star.y,
            width: star.size,
            height: star.size,
            opacity: star.opacity,
            animationDelay: `${i * 0.5}s`,
          }}
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d={starPath} />
        </svg>
      ))}
    </div>
  )
}

export default StarDecoration
