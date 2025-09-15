import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { TaskProvider } from '../../context/TaskContext.jsx'
import TaskItem from '../TaskItem.jsx'

// Helper function to render component with context
const renderWithProvider = (component) => {
  return render(
    <TaskProvider>
      {component}
    </TaskProvider>
  )
}

const mockTask = {
  id: '1',
  text: 'Tâche de test',
  completed: false,
  createdAt: new Date().toISOString()
}

describe('TaskItem Component', () => {
  test('renders task text', () => {
    renderWithProvider(<TaskItem task={mockTask} />)
    
    expect(screen.getByText('Tâche de test')).toBeInTheDocument()
  })

  test('shows completed state when task is completed', () => {
    const completedTask = { ...mockTask, completed: true }
    renderWithProvider(<TaskItem task={completedTask} />)
    
    const checkbox = screen.getByRole('button', { name: /marquer comme non terminée/i })
    expect(checkbox).toHaveClass('bg-green-500', 'border-green-500')
  })

  test('toggles task completion when checkbox is clicked', async () => {
    const user = userEvent.setup()
    renderWithProvider(<TaskItem task={mockTask} />)
    
    const checkbox = screen.getByRole('button', { name: /marquer comme terminée/i })
    await user.click(checkbox)
    
    // After clicking, the task should be marked as completed
    expect(screen.getByRole('button', { name: /marquer comme non terminée/i })).toBeInTheDocument()
  })

  test('enters edit mode when edit button is clicked', async () => {
    const user = userEvent.setup()
    renderWithProvider(<TaskItem task={mockTask} />)
    
    const editButton = screen.getByRole('button', { name: /modifier la tâche/i })
    await user.click(editButton)
    
    // Input field should appear
    expect(screen.getByDisplayValue('Tâche de test')).toBeInTheDocument()
  })

  test('saves changes when Enter is pressed in edit mode', async () => {
    const user = userEvent.setup()
    renderWithProvider(<TaskItem task={mockTask} />)
    
    // Enter edit mode
    const editButton = screen.getByRole('button', { name: /modifier la tâche/i })
    await user.click(editButton)
    
    // Modify text and press Enter
    const input = screen.getByDisplayValue('Tâche de test')
    await user.clear(input)
    await user.type(input, 'Tâche modifiée')
    await user.keyboard('{Enter}')
    
    // Should exit edit mode and show new text
    expect(screen.getByText('Tâche modifiée')).toBeInTheDocument()
  })

  test('cancels edit when Escape is pressed', async () => {
    const user = userEvent.setup()
    renderWithProvider(<TaskItem task={mockTask} />)
    
    // Enter edit mode
    const editButton = screen.getByRole('button', { name: /modifier la tâche/i })
    await user.click(editButton)
    
    // Modify text and press Escape
    const input = screen.getByDisplayValue('Tâche de test')
    await user.clear(input)
    await user.type(input, 'Tâche modifiée')
    await user.keyboard('{Escape}')
    
    // Should exit edit mode and show original text
    expect(screen.getByText('Tâche de test')).toBeInTheDocument()
  })
})
