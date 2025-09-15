import React, { useState, useCallback } from 'react'
import { useTasks } from '../context/TaskContext.jsx'

const AddTask = React.memo(() => {
  const [text, setText] = useState('')
  const { addTask } = useTasks()

  const handleSubmit = useCallback((e) => {
    e.preventDefault()
    if (text.trim()) {
      addTask(text)
      setText('')
    }
  }, [text, addTask])

  const handleChange = useCallback((e) => {
    setText(e.target.value)
  }, [])

  return (
    <form onSubmit={handleSubmit} className="mb-6">
      <div className="flex gap-2">
        <input
          type="text"
          value={text}
          onChange={handleChange}
          placeholder="Ajouter une nouvelle tâche..."
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
        />
        <button
          type="submit"
          className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 transition-colors font-medium"
        >
          Ajouter
        </button>
      </div>
    </form>
  )
})

AddTask.displayName = 'AddTask'

export default AddTask
