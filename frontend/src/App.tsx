import { Routes, Route } from 'react-router-dom'
import MainLayout from './components/layout/MainLayout'
import Home from './pages/Home'
import ResourceLibrary from './pages/features/ResourceLibrary'
import VirtualSimulation from './pages/features/VirtualSimulation'
import TaskManager from './pages/features/TaskManager'
import EnterpriseProject from './pages/features/EnterpriseProject'
import EvaluationFeedback from './pages/features/EvaluationFeedback'
import GrowthProfile from './pages/features/GrowthProfile'

function App() {
  return (
    <MainLayout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/resource-library" element={<ResourceLibrary />} />
        <Route path="/virtual-simulation" element={<VirtualSimulation />} />
        <Route path="/task-manager" element={<TaskManager />} />
        <Route path="/enterprise-project" element={<EnterpriseProject />} />
        <Route path="/evaluation-feedback" element={<EvaluationFeedback />} />
        <Route path="/growth-profile" element={<GrowthProfile />} />
      </Routes>
    </MainLayout>
  )
}

export default App
