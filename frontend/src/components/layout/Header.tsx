import { Link } from 'react-router-dom'

function Header() {
  return (
    <header className="header">
      <Link to="/" className="header-logo">
        <span className="logo-icon">◆</span>
        <div className="logo-text-wrap">
          <span className="logo-text">红色文化 + AI赋能</span>
          <span className="logo-sub">劳动教育数字平台 · 传承红色基因 · 智慧赋能劳动</span>
        </div>
      </Link>
      <nav className="header-nav">
        <Link to="/" className="nav-link">首页</Link>
      </nav>
    </header>
  )
}

export default Header
