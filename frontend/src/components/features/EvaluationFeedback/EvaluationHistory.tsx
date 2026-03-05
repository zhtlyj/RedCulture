import type { Evaluation } from '../../../data/evaluations'

interface EvaluationHistoryProps {
  evaluations: Evaluation[]
}

function EvaluationHistory({ evaluations }: EvaluationHistoryProps) {
  const sorted = [...evaluations].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  )

  return (
    <div className="evaluation-history">
      <h3>评价历史 <span className="history-count">（共 {evaluations.length} 条）</span></h3>
      {sorted.length === 0 ? (
        <p className="history-empty">暂无评价记录，请先提交反馈</p>
      ) : (
        <ul className="history-list">
          {sorted.map((h) => (
            <li key={h.id} className="history-item">
              <span className="history-date">{h.date}</span>
              <span className="history-type">{h.type}</span>
              <span className="score">{h.score} 分</span>
              <span className="history-feedback">{h.feedback}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default EvaluationHistory
