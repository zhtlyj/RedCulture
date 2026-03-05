interface TaskStatsProps {
  pending: number
  inProgress: number
  completed: number
}

function TaskStats({ pending, inProgress, completed }: TaskStatsProps) {
  return (
    <div className="task-stats">
      <div className="stat-item">
        <span className="stat-value">{pending}</span>
        <span className="stat-label">待处理</span>
      </div>
      <div className="stat-item">
        <span className="stat-value">{inProgress}</span>
        <span className="stat-label">进行中</span>
      </div>
      <div className="stat-item">
        <span className="stat-value">{completed}</span>
        <span className="stat-label">已完成</span>
      </div>
    </div>
  )
}

export default TaskStats
