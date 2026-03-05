import type { EnterpriseProject } from '../../../data/enterpriseProjects'

interface ProjectMatchProps {
  recommended: EnterpriseProject[]
  onGetRecommend: () => void
}

function ProjectMatch({ recommended, onGetRecommend }: ProjectMatchProps) {
  return (
    <div className="project-match">
      <h3>AI 智能匹配</h3>
      <p>根据虚拟仿真场景与劳动实践方向，为您推荐适合的企业项目</p>
      <button type="button" onClick={onGetRecommend}>
        获取推荐
      </button>
      {recommended.length > 0 && (
        <div className="project-match-result">
          <span className="match-tip">为您推荐 {recommended.length} 个项目</span>
        </div>
      )}
    </div>
  )
}

export default ProjectMatch
