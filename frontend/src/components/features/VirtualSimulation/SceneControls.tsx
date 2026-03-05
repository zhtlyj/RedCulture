import type { Scene } from '../../../data/scenes'

interface SceneControlsProps {
  selectedScene: Scene | null
  isFullscreen: boolean
  onStartTraining: () => void
  onExitFullscreen: () => void
}

function SceneControls({
  selectedScene,
  isFullscreen,
  onStartTraining,
  onExitFullscreen,
}: SceneControlsProps) {
  const canStart = selectedScene?.url != null

  return (
    <div className="scene-controls">
      <button
        type="button"
        onClick={onStartTraining}
        disabled={!canStart}
      >
        开始实训
      </button>
      <button type="button" disabled>
        重置场景
      </button>
      <button
        type="button"
        onClick={onExitFullscreen}
        className={isFullscreen ? 'active' : ''}
      >
        {isFullscreen ? '退出全屏' : '退出场景'}
      </button>
    </div>
  )
}

export default SceneControls
