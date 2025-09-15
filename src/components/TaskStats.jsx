import React, { useMemo } from 'react'
import { useTasks } from '../context/TaskContext.jsx'

const TaskStats = React.memo(() => {
  const { totalTasks, completedTasks, pendingTasks } = useTasks()

  const completionPercentage = useMemo(() => {
    if (totalTasks === 0) return 0
    return Math.round((completedTasks / totalTasks) * 100)
  }, [totalTasks, completedTasks])

  if (totalTasks === 0) {
    return null
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">
        Statistiques
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <div className="text-center">
          <div className="text-2xl font-bold text-blue-600">{totalTasks}</div>
          <div className="text-sm text-gray-600">Total</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-green-600">{completedTasks}</div>
          <div className="text-sm text-gray-600">Terminées</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-orange-600">{pendingTasks}</div>
          <div className="text-sm text-gray-600">En cours</div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className="bg-green-500 h-2 rounded-full transition-all duration-300"
          style={{ width: `${completionPercentage}%` }}
        />
      </div>
      <p className="text-sm text-gray-600 mt-2 text-center">
        {completionPercentage}% des tâches terminées
      </p>
    </div>
  )
})

TaskStats.displayName = 'TaskStats'

export default TaskStats
