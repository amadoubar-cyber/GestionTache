import React, { useMemo } from 'react'
import { useTasks } from '../context/TaskContext.jsx'
import TaskItem from './TaskItem.jsx'

const TaskList = React.memo(() => {
  const { tasks, clearCompleted, completedTasks } = useTasks()

  const sortedTasks = useMemo(() => {
    return [...tasks].sort((a, b) => {
      // Non terminées en premier, puis par date de création
      if (a.completed !== b.completed) {
        return a.completed ? 1 : -1
      }
      return new Date(b.createdAt) - new Date(a.createdAt)
    })
  }, [tasks])

  if (tasks.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="mx-auto w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
          <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          Aucune tâche pour le moment
        </h3>
        <p className="text-gray-500">
          Commencez par ajouter votre première tâche ci-dessus.
        </p>
      </div>
    )
  }

  return (
    <div>
      <div className="space-y-3 mb-6">
        {sortedTasks.map(task => (
          <TaskItem key={task.id} task={task} />
        ))}
      </div>

      {/* Actions */}
      {completedTasks > 0 && (
        <div className="flex justify-between items-center pt-4 border-t border-gray-200">
          <p className="text-sm text-gray-600">
            {completedTasks} tâche{completedTasks > 1 ? 's' : ''} terminée{completedTasks > 1 ? 's' : ''}
          </p>
          <button
            onClick={clearCompleted}
            className="px-4 py-2 text-sm text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
          >
            Supprimer les terminées
          </button>
        </div>
      )}
    </div>
  )
})

TaskList.displayName = 'TaskList'

export default TaskList
