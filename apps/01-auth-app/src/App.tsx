import { useState } from 'react'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import DashboardPage from './pages/DashboardPage'

export type User = {
  id: string
  name: string
  email: string
}

// Simulated user database
export const USERS: User[] = [
  { id: '1', name: 'Alice Johnson', email: 'alice@test.com' },
  { id: '2', name: 'Bob Smith', email: 'bob@test.com' },
]

export const VALID_PASSWORD = 'password123'

type Route = 'login' | 'register' | 'dashboard'

export default function App() {
  const [route, setRoute] = useState<Route>('login')
  const [currentUser, setCurrentUser] = useState<User | null>(null)

  const handleLogin = (user: User) => {
    setCurrentUser(user)
    setRoute('dashboard')
  }

  const handleRegister = (user: User) => {
    setCurrentUser(user)
    setRoute('dashboard')
  }

  const handleLogout = () => {
    setCurrentUser(null)
    setRoute('login')
  }

  return (
    <div>
      {route === 'login' && (
        <LoginPage
          onLogin={handleLogin}
          onGoToRegister={() => setRoute('register')}
        />
      )}
      {route === 'register' && (
        <RegisterPage
          onRegister={handleRegister}
          onGoToLogin={() => setRoute('login')}
        />
      )}
      {route === 'dashboard' && currentUser && (
        <DashboardPage user={currentUser} onLogout={handleLogout} />
      )}
    </div>
  )
}
