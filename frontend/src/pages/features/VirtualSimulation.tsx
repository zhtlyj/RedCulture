import { useState } from 'react'
import SceneSelector from '../../components/features/VirtualSimulation/SceneSelector'
import SceneViewer from '../../components/features/VirtualSimulation/SceneViewer'
import SceneControls from '../../components/features/VirtualSimulation/SceneControls'
import type { Scene } from '../../data/scenes'

function VirtualSimulation() {
  const [selectedScene, setSelectedScene] = useState<Scene | null>(null)
  const [isFullscreen, setIsFullscreen] = useState(false)

  return (
    <div className="page-module">
      <header className="module-header">
        <span className="module-tag">AI赋能</span>
        <h1>虚拟仿真劳动场景</h1>
        <p>AI驱动沉浸式3D场景 · 安全高效实训体验</p>
      </header>
      <div className="module-body simulation-layout">
        <aside className="simulation-sidebar">
          <SceneSelector
            selectedId={selectedScene?.id ?? null}
            onSelect={setSelectedScene}
          />
        </aside>
        <div className="simulation-main">
          <SceneViewer selectedScene={selectedScene} />
          <SceneControls
            selectedScene={selectedScene}
            isFullscreen={isFullscreen}
            onStartTraining={() => selectedScene?.url && setIsFullscreen(true)}
            onExitFullscreen={() => setIsFullscreen(false)}
          />
        </div>
      </div>
      {isFullscreen && selectedScene?.url && (
        <div className="scene-fullscreen-overlay">
          <div
            className={`scene-fullscreen-wrap ${(selectedScene.cropLeft ?? 0) > 0 ? 'scene-fullscreen-crop' : ''}`}
          >
            <iframe
              src={selectedScene.url}
              title={selectedScene.name}
              className="scene-fullscreen-iframe"
              style={
                (selectedScene.cropLeft ?? 0) > 0
                  ? { transform: `translateX(-${selectedScene.cropLeft}%)` }
                  : undefined
              }
              allowFullScreen
            />
          </div>
          <button
            type="button"
            className="scene-fullscreen-exit"
            onClick={() => setIsFullscreen(false)}
          >
            退出全屏
          </button>
        </div>
      )}
    </div>
  )
}

export default VirtualSimulation
