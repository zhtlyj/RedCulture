interface EvaluationDashboardProps {
  avgScore: number
  totalCount: number
  aiGrade: string
}

function EvaluationDashboard({ avgScore, totalCount, aiGrade }: EvaluationDashboardProps) {
  return (
    <div className="evaluation-dashboard">
      <div className="dashboard-badge">数据驱动 · 智能辅助决策</div>
      <div className="dashboard-cards">
        <div className="dashboard-card">
          <span className="card-value">{totalCount > 0 ? Math.round(avgScore) : '—'}</span>
          <span className="card-label">综合评分（多源数据聚合）</span>
        </div>
        <div className="dashboard-card">
          <span className="card-value">{totalCount}</span>
          <span className="card-label">劳动实践次数</span>
        </div>
        <div className="dashboard-card">
          <span className="card-value card-grade">{aiGrade}</span>
          <span className="card-label">AI 智能评估等级</span>
        </div>
      </div>
    </div>
  )
}

export default EvaluationDashboard
