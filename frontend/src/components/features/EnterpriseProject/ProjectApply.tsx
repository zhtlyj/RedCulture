import type { ProjectApplication } from '../../../data/enterpriseProjects'

interface ProjectApplyProps {
  applications: ProjectApplication[]
}

function ProjectApply({ applications }: ProjectApplyProps) {
  const sorted = [...applications].sort(
    (a, b) => new Date(b.appliedAt).getTime() - new Date(a.appliedAt).getTime()
  )

  return (
    <div className="project-apply">
      <h3>我的申请 <span className="apply-count">（{applications.length} 条）</span></h3>
      {sorted.length === 0 ? (
        <p className="empty-tip">暂无申请记录，请先申请对接项目</p>
      ) : (
        <ul className="apply-list">
          {sorted.map((a) => (
            <li key={a.id} className="apply-item">
              <div className="apply-main">
                <strong>{a.projectName}</strong>
                <span className="apply-enterprise">{a.enterprise}</span>
                <span className={`apply-status apply-status-${a.status}`}>{a.status}</span>
              </div>
              <span className="apply-date">{a.appliedAt.slice(0, 10)}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default ProjectApply
