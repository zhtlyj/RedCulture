interface ResourceStatsProps {
  total: number
  categoryCount: Record<string, number>
}

function ResourceStats({ total, categoryCount }: ResourceStatsProps) {
  const categories = ['农业劳动', '工业劳动', '服务劳动', '红色基地']

  return (
    <div className="resource-stats">
      <div className="stats-main">
        <span className="stats-value">{total}</span>
        <span className="stats-label">案例总数</span>
      </div>
      <div className="stats-breakdown">
        {categories.map((cat) => (
          <div key={cat} className="stats-item">
            <span className="stats-num">{categoryCount[cat] ?? 0}</span>
            <span className="stats-cat">{cat}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ResourceStats
