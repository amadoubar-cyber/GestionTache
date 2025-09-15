import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { TaskProvider, useTasks } from '../TaskContext.jsx'

// Test component that uses the context
const TestComponent = () => {
  const { tasks, addTask, deleteTask, toggleTask, totalTasks, completedTasks } = useTasks()

  return (
    <div>
      <div data-testid="total-tasks">{totalTasks}</div>
      <div data-testid="completed-tasks">{completedTasks}</div>
      <button onClick={() => addTask('Test task')}>Add Task</button>
      <button onClick={() => deleteTask(tasks[0]?.id)}>Delete First Task</button>
      <button onClick={() => toggleTask(tasks[0]?.id)}>Toggle First Task</button>
      <div data-testid="tasks-list">
        {tasks.map(task => (
          <div key={task.id} data-testid={`task-${task.id}`}>
            {task.text} - {task.completed ? 'completed' : 'pending'}
          </div>
        ))}
      </div>
    </div>
  )
}

const renderWithProvider = () => {
  return render(
    <TaskProvider>
      <TestComponent />
    </TaskProvider>
  )
}

describe('TaskContext', () => {
  beforeEach(() => {
    // Clear localStorage before each test
    localStorage.clear()
  })

  test('initial state has no tasks', () => {
    renderWithProvider()
    
    expect(screen.getByTestId('total-tasks')).toHaveTextContent('0')
    expect(screen.getByTestId('completed-tasks')).toHaveTextContent('0')
  })

  test('adds a new task', async () => {
    const user = userEvent.setup()
    renderWithProvider()
    
    await user.click(screen.getByText('Add Task'))
    
    expect(screen.getByTestId('total-tasks')).toHaveTextContent('1')
    expect(screen.getByTestId('task-1')).toHaveTextContent('Test task - pending')
  })

  test('toggles task completion', async () => {
    const user = userEvent.setup()
    renderWithProvider()
    
    // Add a task first
    await user.click(screen.getByText('Add Task'))
    
    // Toggle the task
    await user.click(screen.getByText('Toggle First Task'))
    
    expect(screen.getByTestId('completed-tasks')).toHaveTextContent('1')
    expect(screen.getByTestId('task-1')).toHaveTextContent('Test task - completed')
  })

  test('deletes a task', async () => {
    const user = userEvent.setup()
    renderWithProvider()
    
    // Add a task first
    await user.click(screen.getByText('Add Task'))
    expect(screen.getByTestId('total-tasks')).toHaveTextContent('1')
    
    // Delete the task
    await user.click(screen.getByText('Delete First Task'))
    
    expect(screen.getByTestId('total-tasks')).toHaveTextContent('0')
    expect(screen.queryByTestId('task-1')).not.toBeInTheDocument()
  })

  test('persists tasks in localStorage', async () => {
    const user = userEvent.setup()
    renderWithProvider()
    
    // Add a task
    await user.click(screen.getByText('Add Task'))
    
    // Check if task is saved in localStorage
    const savedTasks = JSON.parse(localStorage.getItem('tasks'))
    expect(savedTasks).toHaveLength(1)
    expect(savedTasks[0].text).toBe('Test task')
  })

  test('loads tasks from localStorage on mount', () => {
    // Set up localStorage with existing tasks
    const existingTasks = [
      {
        id: '1',
        text: 'Existing task',
        completed: false,
        createdAt: new Date().toISOString()
      }
    ]
    localStorage.setItem('tasks', JSON.stringify(existingTasks))
    
    renderWithProvider()
    
    expect(screen.getByTestId('total-tasks')).toHaveTextContent('1')
    expect(screen.getByTestId('task-1')).toHaveTextContent('Existing task - pending')
  })
})
