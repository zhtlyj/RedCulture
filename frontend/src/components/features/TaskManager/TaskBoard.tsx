import type { Task, TaskStatus } from '../../../data/tasks'

interface TaskBoardProps {
  tasks: Task[]
  onStatusChange: (id: number, status: TaskStatus) => void
  onAssign: (id: number) => void
}

const statusColumns: TaskStatus[] = ['待处理', '进行中', '已完成']

function TaskBoard({ tasks, onStatusChange, onAssign }: TaskBoardProps) {
  return (
    <div className="task-board">
      <h3>任务看板</h3>
      <div className="task-columns">
        {statusColumns.map((status) => (
          <div key={status} className="task-column">
            <h4>
              {status}
              <span className="column-count">({tasks.filter((t) => t.status === status).length})</span>
            </h4>
            {tasks
              .filter((t) => t.status === status)
              .map((t) => (
                <div key={t.id} className="task-card">
                  <div className="task-card-header">
                    <span className={`task-priority task-priority-${t.priority}`}>{t.priority}</span>
                    <span className="task-category">{t.category}</span>
                  </div>
                  <p className="task-card-title">{t.title}</p>
                  <div className="task-card-footer">
                    <span className="task-assignee">{t.assignee}</span>
                    {t.assignee === '待分配' && (
                      <button
                        type="button"
                        className="task-assign-btn"
                        onClick={() => onAssign(t.id)}
                      >
                        AI 分配
                      </button>
                    )}
                    {t.assignee !== '待分配' && status !== '已完成' && (
                      <div className="task-actions">
                        {status === '待处理' && (
                          <button
                            type="button"
                            className="task-action-btn"
                            onClick={() => onStatusChange(t.id, '进行中')}
                          >
                            开始
                          </button>
                        )}
                        {status === '进行中' && (
                          <button
                            type="button"
                            className="task-action-btn"
                            onClick={() => onStatusChange(t.id, '已完成')}
                          >
                            完成
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export default TaskBoard
