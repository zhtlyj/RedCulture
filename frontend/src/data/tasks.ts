export type TaskStatus = '待处理' | '进行中' | '已完成'
export type TaskCategory = '城市建设' | '海岛改造' | '红色基地'
export type TaskPriority = '高' | '中' | '低'

export interface Task {
  id: number
  title: string
  category: TaskCategory
  priority: TaskPriority
  assignee: string
  status: TaskStatus
  description?: string
  createdAt: string
}

/** 模拟成员及擅长领域，用于 AI 智能分配 */
export const taskMembers: { name: string; skills: TaskCategory[] }[] = [
  { name: '张三', skills: ['城市建设', '海岛改造'] },
  { name: '李四', skills: ['海岛改造', '红色基地'] },
  { name: '王五', skills: ['城市建设', '红色基地'] },
  { name: '赵六', skills: ['红色基地', '城市建设'] },
  { name: '钱七', skills: ['海岛改造', '城市建设'] },
]

/** AI 智能分配：按任务类型匹配最擅长成员 */
export function aiAssignTask(category: TaskCategory): string {
  const candidates = taskMembers.filter((m) => m.skills.includes(category))
  if (candidates.length === 0) return taskMembers[0].name
  return candidates[Math.floor(Math.random() * candidates.length)].name
}

export const initialTasks: Task[] = [
  {
    id: 1,
    title: '城市道路绿化养护',
    category: '城市建设',
    priority: '中',
    assignee: '待分配',
    status: '待处理',
    description: '虚拟仿真城市建设场景道路绿化区养护',
    createdAt: '2025-03-01',
  },
  {
    id: 2,
    title: '海岛基础设施改造',
    category: '海岛改造',
    priority: '高',
    assignee: '张三',
    status: '进行中',
    description: '海岛改造虚拟场景基础设施搭建与维护',
    createdAt: '2025-03-02',
  },
  {
    id: 3,
    title: '红色基地讲解服务',
    category: '红色基地',
    priority: '高',
    assignee: '赵六',
    status: '进行中',
    description: '红色基地参观场景志愿讲解与秩序维护',
    createdAt: '2025-03-03',
  },
  {
    id: 4,
    title: '城市公共设施维护',
    category: '城市建设',
    priority: '中',
    assignee: '待分配',
    status: '待处理',
    description: '城市建设虚拟场景公共设施日常维护',
    createdAt: '2025-03-04',
  },
  {
    id: 5,
    title: '红旗渠精神学习实践',
    category: '红色基地',
    priority: '高',
    assignee: '李四',
    status: '已完成',
    description: '红色基地参观与劳动体验',
    createdAt: '2025-02-28',
  },
]
