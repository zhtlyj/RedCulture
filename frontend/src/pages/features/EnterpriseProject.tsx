import { useState, useCallback, useMemo } from 'react'
import ProjectList from '../../components/features/EnterpriseProject/ProjectList'
import ProjectMatch from '../../components/features/EnterpriseProject/ProjectMatch'
import ProjectApply from '../../components/features/EnterpriseProject/ProjectApply'
import {
  enterpriseProjects,
  getRecommendedProjects,
  type EnterpriseProject as Project,
  type ProjectApplication,
} from '../../data/enterpriseProjects'

function EnterpriseProject() {
  const [applications, setApplications] = useState<ProjectApplication[]>([])
  const [recommended, setRecommended] = useState<Project[]>([])

  const handleGetRecommend = useCallback(() => {
    setRecommended(getRecommendedProjects())
  }, [])

  const handleApply = useCallback((project: Project) => {
    const newApp: ProjectApplication = {
      id: Date.now(),
      projectId: project.id,
      projectName: project.name,
      enterprise: project.enterprise,
      status: '待审核',
      appliedAt: new Date().toISOString(),
    }
    setApplications((prev) => [newApp, ...prev])
  }, [])

  const applicationIds = useMemo(
    () => applications.map((a) => ({ projectId: a.projectId })),
    [applications]
  )

  const displayProjects = useMemo(() => {
    return recommended.length > 0 ? recommended : enterpriseProjects
  }, [recommended])

  return (
    <div className="page-module">
      <header className="module-header">
        <span className="module-tag">红色文化</span>
        <h1>企业真实项目对接</h1>
        <p>红色精神引领 · 校企联动真实项目驱动劳动实践</p>
      </header>
      <div className="module-body">
        <ProjectMatch recommended={recommended} onGetRecommend={handleGetRecommend} />
        <ProjectList
          projects={displayProjects}
          applications={applicationIds}
          onApply={handleApply}
        />
        <ProjectApply applications={applications} />
      </div>
    </div>
  )
}

export default EnterpriseProject
