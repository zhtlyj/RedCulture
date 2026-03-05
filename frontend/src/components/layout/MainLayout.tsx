import Header from './Header'
import Sidebar from './Sidebar'
import Footer from './Footer'
import TechBackground from './TechBackground'

interface MainLayoutProps {
  children: React.ReactNode
}

function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="main-layout">
      <TechBackground />
      <Header />
      <div className="layout-body">
        <Sidebar />
        <main className="main-content">{children}</main>
      </div>
      <Footer />
    </div>
  )
}

export default MainLayout
