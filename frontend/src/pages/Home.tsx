import { Link } from 'react-router-dom'

const features = [
  { path: '/resource-library', title: '红色劳动案例数字资源库', desc: '传承红色精神，海量典型案例数字化呈现', tag: '红色文化' },
  { path: '/virtual-simulation', title: '虚拟仿真劳动场景', desc: 'AI驱动沉浸式3D场景，劳动教育安全高效实训', tag: '劳动教育' },
  { path: '/task-manager', title: '智能任务分配系统', desc: 'AI智能匹配，个性化劳动任务推荐与分配', tag: 'AI赋能' },
  { path: '/enterprise-project', title: '企业真实项目对接', desc: '红色精神引领，校企联动真实劳动项目实践', tag: '劳动教育' },
  { path: '/evaluation-feedback', title: '智能评价反馈', desc: 'AI数据驱动劳动素养评估', tag: 'AI赋能' },
  { path: '/growth-profile', title: '动态成长画像', desc: 'AI生成劳动素养发展曲线', tag: '劳动教育' },
]

function Home() {
  return (
    <div className="page-home">
      <section className="hero">
        <div className="hero-theme-badge">红色文化 · AI赋能 · 劳动教育</div>
        <h1 className="hero-title">劳动教育数字平台</h1>
        <p className="hero-subtitle">传承红色基因 · 智慧赋能劳动</p>
        <p className="hero-desc">以红色文化铸魂育人，以AI技术赋能劳动教育，构建新时代劳动教育新生态</p>
      </section>
      <section className="feature-grid">
        <h2 className="section-title">平台功能 · 红色文化 · AI赋能 · 劳动教育</h2>
        <div className="feature-cards">
          {features.map(({ path, title, desc, tag }) => (
            <Link key={path} to={path} className="feature-card">
              <span className="card-tag">{tag}</span>
              <h3>{title}</h3>
              <p>{desc}</p>
              <span className="card-arrow">→</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Home
