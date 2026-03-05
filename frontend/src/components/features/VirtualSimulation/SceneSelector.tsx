import type { Scene } from '../../../data/scenes'
import { scenes } from '../../../data/scenes'

interface SceneSelectorProps {
  selectedId: number | null
  onSelect: (scene: Scene) => void
}

function SceneSelector({ selectedId, onSelect }: SceneSelectorProps) {
  return (
    <div className="scene-selector">
      <h3>场景列表</h3>
      <ul className="scene-list">
        {scenes.map((s) => (
          <li
            key={s.id}
            className={`scene-item ${s.status === '开发中' ? 'disabled' : ''} ${selectedId === s.id ? 'active' : ''}`}
            onClick={() => s.status === '可用' && onSelect(s)}
          >
            <span>{s.name}</span>
            <span className="scene-status">{s.status}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default SceneSelector
