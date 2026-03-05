export type ProjectStatus = '招募中' | '进行中' | '已结束'
export type ProjectCategory = '城市建设' | '海岛改造' | '红色基地'

export interface EnterpriseProject {
  id: number
  name: string
  enterprise: string
  category: ProjectCategory
  status: ProjectStatus
  description?: string
  slots: number
}

export interface ProjectApplication {
  id: number
  projectId: number
  projectName: string
  enterprise: string
  status: '待审核' | '已通过' | '已拒绝'
  appliedAt: string
}

export const enterpriseProjects: EnterpriseProject[] = [
  {
    id: 1,
    name: '智慧城市建设实践',
    enterprise: '某城建科技公司',
    category: '城市建设',
    status: '招募中',
    description: '参与城市绿化、公共设施维护等真实项目',
    slots: 5,
  },
  {
    id: 2,
    name: '海岛生态改造项目',
    enterprise: '某海洋开发企业',
    category: '海岛改造',
    status: '招募中',
    description: '海岛基础设施改造与生态保护实践',
    slots: 3,
  },
  {
    id: 3,
    name: '红色基地志愿讲解',
    enterprise: '某红色教育基地',
    category: '红色基地',
    status: '招募中',
    description: '红色基地参观场景讲解与秩序维护',
    slots: 8,
  },
  {
    id: 4,
    name: '城市道路养护实训',
    enterprise: '某市政工程公司',
    category: '城市建设',
    status: '进行中',
    description: '道路绿化养护、设施维护实训',
    slots: 0,
  },
  {
    id: 5,
    name: '红旗渠精神传承实践',
    enterprise: '红旗渠纪念馆',
    category: '红色基地',
    status: '进行中',
    description: '纪念馆参观引导与劳动体验',
    slots: 0,
  },
]

/** AI 智能匹配：按分类推荐项目 */
export function getRecommendedProjects(category?: ProjectCategory): EnterpriseProject[] {
  const recruiting = enterpriseProjects.filter((p) => p.status === '招募中' && p.slots > 0)
  if (category) {
    const match = recruiting.filter((p) => p.category === category)
    return match.length > 0 ? match : recruiting
  }
  return recruiting
}
