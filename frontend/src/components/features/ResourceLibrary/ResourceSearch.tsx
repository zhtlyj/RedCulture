interface ResourceSearchProps {
  keyword: string
  onKeywordChange: (v: string) => void
  onSearch: (v: string) => void
}

function ResourceSearch({ keyword, onKeywordChange, onSearch }: ResourceSearchProps) {
  return (
    <div className="resource-search">
      <input
        type="search"
        placeholder="搜索案例名称、描述、标签..."
        className="search-input"
        value={keyword}
        onChange={(e) => onKeywordChange(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && onSearch(keyword)}
      />
      <button type="button" className="search-btn" onClick={() => onSearch(keyword)}>
        搜索
      </button>
    </div>
  )
}

export default ResourceSearch
