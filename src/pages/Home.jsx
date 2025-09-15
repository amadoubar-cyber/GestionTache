import AddTask from '../components/AddTask.jsx'
import TaskStats from '../components/TaskStats.jsx'
import TaskList from '../components/TaskList.jsx'
import { useAuth } from '../context/AuthContext.jsx'

const Home = () => {
  const { user } = useAuth()

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Mes Tâches
        </h1>
        <p className="text-gray-600">
          {user ? (
            <>Bonjour <span className="font-medium text-primary-600">{user.name}</span> ! Organisez vos tâches et restez productif tout au long de la journée.</>
          ) : (
            'Organisez vos tâches et restez productif tout au long de la journée.'
          )}
        </p>
      </div>

      <AddTask />
      <TaskStats />
      <TaskList />
    </div>
  )
}

export default Home
