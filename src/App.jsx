import { useState, useEffect, useRef } from 'react'
import './App.css'
import TaskInputCard from './components/TaskInputCard'
import TaskStatsCard from './components/TaskStatsCard'
import FilterButtons from './components/FilterButtons'
import TaskList from './components/TaskList'

function App() {
  // Initialize state directly from localStorage
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('tasks')
    if (savedTasks) {
      try {
        return JSON.parse(savedTasks)
      } catch (error) {
        console.error('Failed to load tasks from localStorage:', error)
        return []
      }
    }
    return []
  })
  const [filter, setFilter] = useState('all')
  const isInitialMount = useRef(true)

  // Skip saving on initial mount, then save on every change
  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false
      return
    }
    localStorage.setItem('tasks', JSON.stringify(tasks))
  }, [tasks])

  // Add a new task
  const addTask = (description) => {
    const newTask = {
      id: Date.now(), // Simple unique ID
      description,
      completed: false,
      createdAt: new Date().toISOString(),
    }
    setTasks([...tasks, newTask])
  }

  // Toggle task completion status
  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    )
  }

  // Edit task description
  const editTask = (id, newDescription) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, description: newDescription } : task
      )
    )
  }

  // Delete a task
  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id))
  }

  // Clear all completed tasks
  const clearCompleted = () => {
    setTasks(tasks.filter((task) => !task.completed))
  }

  // Filter tasks based on current filter
  const filteredTasks = tasks.filter((task) => {
    if (filter === 'active') return !task.completed
    if (filter === 'completed') return task.completed
    return true // 'all'
  })

  // Count active tasks
  const activeCount = tasks.filter((task) => !task.completed).length

  return (
    <div className="app-wrapper">
      <div className="left-column">
        <TaskInputCard onAddTask={addTask} />
        <TaskStatsCard totalTasks={tasks.length} completedTasks={tasks.filter((task) => task.completed).length} />
      </div>

      <div className="app-container task-list-container">
        <div className="app-main">
          <FilterButtons currentFilter={filter} onFilterChange={setFilter} />

          <TaskList
            tasks={filteredTasks}
            onToggleTask={toggleTask}
            onEditTask={editTask}
            onDeleteTask={deleteTask}
          />

          <div className="task-stats">
            <span className="active-count">{activeCount} active task{activeCount !== 1 ? 's' : ''}</span>
            {tasks.some((task) => task.completed) && (
              <button onClick={clearCompleted} className="clear-completed-btn">
                Clear Completed
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
