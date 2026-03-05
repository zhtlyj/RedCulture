import { useState, useMemo, useCallback } from 'react'
import EvaluationDashboard from '../../components/features/EvaluationFeedback/EvaluationDashboard'
import FeedbackForm from '../../components/features/EvaluationFeedback/FeedbackForm'
import EvaluationHistory from '../../components/features/EvaluationFeedback/EvaluationHistory'
import {
  type Evaluation,
  type EvaluationType,
  initialEvaluations,
  getAiGrade,
} from '../../data/evaluations'

function EvaluationFeedback() {
  const [evaluations, setEvaluations] = useState<Evaluation[]>(initialEvaluations)

  const { avgScore, totalCount, aiGrade } = useMemo(() => {
    const count = evaluations.length
    const avg = count > 0
      ? evaluations.reduce((sum, e) => sum + e.score, 0) / count
      : 0
    return {
      avgScore: avg,
      totalCount: count,
      aiGrade: getAiGrade(avg),
    }
  }, [evaluations])

  const handleSubmit = useCallback(
    (data: { type: EvaluationType; score: number; feedback: string }) => {
      const today = new Date().toISOString().slice(0, 10)
      const newEval: Evaluation = {
        id: Date.now(),
        date: today,
        type: data.type,
        score: data.score,
        feedback: data.feedback,
        createdAt: new Date().toISOString(),
      }
      setEvaluations((prev) => [newEval, ...prev])
    },
    []
  )

  return (
    <div className="page-module">
      <header className="module-header">
        <span className="module-tag">AI赋能</span>
        <h1>智能评价反馈</h1>
        <p>AI数据驱动 + 智能辅助决策 · 从人工打分升级为多源数据智能评估</p>
      </header>
      <div className="module-body">
        <EvaluationDashboard
          avgScore={avgScore}
          totalCount={totalCount}
          aiGrade={aiGrade}
        />
        <div className="evaluation-layout">
          <FeedbackForm onSubmit={handleSubmit} />
          <EvaluationHistory evaluations={evaluations} />
        </div>
      </div>
    </div>
  )
}

export default EvaluationFeedback
