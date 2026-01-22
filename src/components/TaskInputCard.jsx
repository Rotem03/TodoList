import TaskInput from './TaskInput'

function TaskInputCard({ onAddTask }) {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>📋 Todo List</h1>
        <p className="subtitle">Keep track of your tasks</p>
      </header>

      <main className="app-main">
        <TaskInput onAddTask={onAddTask} />
      </main>
    </div>
  )
}

export default TaskInputCard
