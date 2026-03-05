import { useState } from 'react'
import type { TaskCategory, TaskPriority } from '../../../data/tasks'

interface TaskCreateProps {
  onSubmit: (data: { title: string; category: TaskCategory; priority: TaskPriority; aiAssign: boolean }) => void
}

const categories: TaskCategory[] = ['城市建设', '海岛改造', '红色基地']
const priorities: TaskPriority[] = ['高', '中', '低']

function TaskCreate({ onSubmit }: TaskCreateProps) {
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState<TaskCategory>('城市建设')
  const [priority, setPriority] = useState<TaskPriority>('中')
  const [aiAssign, setAiAssign] = useState(true)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const trimmed = title.trim()
    if (!trimmed) return
    onSubmit({ title: trimmed, category, priority, aiAssign })
    setTitle('')
    setCategory('城市建设')
    setPriority('中')
  }

  return (
    <div className="task-create">
      <h3>创建任务</h3>
      <form className="task-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="任务名称"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <select value={category} onChange={(e) => setCategory(e.target.value as TaskCategory)}>
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <select value={priority} onChange={(e) => setPriority(e.target.value as TaskPriority)}>
          {priorities.map((p) => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
        <label className="task-form-check">
          <input
            type="checkbox"
            checked={aiAssign}
            onChange={(e) => setAiAssign(e.target.checked)}
          />
          <span>AI 智能分配执行人</span>
        </label>
        <button type="submit">AI 智能分配</button>
      </form>
    </div>
  )
}

export default TaskCreate
