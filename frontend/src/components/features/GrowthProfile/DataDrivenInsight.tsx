function DataDrivenInsight() {
  const insights = [
    {
      title: '数据驱动',
      desc: '汇聚劳动实践、任务完成、评价反馈等多源数据，构建客观评价体系',
      icon: '📈',
    },
    {
      title: '智能辅助决策',
      desc: 'AI 分析成长趋势，自动生成改进建议与个性化发展路径',
      icon: '🤖',
    },
    {
      title: '告别人工打分',
      desc: '从主观评分升级为多维度量化指标，评价更科学、更公正',
      icon: '✓',
    },
  ]

  return (
    <div className="data-driven-insight">
      <h3>评价升级：数据驱动 + 智能辅助决策</h3>
      <p className="insight-intro">从「人工打分」升级为「数据驱动 + 智能辅助决策」</p>
      <div className="insight-cards">
        {insights.map((item) => (
          <div key={item.title} className="insight-card">
            <span className="insight-icon">{item.icon}</span>
            <h4>{item.title}</h4>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default DataDrivenInsight
