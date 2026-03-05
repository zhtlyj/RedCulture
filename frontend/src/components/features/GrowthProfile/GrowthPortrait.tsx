function GrowthPortrait() {
  const dimensions = [
    { name: '劳动态度', value: 88, max: 100 },
    { name: '技能掌握', value: 75, max: 100 },
    { name: '协作能力', value: 92, max: 100 },
    { name: '创新意识', value: 70, max: 100 },
    { name: '红色精神', value: 85, max: 100 },
  ]

  return (
    <div className="growth-portrait">
      <h3>多维度劳动素养画像</h3>
      <p className="portrait-desc">基于多源数据动态生成，实时反映学生劳动素养发展状况</p>
      <div className="portrait-dimensions">
        {dimensions.map((d) => (
          <div key={d.name} className="dimension-item">
            <div className="dimension-header">
              <span className="dimension-name">{d.name}</span>
              <span className="dimension-value">{d.value} / {d.max}</span>
            </div>
            <div className="dimension-bar">
              <div
                className="dimension-fill"
                style={{ width: `${(d.value / d.max) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default GrowthPortrait
