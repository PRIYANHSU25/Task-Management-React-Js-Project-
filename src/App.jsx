import { useContext, useState } from 'react'
import Login from './components/Auth/Login'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import { AuthContext } from './context/AuthProvider'
import { getLocalStorage } from './utils/localStorage'

const getStoredUser = () => {
  const loggedInUser = localStorage.getItem('loggedInUser')
  return loggedInUser ? JSON.parse(loggedInUser) : null
}

const App = () => {

  const [user, setUser] = useState(() => getStoredUser()?.role ?? null)
  const [loggedInUserData, setLoggedInUserData] = useState(() => getStoredUser()?.data ?? null)
  const [userData] = useContext(AuthContext)

  const handleLogin = (email, password) => {
    const { admin } = getLocalStorage()
    const isStoredAdmin = admin?.some((a) => a.email === email && a.password === password)

    if ((email === 'admin@me.com' && password === '123') || isStoredAdmin) {
      setUser('admin')
      setLoggedInUserData(null)
      localStorage.setItem('loggedInUser', JSON.stringify({ role: 'admin' }))
    } else if (userData) {
      const employee = userData.find((e) => email === e.email && e.password === password)
      if (employee) {
        setUser('employee')
        setLoggedInUserData(employee)
        localStorage.setItem('loggedInUser', JSON.stringify({ role: 'employee', data: employee }))
      } else {
        alert("Invalid Credentials")
      }
    } else {
      alert("Invalid Credentials")
    }
  }

  const currentEmployee =
    user === 'employee' && loggedInUserData
      ? userData?.find((e) => e.id === loggedInUserData.id) ?? loggedInUserData
      : null

  return (
    <>
      {!user ? <Login handleLogin={handleLogin} /> : ''}
      {user === 'admin' ? <AdminDashboard changeUser={setUser} /> : (user === 'employee' ? <EmployeeDashboard changeUser={setUser} data={currentEmployee} /> : null)}
    </>
  )
}

export default App