interface ResourceFilterProps {
  category: string
  period: string
  onCategoryChange: (v: string) => void
  onPeriodChange: (v: string) => void
}

const categories = ['全部', '农业劳动', '工业劳动', '服务劳动', '红色基地']
const periods = ['全部', '革命时期', '建设时期', '改革开放', '新时代']

function ResourceFilter({ category, period, onCategoryChange, onPeriodChange }: ResourceFilterProps) {
  return (
    <div className="resource-filter">
      <div className="filter-group">
        <label>分类</label>
        <select
          className="filter-select"
          value={category}
          onChange={(e) => onCategoryChange(e.target.value)}
        >
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>
      <div className="filter-group">
        <label>时期</label>
        <select
          className="filter-select"
          value={period}
          onChange={(e) => onPeriodChange(e.target.value)}
        >
          {periods.map((p) => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
      </div>
    </div>
  )
}

export default ResourceFilter
