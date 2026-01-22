import { useState } from 'react'

function TaskInput({ onAddTask }) {
  const [input, setInput] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Trim whitespace and validate input
    const trimmedInput = input.trim()
    if (trimmedInput === '') {
      alert('Please enter a task description')
      return
    }

    // Add the task
    onAddTask(trimmedInput)
    
    // Clear the input field
    setInput('')
  }

  const handleChange = (e) => {
    setInput(e.target.value)
  }

  return (
    <form className="task-input-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="task-input"
        placeholder="Add a new task..."
        value={input}
        onChange={handleChange}
        autoFocus
      />
      <button type="submit" className="add-btn">
        Add Task
      </button>
    </form>
  )
}

export default TaskInput
