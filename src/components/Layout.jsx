import { Link, useLocation } from 'react-router-dom'
import { useTasks } from '../context/TaskContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'

const Layout = ({ children }) => {
  const location = useLocation()
  const { totalTasks, completedTasks } = useTasks()
  const { user, logout } = useAuth()

  const isActive = (path) => location.pathname === path

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-8">
              <h1 className="text-xl font-bold text-gray-900">
                Gestionnaire de Tâches
              </h1>
              <nav className="flex space-x-4">
                <Link
                  to="/"
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive('/')
                      ? 'bg-primary-100 text-primary-700'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                >
                  Accueil
                </Link>
                <Link
                  to="/about"
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive('/about')
                      ? 'bg-primary-100 text-primary-700'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                >
                  À propos
                </Link>
              </nav>
            </div>
            
            {/* User info and auth */}
            <div className="flex items-center space-x-4">
              {/* Task counter */}
              {totalTasks > 0 && (
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full">
                    {completedTasks} terminées
                  </span>
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                    {totalTasks} total
                  </span>
                </div>
              )}
              
              {/* User menu */}
              {user ? (
                <div className="flex items-center space-x-3">
                  <span className="text-sm text-gray-600">
                    Bonjour, <span className="font-medium text-gray-900">{user.name}</span>
                  </span>
                  <button
                    onClick={logout}
                    className="text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 px-3 py-2 rounded-md transition-colors"
                  >
                    Déconnexion
                  </button>
                </div>
              ) : (
                <div className="flex items-center space-x-3">
                  <Link
                    to="/login"
                    className="text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 px-3 py-2 rounded-md transition-colors"
                  >
                    Connexion
                  </Link>
                  <Link
                    to="/signup"
                    className="text-sm text-white bg-primary-600 hover:bg-primary-700 px-3 py-2 rounded-md transition-colors"
                  >
                    Inscription
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t mt-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-gray-500 text-sm">
            © 2024 Gestionnaire de Tâches - Projet React
          </p>
        </div>
      </footer>
    </div>
  )
}

export default Layout
