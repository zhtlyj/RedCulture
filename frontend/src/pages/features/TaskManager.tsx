import { useState, useCallback } from 'react'
import TaskBoard from '../../components/features/TaskManager/TaskBoard'
import TaskCreate from '../../components/features/TaskManager/TaskCreate'
import TaskStats from '../../components/features/TaskManager/TaskStats'
import {
  type Task,
  type TaskCategory,
  type TaskPriority,
  type TaskStatus,
  initialTasks,
  aiAssignTask,
} from '../../data/tasks'

function TaskManager() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks)

  const handleCreate = useCallback(
    (data: { title: string; category: TaskCategory; priority: TaskPriority; aiAssign: boolean }) => {
      const assignee = data.aiAssign ? aiAssignTask(data.category) : '待分配'
      const newTask: Task = {
        id: Date.now(),
        title: data.title,
        category: data.category,
        priority: data.priority,
        assignee,
        status: '待处理',
        createdAt: new Date().toISOString().slice(0, 10),
      }
      setTasks((prev) => [newTask, ...prev])
    },
    []
  )

  const handleStatusChange = useCallback((id: number, status: TaskStatus) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status } : t))
    )
  }, [])

  const handleAssign = useCallback((id: number) => {
    const task = tasks.find((t) => t.id === id)
    if (!task) return
    const assignee = aiAssignTask(task.category)
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, assignee } : t))
    )
  }, [tasks])

  const pending = tasks.filter((t) => t.status === '待处理').length
  const inProgress = tasks.filter((t) => t.status === '进行中').length
  const completed = tasks.filter((t) => t.status === '已完成').length

  return (
    <div className="page-module">
      <header className="module-header">
        <span className="module-tag">AI赋能</span>
        <h1>智能任务分配系统</h1>
        <p>AI智能匹配 · 个性化任务推荐与分配</p>
      </header>
      <div className="module-body">
        <TaskStats pending={pending} inProgress={inProgress} completed={completed} />
        <div className="task-layout">
          <TaskCreate onSubmit={handleCreate} />
          <TaskBoard
            tasks={tasks}
            onStatusChange={handleStatusChange}
            onAssign={handleAssign}
          />
        </div>
      </div>
    </div>
  )
}

export default TaskManager
