
import { useState } from 'react'
import './App.css'

import Navbar from './components/Navbar'
import sampleHabits from './data/sampleHabits'

import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Habits from './pages/Habits'
import AddHabit from './pages/AddHabit'

function App() {
  const [user, setUser] = useState(null)
  const [registeredUsers, setRegisteredUsers] = useState([])
  const [currentPage, setCurrentPage] = useState('login')
  const [habits, setHabits] = useState(sampleHabits)

  function handleLogin(email, password) {
    const account = registeredUsers.find(
      (item) =>
        item.email === email &&
        item.password === password
    )

    if (!account) {
      alert('Account not found or incorrect password. Please register first.')
      return
    }

    setUser({
      name: account.name,
      email: account.email
    })

    setCurrentPage('dashboard')
  }

  function handleRegister(name, email, password) {
    const existingUser = registeredUsers.find(
      (item) => item.email === email
    )

    if (existingUser) {
      alert('This email is already registered. Please login.')
      return
    }

    const newUser = {
      name: name,
      email: email,
      password: password
    }

    setRegisteredUsers([...registeredUsers, newUser])

    setUser({
      name: name,
      email: email
    })

    setCurrentPage('dashboard')
  }

  function handleLogout() {
    setUser(null)
    setCurrentPage('login')
  }

  function handleAddHabit(habitName) {
    const newHabit = {
      id: Date.now(),
      name: habitName,
      completed: false
    }

    setHabits([...habits, newHabit])
  }

  function handleToggleHabit(id) {
    setHabits(
      habits.map((habit) =>
        habit.id === id
          ? { ...habit, completed: !habit.completed }
          : habit
      )
    )
  }

  function handleDeleteHabit(id) {
    setHabits(habits.filter((habit) => habit.id !== id))
  }

  return (
    <div className="app">

      {user && (
        <Navbar
          setCurrentPage={setCurrentPage}
          onLogout={handleLogout}
        />
      )}

      {currentPage === 'login' && (
        <Login
          onLogin={handleLogin}
          onRegister={() => setCurrentPage('register')}
        />
      )}

      {currentPage === 'register' && (
        <Register onRegister={handleRegister} />
      )}

      {currentPage === 'dashboard' && user && (
        <Dashboard
          user={user}
          habits={habits}
          setCurrentPage={setCurrentPage}
        />
      )}

      {currentPage === 'habits' && user && (
        <Habits
          habits={habits}
          onToggle={handleToggleHabit}
          onDelete={handleDeleteHabit}
          setCurrentPage={setCurrentPage}
        />
      )}

      {currentPage === 'addHabit' && user && (
        <AddHabit
          onAddHabit={handleAddHabit}
          setCurrentPage={setCurrentPage}
        />
      )}

    </div>
  )
}

export default App
