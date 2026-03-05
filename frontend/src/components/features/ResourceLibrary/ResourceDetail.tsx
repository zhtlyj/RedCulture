import type { ResourceCase } from '../../../data/resourceCases'

interface ResourceDetailProps {
  case: ResourceCase
  onClose: () => void
}

function ResourceDetail({ case: item, onClose }: ResourceDetailProps) {
  return (
    <div className="resource-detail-overlay" onClick={onClose}>
      <div className="resource-detail-modal" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="detail-close" onClick={onClose} aria-label="关闭">
          ×
        </button>
        <div className="detail-header">
          <span className="detail-tag">{item.category}</span>
          <span className="detail-period">{item.period}</span>
        </div>
        <h2 className="detail-title">{item.title}</h2>
        <div className="detail-tags">
          {item.tags.map((tag) => (
            <span key={tag} className="detail-tag-item">{tag}</span>
          ))}
        </div>
        <div className="detail-content">
          <p>{item.description}</p>
          {item.source && (
            <p className="detail-source">来源：{item.source}</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default ResourceDetail
