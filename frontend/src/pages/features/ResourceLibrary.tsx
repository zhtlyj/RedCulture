import { useState, useMemo } from 'react'
import ResourceSearch from '../../components/features/ResourceLibrary/ResourceSearch'
import ResourceList from '../../components/features/ResourceLibrary/ResourceList'
import ResourceFilter from '../../components/features/ResourceLibrary/ResourceFilter'
import ResourceDetail from '../../components/features/ResourceLibrary/ResourceDetail'
import ResourceStats from '../../components/features/ResourceLibrary/ResourceStats'
import { resourceCases } from '../../data/resourceCases'

function ResourceLibrary() {
  const [category, setCategory] = useState('全部')
  const [period, setPeriod] = useState('全部')
  const [keyword, setKeyword] = useState('')
  const [selectedCase, setSelectedCase] = useState<typeof resourceCases[0] | null>(null)

  const filteredCases = useMemo(() => {
    return resourceCases.filter((c) => {
      const matchCategory = category === '全部' || c.category === category
      const matchPeriod = period === '全部' || c.period === period
      const matchKeyword = !keyword.trim() ||
        c.title.includes(keyword) ||
        c.description.includes(keyword) ||
        c.tags.some((t) => t.includes(keyword))
      return matchCategory && matchPeriod && matchKeyword
    })
  }, [category, period, keyword])

  const categoryCount = useMemo(() => {
    const count: Record<string, number> = {}
    resourceCases.forEach((c) => {
      count[c.category] = (count[c.category] ?? 0) + 1
    })
    return count
  }, [])

  return (
    <div className="page-module">
      <header className="module-header">
        <span className="module-tag">红色文化</span>
        <h1>红色劳动案例数字资源库</h1>
        <p>传承红色精神 · 海量典型案例数字化呈现与检索</p>
      </header>
      <div className="module-body">
        <ResourceStats total={resourceCases.length} categoryCount={categoryCount} />
        <ResourceFilter
          category={category}
          period={period}
          onCategoryChange={setCategory}
          onPeriodChange={setPeriod}
        />
        <ResourceSearch keyword={keyword} onKeywordChange={setKeyword} onSearch={setKeyword} />
        <ResourceList
          cases={filteredCases}
          onSelect={setSelectedCase}
        />
      </div>
      {selectedCase && (
        <ResourceDetail case={selectedCase} onClose={() => setSelectedCase(null)} />
      )}
    </div>
  )
}

export default ResourceLibrary
