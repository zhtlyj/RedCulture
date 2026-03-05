// AI 生成劳动素养发展曲线 - 模拟月度数据点
const curveData = [
  { month: '9月', value: 62 },
  { month: '10月', value: 65 },
  { month: '11月', value: 68 },
  { month: '12月', value: 72 },
  { month: '1月', value: 75 },
  { month: '2月', value: 78 },
  { month: '3月', value: 82 },
]

function LaborLiteracyCurve() {
  const maxValue = Math.max(...curveData.map((d) => d.value))
  const minValue = Math.min(...curveData.map((d) => d.value))
  const range = maxValue - minValue || 1

  return (
    <div className="labor-curve">
      <h3>AI 生成 · 劳动素养发展曲线</h3>
      <p className="curve-desc">基于实践数据智能分析，可视化呈现成长轨迹</p>
      <div className="curve-chart">
        <div className="chart-y-axis">
          <span>{maxValue}</span>
          <span>{Math.round((maxValue + minValue) / 2)}</span>
          <span>{minValue}</span>
        </div>
        <div className="chart-area">
          <svg viewBox="0 0 400 120" preserveAspectRatio="none" className="curve-svg">
            <defs>
              <linearGradient id="curveGradient" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0%" stopColor="var(--color-red)" stopOpacity="0.3" />
                <stop offset="100%" stopColor="var(--color-red)" stopOpacity="0" />
              </linearGradient>
            </defs>
            <polyline
              fill="none"
              stroke="var(--color-red)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={curveData
                .map((d, i) => {
                  const x = (i / (curveData.length - 1)) * 400
                  const y = 110 - ((d.value - minValue) / range) * 90
                  return `${x},${y}`
                })
                .join(' ')}
            />
            <polygon
              fill="url(#curveGradient)"
              points={`0,120 ${curveData
                .map((d, i) => {
                  const x = (i / (curveData.length - 1)) * 400
                  const y = 110 - ((d.value - minValue) / range) * 90
                  return `${x},${y}`
                })
                .join(' ')} 400,120`}
            />
          </svg>
        </div>
        <div className="chart-x-axis">
          {curveData.map((d) => (
            <span key={d.month}>{d.month}</span>
          ))}
        </div>
      </div>
      <div className="curve-legend">
        <span className="legend-item">
          <i className="legend-dot" />
          劳动素养综合指数
        </span>
      </div>
    </div>
  )
}

export default LaborLiteracyCurve
