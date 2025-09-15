import { createContext, useContext, useReducer, useEffect, useCallback } from 'react'
import { apiRequest, apiConfig } from '../config/api'

const TaskContext = createContext()

// Actions
const TASK_ACTIONS = {
  ADD_TASK: 'ADD_TASK',
  DELETE_TASK: 'DELETE_TASK',
  TOGGLE_TASK: 'TOGGLE_TASK',
  EDIT_TASK: 'EDIT_TASK',
  LOAD_TASKS: 'LOAD_TASKS',
  CLEAR_COMPLETED: 'CLEAR_COMPLETED',
  SET_LOADING: 'SET_LOADING',
  SET_ERROR: 'SET_ERROR'
}

// Reducer
const taskReducer = (state, action) => {
  switch (action.type) {
    case TASK_ACTIONS.ADD_TASK:
      return {
        ...state,
        tasks: [...state.tasks, action.payload.task]
      }
    
    case TASK_ACTIONS.DELETE_TASK:
      return {
        ...state,
        tasks: state.tasks.filter(task => task.id !== action.payload.id)
      }
    
    case TASK_ACTIONS.TOGGLE_TASK:
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload.id
            ? { ...task, completed: !task.completed }
            : task
        )
      }
    
    case TASK_ACTIONS.EDIT_TASK:
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload.id
            ? { ...task, text: action.payload.text }
            : task
        )
      }
    
    case TASK_ACTIONS.LOAD_TASKS:
      return {
        ...state,
        tasks: action.payload.tasks || []
      }
    
    case TASK_ACTIONS.CLEAR_COMPLETED:
      return {
        ...state,
        tasks: state.tasks.filter(task => !task.completed)
      }
    
    case TASK_ACTIONS.SET_LOADING:
      return {
        ...state,
        loading: action.payload.loading
      }
    
    case TASK_ACTIONS.SET_ERROR:
      return {
        ...state,
        error: action.payload.error
      }
    
    default:
      return state
  }
}

// Initial state
const initialState = {
  tasks: [],
  loading: false,
  error: null
}

export const TaskProvider = ({ children }) => {
  const [state, dispatch] = useReducer(taskReducer, initialState)

  // Load tasks from API on mount
  useEffect(() => {
    loadTasks()
  }, [])

  const loadTasks = async () => {
    try {
      dispatch({ type: TASK_ACTIONS.SET_LOADING, payload: { loading: true } })
      dispatch({ type: TASK_ACTIONS.SET_ERROR, payload: { error: null } })
      
      const response = await apiRequest(apiConfig.endpoints.tasks.getAll)
      dispatch({
        type: TASK_ACTIONS.LOAD_TASKS,
        payload: { tasks: response.tasks }
      })
    } catch (error) {
      dispatch({ type: TASK_ACTIONS.SET_ERROR, payload: { error: error.message } })
    } finally {
      dispatch({ type: TASK_ACTIONS.SET_LOADING, payload: { loading: false } })
    }
  }

  // Memoized actions
  const addTask = useCallback(async (text) => {
    if (!text.trim()) return
    
    try {
      dispatch({ type: TASK_ACTIONS.SET_LOADING, payload: { loading: true } })
      dispatch({ type: TASK_ACTIONS.SET_ERROR, payload: { error: null } })
      
      const response = await apiRequest(apiConfig.endpoints.tasks.create, {
        method: 'POST',
        body: JSON.stringify({ text: text.trim() })
      })
      
      dispatch({
        type: TASK_ACTIONS.ADD_TASK,
        payload: { task: response.task }
      })
    } catch (error) {
      dispatch({ type: TASK_ACTIONS.SET_ERROR, payload: { error: error.message } })
    } finally {
      dispatch({ type: TASK_ACTIONS.SET_LOADING, payload: { loading: false } })
    }
  }, [])

  const deleteTask = useCallback(async (id) => {
    try {
      dispatch({ type: TASK_ACTIONS.SET_LOADING, payload: { loading: true } })
      dispatch({ type: TASK_ACTIONS.SET_ERROR, payload: { error: null } })
      
      await apiRequest(apiConfig.endpoints.tasks.delete(id), {
        method: 'DELETE'
      })
      
      dispatch({
        type: TASK_ACTIONS.DELETE_TASK,
        payload: { id }
      })
    } catch (error) {
      dispatch({ type: TASK_ACTIONS.SET_ERROR, payload: { error: error.message } })
    } finally {
      dispatch({ type: TASK_ACTIONS.SET_LOADING, payload: { loading: false } })
    }
  }, [])

  const toggleTask = useCallback(async (id) => {
    const task = state.tasks.find(t => t.id === id)
    if (!task) return
    
    try {
      dispatch({ type: TASK_ACTIONS.SET_LOADING, payload: { loading: true } })
      dispatch({ type: TASK_ACTIONS.SET_ERROR, payload: { error: null } })
      
      const response = await apiRequest(apiConfig.endpoints.tasks.update(id), {
        method: 'PUT',
        body: JSON.stringify({ completed: !task.completed })
      })
      
      dispatch({
        type: TASK_ACTIONS.TOGGLE_TASK,
        payload: { id }
      })
    } catch (error) {
      dispatch({ type: TASK_ACTIONS.SET_ERROR, payload: { error: error.message } })
    } finally {
      dispatch({ type: TASK_ACTIONS.SET_LOADING, payload: { loading: false } })
    }
  }, [state.tasks])

  const editTask = useCallback(async (id, text) => {
    if (!text.trim()) return
    
    try {
      dispatch({ type: TASK_ACTIONS.SET_LOADING, payload: { loading: true } })
      dispatch({ type: TASK_ACTIONS.SET_ERROR, payload: { error: null } })
      
      const response = await apiRequest(apiConfig.endpoints.tasks.update(id), {
        method: 'PUT',
        body: JSON.stringify({ text: text.trim() })
      })
      
      dispatch({
        type: TASK_ACTIONS.EDIT_TASK,
        payload: { id, text: text.trim() }
      })
    } catch (error) {
      dispatch({ type: TASK_ACTIONS.SET_ERROR, payload: { error: error.message } })
    } finally {
      dispatch({ type: TASK_ACTIONS.SET_LOADING, payload: { loading: false } })
    }
  }, [])

  const clearCompleted = useCallback(() => {
    dispatch({
      type: TASK_ACTIONS.CLEAR_COMPLETED
    })
  }, [])

  // Computed values
  const completedTasks = state.tasks.filter(task => task.completed).length
  const totalTasks = state.tasks.length
  const pendingTasks = totalTasks - completedTasks

  const value = {
    tasks: state.tasks,
    loading: state.loading,
    error: state.error,
    addTask,
    deleteTask,
    toggleTask,
    editTask,
    clearCompleted,
    completedTasks,
    totalTasks,
    pendingTasks
  }

  return (
    <TaskContext.Provider value={value}>
      {children}
    </TaskContext.Provider>
  )
}

export const useTasks = () => {
  const context = useContext(TaskContext)
  if (!context) {
    throw new Error('useTasks must be used within a TaskProvider')
  }
  return context
}
