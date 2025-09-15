import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { TaskProvider } from '../../context/TaskContext.jsx'
import AddTask from '../AddTask.jsx'

// Helper function to render component with context
const renderWithProvider = (component) => {
  return render(
    <TaskProvider>
      {component}
    </TaskProvider>
  )
}

describe('AddTask Component', () => {
  test('renders input field and add button', () => {
    renderWithProvider(<AddTask />)
    
    expect(screen.getByPlaceholderText('Ajouter une nouvelle tâche...')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /ajouter/i })).toBeInTheDocument()
  })

  test('allows user to type in input field', async () => {
    const user = userEvent.setup()
    renderWithProvider(<AddTask />)
    
    const input = screen.getByPlaceholderText('Ajouter une nouvelle tâche...')
    await user.type(input, 'Nouvelle tâche')
    
    expect(input).toHaveValue('Nouvelle tâche')
  })

  test('adds task when form is submitted with valid text', async () => {
    const user = userEvent.setup()
    renderWithProvider(<AddTask />)
    
    const input = screen.getByPlaceholderText('Ajouter une nouvelle tâche...')
    const button = screen.getByRole('button', { name: /ajouter/i })
    
    await user.type(input, 'Tâche de test')
    await user.click(button)
    
    // Input should be cleared after adding task
    expect(input).toHaveValue('')
  })

  test('does not add task when input is empty', async () => {
    const user = userEvent.setup()
    renderWithProvider(<AddTask />)
    
    const button = screen.getByRole('button', { name: /ajouter/i })
    await user.click(button)
    
    // Input should remain empty
    const input = screen.getByPlaceholderText('Ajouter une nouvelle tâche...')
    expect(input).toHaveValue('')
  })

  test('adds task when Enter key is pressed', async () => {
    const user = userEvent.setup()
    renderWithProvider(<AddTask />)
    
    const input = screen.getByPlaceholderText('Ajouter une nouvelle tâche...')
    await user.type(input, 'Tâche avec Enter')
    await user.keyboard('{Enter}')
    
    expect(input).toHaveValue('')
  })
})
