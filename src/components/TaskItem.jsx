import { useState } from 'react'

function TaskItem({ task, onToggle, onEdit, onDelete }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editValue, setEditValue] = useState(task.description)

  const handleSaveEdit = () => {
    const trimmedValue = editValue.trim()
    
    if (trimmedValue === '') {
      alert('Task description cannot be empty')
      return
    }

    if (trimmedValue !== task.description) {
      onEdit(trimmedValue)
    }
    
    setIsEditing(false)
  }

  const handleCancelEdit = () => {
    setEditValue(task.description)
    setIsEditing(false)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSaveEdit()
    } else if (e.key === 'Escape') {
      handleCancelEdit()
    }
  }

  return (
    <li className={`task-item ${task.completed ? 'completed' : ''}`}>
      <div className="task-content">
        <input
          type="checkbox"
          className="task-checkbox"
          checked={task.completed}
          onChange={onToggle}
          aria-label={`Mark "${task.description}" as ${task.completed ? 'incomplete' : 'complete'}`}
        />
        
        {isEditing ? (
          <input
            type="text"
            className="task-edit-input"
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
          />
        ) : (
          <span className="task-description">{task.description}</span>
        )}
      </div>

      <div className="task-actions">
        {isEditing ? (
          <>
            <button
              className="btn-save"
              onClick={handleSaveEdit}
              title="Save changes"
            >
              Save
            </button>
            <button
              className="btn-cancel"
              onClick={handleCancelEdit}
              title="Cancel editing"
            >
              Cancel
            </button>
          </>
        ) : (
          <>
            <button
              className="btn-edit"
              onClick={() => setIsEditing(true)}
              title="Edit task"
              disabled={task.completed}
            >
              Edit
            </button>
            <button
              className="btn-delete"
              onClick={onDelete}
              title="Delete task"
            >
              Delete
            </button>
          </>
        )}
      </div>
    </li>
  )
}

export default TaskItem
