import type { EnterpriseProject } from '../../../data/enterpriseProjects'

interface ProjectListProps {
  projects: EnterpriseProject[]
  applications: { projectId: number }[]
  onApply: (project: EnterpriseProject) => void
}

function ProjectList({ projects, applications, onApply }: ProjectListProps) {
  return (
    <div className="project-list">
      <h3>对接项目 <span className="project-list-count">（共 {projects.length} 个）</span></h3>
      {projects.length === 0 ? (
        <p className="project-empty">暂无对接项目</p>
      ) : (
        <ul className="project-items">
          {projects.map((p) => {
            const applied = applications.some((a) => a.projectId === p.id)
            const canApply = p.status === '招募中' && p.slots > 0 && !applied
            return (
              <li key={p.id} className="project-item">
                <div className="project-item-main">
                  <strong>{p.name}</strong>
                  <span className="project-enterprise">{p.enterprise}</span>
                  <span className="project-category">{p.category}</span>
                  {p.description && (
                    <p className="project-desc">{p.description}</p>
                  )}
                </div>
                <div className="project-item-right">
                  <span className={`project-status ${p.status}`}>{p.status}</span>
                  {canApply ? (
                    <button type="button" onClick={() => onApply(p)}>
                      申请对接
                    </button>
                  ) : applied ? (
                    <span className="project-applied">已申请</span>
                  ) : (
                    <span className="project-unavailable">
                      {p.slots === 0 ? '名额已满' : '不可申请'}
                    </span>
                  )}
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

export default ProjectList
