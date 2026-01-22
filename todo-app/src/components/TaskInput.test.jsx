import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import TaskInput from './TaskInput'

describe('TaskInput Component', () => {
  it('renders input field and add button', () => {
    const mockAddTask = vi.fn()
    render(<TaskInput onAddTask={mockAddTask} />)
    
    expect(screen.getByPlaceholderText('Add a new task...')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /add task/i })).toBeInTheDocument()
  })

  it('updates input value when user types', async () => {
    const user = userEvent.setup()
    const mockAddTask = vi.fn()
    render(<TaskInput onAddTask={mockAddTask} />)
    
    const input = screen.getByPlaceholderText('Add a new task...')
    await user.type(input, 'Buy groceries')
    
    expect(input.value).toBe('Buy groceries')
  })

  it('calls onAddTask when form is submitted with text', async () => {
    const user = userEvent.setup()
    const mockAddTask = vi.fn()
    render(<TaskInput onAddTask={mockAddTask} />)
    
    const input = screen.getByPlaceholderText('Add a new task...')
    const button = screen.getByRole('button', { name: /add task/i })
    
    await user.type(input, 'Test task')
    await user.click(button)
    
    expect(mockAddTask).toHaveBeenCalledWith('Test task')
    expect(mockAddTask).toHaveBeenCalledTimes(1)
  })

  it('clears input field after successful submission', async () => {
    const user = userEvent.setup()
    const mockAddTask = vi.fn()
    render(<TaskInput onAddTask={mockAddTask} />)
    
    const input = screen.getByPlaceholderText('Add a new task...')
    
    await user.type(input, 'Test task')
    await user.click(screen.getByRole('button', { name: /add task/i }))
    
    expect(input.value).toBe('')
  })

  it('shows alert when trying to submit empty input', async () => {
    const user = userEvent.setup()
    const mockAddTask = vi.fn()
    const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {})
    
    render(<TaskInput onAddTask={mockAddTask} />)
    
    await user.click(screen.getByRole('button', { name: /add task/i }))
    
    expect(alertSpy).toHaveBeenCalledWith('Please enter a task description')
    expect(mockAddTask).not.toHaveBeenCalled()
    
    alertSpy.mockRestore()
  })

  it('submits form when Enter key is pressed', async () => {
    const user = userEvent.setup()
    const mockAddTask = vi.fn()
    render(<TaskInput onAddTask={mockAddTask} />)
    
    const input = screen.getByPlaceholderText('Add a new task...')
    
    await user.type(input, 'Task{Enter}')
    
    expect(mockAddTask).toHaveBeenCalledWith('Task')
  })
})
