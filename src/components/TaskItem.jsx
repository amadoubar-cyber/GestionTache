import React, { useState, useCallback, useMemo } from 'react'
import { useTasks } from '../context/TaskContext.jsx'

const TaskItem = React.memo(({ task }) => {
  const [isEditing, setIsEditing] = useState(false)
  const [editText, setEditText] = useState(task.text)
  const { toggleTask, deleteTask, editTask } = useTasks()

  const handleToggle = useCallback(() => {
    toggleTask(task.id)
  }, [task.id, toggleTask])

  const handleDelete = useCallback(() => {
    deleteTask(task.id)
  }, [task.id, deleteTask])

  const handleEdit = useCallback(() => {
    setIsEditing(true)
    setEditText(task.text)
  }, [task.text])

  const handleSave = useCallback(() => {
    if (editText.trim() && editText !== task.text) {
      editTask(task.id, editText)
    }
    setIsEditing(false)
  }, [editText, task.id, task.text, editTask])

  const handleCancel = useCallback(() => {
    setIsEditing(false)
    setEditText(task.text)
  }, [task.text])

  const handleKeyPress = useCallback((e) => {
    if (e.key === 'Enter') {
      handleSave()
    } else if (e.key === 'Escape') {
      handleCancel()
    }
  }, [handleSave, handleCancel])

  const handleTextChange = useCallback((e) => {
    setEditText(e.target.value)
  }, [])

  const formattedDate = useMemo(() => {
    return new Date(task.createdAt).toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    })
  }, [task.createdAt])

  return (
    <div className={`bg-white rounded-lg shadow-sm border p-4 transition-all ${
      task.completed ? 'opacity-75' : ''
    }`}>
      <div className="flex items-start space-x-3">
        {/* Checkbox */}
        <button
          onClick={handleToggle}
          className={`mt-1 w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
            task.completed
              ? 'bg-green-500 border-green-500 text-white'
              : 'border-gray-300 hover:border-primary-500'
          }`}
          aria-label={task.completed ? 'Marquer comme non terminée' : 'Marquer comme terminée'}
        >
          {task.completed && (
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          )}
        </button>

        {/* Task content */}
        <div className="flex-1 min-w-0">
          {isEditing ? (
            <input
              type="text"
              value={editText}
              onChange={handleTextChange}
              onKeyDown={handleKeyPress}
              onBlur={handleSave}
              className="w-full px-2 py-1 border border-primary-300 rounded focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
              autoFocus
            />
          ) : (
            <p className={`text-gray-900 ${task.completed ? 'line-through text-gray-500' : ''}`}>
              {task.text}
            </p>
          )}
          <p className="text-xs text-gray-500 mt-1">
            Créée le {formattedDate}
          </p>
        </div>

        {/* Actions */}
        {!isEditing && (
          <div className="flex space-x-2">
            <button
              onClick={handleEdit}
              className="p-1 text-gray-400 hover:text-primary-600 transition-colors"
              aria-label="Modifier la tâche"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </button>
            <button
              onClick={handleDelete}
              className="p-1 text-gray-400 hover:text-red-600 transition-colors"
              aria-label="Supprimer la tâche"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>
        )}
      </div>
    </div>
  )
})

TaskItem.displayName = 'TaskItem'

export default TaskItem
