import { useState } from 'react'
import type { EvaluationType } from '../../../data/evaluations'

interface FeedbackFormProps {
  onSubmit: (data: { type: EvaluationType; score: number; feedback: string }) => void
}

const evaluationTypes: EvaluationType[] = ['城市建设评价', '海岛改造评价', '红色基地评价']

function FeedbackForm({ onSubmit }: FeedbackFormProps) {
  const [type, setType] = useState<EvaluationType>('城市建设评价')
  const [score, setScore] = useState(85)
  const [feedback, setFeedback] = useState('')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const trimmed = feedback.trim()
    if (!trimmed) return
    onSubmit({ type, score, feedback: trimmed })
    setFeedback('')
    setScore(85)
  }

  return (
    <div className="feedback-form">
      <h3>提交反馈</h3>
      <form onSubmit={handleSubmit}>
        <select value={type} onChange={(e) => setType(e.target.value as EvaluationType)}>
          {evaluationTypes.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
        <div className="feedback-score-group">
          <label>评分</label>
          <input
            type="range"
            min={0}
            max={100}
            value={score}
            onChange={(e) => setScore(Number(e.target.value))}
            className="feedback-score-slider"
          />
          <span className="feedback-score-value">{score} 分</span>
        </div>
        <textarea
          placeholder="请输入该实践场景的反馈内容..."
          rows={4}
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
        />
        <button type="submit">提交</button>
      </form>
    </div>
  )
}

export default FeedbackForm
