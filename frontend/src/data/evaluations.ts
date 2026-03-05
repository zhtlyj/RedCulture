export type EvaluationType = '城市建设评价' | '海岛改造评价' | '红色基地评价'

export interface Evaluation {
  id: number
  date: string
  type: EvaluationType
  score: number
  feedback: string
  createdAt: string
}

export const initialEvaluations: Evaluation[] = [
  { id: 1, date: '2025-03-01', type: '城市建设评价', score: 88, feedback: '城市建设虚拟场景道路绿化养护表现优秀，态度认真', createdAt: '2025-03-01T10:00:00' },
  { id: 2, date: '2025-02-28', type: '海岛改造评价', score: 82, feedback: '海岛改造实践成果质量良好，可改进细节', createdAt: '2025-02-28T14:30:00' },
  { id: 3, date: '2025-02-25', type: '红色基地评价', score: 92, feedback: '红色基地讲解服务态度积极，团队协作好', createdAt: '2025-02-25T09:00:00' },
]

/** AI 智能评估等级：基于综合评分 */
export function getAiGrade(avgScore: number): string {
  if (avgScore >= 90) return '优秀'
  if (avgScore >= 80) return '良好'
  if (avgScore >= 70) return '合格'
  if (avgScore >= 60) return '待提高'
  return '需努力'
}
