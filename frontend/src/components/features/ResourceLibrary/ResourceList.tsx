import type { ResourceCase } from '../../../data/resourceCases'

interface ResourceListProps {
  cases: ResourceCase[]
  onSelect: (c: ResourceCase) => void
}

function ResourceList({ cases, onSelect }: ResourceListProps) {
  return (
    <div className="resource-list">
      <h3>案例列表 <span className="list-count">（共 {cases.length} 条）</span></h3>
      {cases.length === 0 ? (
        <p className="resource-empty">暂无匹配案例，请调整筛选条件</p>
      ) : (
        <ul className="resource-items">
          {cases.map((r) => (
            <li key={r.id} className="resource-item">
              <div className="item-main">
                <span className="item-title">{r.title}</span>
                <span className="item-tags">{r.category} · {r.period}</span>
                <p className="item-desc">{r.description.length > 60 ? `${r.description.slice(0, 60)}...` : r.description}</p>
              </div>
              <button type="button" className="item-btn" onClick={() => onSelect(r)}>
                查看详情
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default ResourceList
