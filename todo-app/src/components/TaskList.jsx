import TaskItem from './TaskItem'

function TaskList({ tasks, onToggleTask, onEditTask, onDeleteTask }) {
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <p>No tasks to show</p>
      </div>
    )
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={() => onToggleTask(task.id)}
          onEdit={(newDescription) => onEditTask(task.id, newDescription)}
          onDelete={() => onDeleteTask(task.id)}
        />
      ))}
    </ul>
  )
}

export default TaskList
