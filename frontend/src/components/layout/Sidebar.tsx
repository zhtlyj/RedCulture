import { NavLink } from 'react-router-dom'

const navItems = [
  { path: '/resource-library', label: '红色劳动案例数字资源库', icon: '📚' },
  { path: '/virtual-simulation', label: '虚拟仿真劳动场景', icon: '🖥️' },
  { path: '/task-manager', label: '智能任务分配系统', icon: '📋' },
  { path: '/enterprise-project', label: '企业真实项目对接', icon: '🏢' },
  { path: '/evaluation-feedback', label: '智能评价反馈', icon: '📊' },
  { path: '/growth-profile', label: '动态成长画像', icon: '📈' },
]

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-theme">红色文化 · AI赋能 · 劳动教育</div>
      <h3 className="sidebar-title">平台功能</h3>
      <nav className="sidebar-nav">
        {navItems.map(({ path, label, icon }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? 'active' : ''}`
            }
          >
            <span className="link-icon">{icon}</span>
            <span className="link-text">{label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar
