import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import FilterButtons from './FilterButtons'

describe('FilterButtons Component', () => {
  it('renders all three filter buttons', () => {
    const mockFilterChange = vi.fn()
    render(<FilterButtons currentFilter="all" onFilterChange={mockFilterChange} />)
    
    expect(screen.getByRole('button', { name: 'All' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Active' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Completed' })).toBeInTheDocument()
  })

  it('marks the current filter as active', () => {
    const mockFilterChange = vi.fn()
    const { rerender } = render(
      <FilterButtons currentFilter="all" onFilterChange={mockFilterChange} />
    )
    
    const allButton = screen.getByRole('button', { name: 'All' })
    expect(allButton).toHaveClass('active')
    
    // Rerender with different filter
    rerender(
      <FilterButtons currentFilter="active" onFilterChange={mockFilterChange} />
    )
    
    const activeButton = screen.getByRole('button', { name: 'Active' })
    expect(activeButton).toHaveClass('active')
    expect(allButton).not.toHaveClass('active')
  })

  it('calls onFilterChange with correct filter when button is clicked', async () => {
    const user = userEvent.setup()
    const mockFilterChange = vi.fn()
    render(<FilterButtons currentFilter="all" onFilterChange={mockFilterChange} />)
    
    const activeButton = screen.getByRole('button', { name: 'Active' })
    await user.click(activeButton)
    
    expect(mockFilterChange).toHaveBeenCalledWith('active')
    expect(mockFilterChange).toHaveBeenCalledTimes(1)
  })

  it('switches between different filters', async () => {
    const user = userEvent.setup()
    const mockFilterChange = vi.fn()
    const { rerender } = render(
      <FilterButtons currentFilter="all" onFilterChange={mockFilterChange} />
    )
    
    // Click Active button
    await user.click(screen.getByRole('button', { name: 'Active' }))
    expect(mockFilterChange).toHaveBeenCalledWith('active')
    
    // Update component with new filter
    rerender(
      <FilterButtons currentFilter="active" onFilterChange={mockFilterChange} />
    )
    
    // Click Completed button
    await user.click(screen.getByRole('button', { name: 'Completed' }))
    expect(mockFilterChange).toHaveBeenCalledWith('completed')
    expect(mockFilterChange).toHaveBeenCalledTimes(2)
  })

  it('applies active class only to the current filter', async () => {
    const user = userEvent.setup()
    const mockFilterChange = vi.fn()
    const { rerender } = render(
      <FilterButtons currentFilter="all" onFilterChange={mockFilterChange} />
    )
    
    let allButton = screen.getByRole('button', { name: 'All' })
    expect(allButton).toHaveClass('active')
    
    await user.click(screen.getByRole('button', { name: 'Completed' }))
    
    rerender(
      <FilterButtons currentFilter="completed" onFilterChange={mockFilterChange} />
    )
    
    allButton = screen.getByRole('button', { name: 'All' })
    const completedButton = screen.getByRole('button', { name: 'Completed' })
    
    expect(completedButton).toHaveClass('active')
    expect(allButton).not.toHaveClass('active')
  })
})
