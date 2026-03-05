import type { Scene } from '../../../data/scenes'

interface SceneViewerProps {
  selectedScene: Scene | null
}

function SceneViewer({ selectedScene }: SceneViewerProps) {
  if (!selectedScene) {
    return (
      <div className="scene-viewer">
        <div className="viewer-placeholder">
          <span>3D 虚拟仿真场景</span>
          <p>选择左侧场景进入体验</p>
        </div>
      </div>
    )
  }

  if (selectedScene.url) {
    const cropLeft = selectedScene.cropLeft ?? 0
    return (
      <div className="scene-viewer">
        {cropLeft > 0 ? (
          <div className="viewer-iframe-wrap viewer-crop">
            <iframe
              src={selectedScene.url}
              title={selectedScene.name}
              className="viewer-iframe"
              style={{ transform: `translateX(-${cropLeft}%)` }}
              allowFullScreen
            />
          </div>
        ) : (
          <iframe
            src={selectedScene.url}
            title={selectedScene.name}
            className="viewer-iframe"
            allowFullScreen
          />
        )}
      </div>
    )
  }

  return (
    <div className="scene-viewer">
      <div className="viewer-placeholder">
        <span>{selectedScene.name}</span>
        <p>场景开发中，敬请期待</p>
      </div>
    </div>
  )
}

export default SceneViewer
