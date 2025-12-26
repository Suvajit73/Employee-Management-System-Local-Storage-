import React, { useContext, useEffect, useState } from 'react'
import Login from './components/Auth/Login'
import EmployeeDashBoard from './components/DashBoard/EmployeeDashBoard'
import AdminDashBoard from './components/DashBoard/AdminDashBoard'
import { AuthContext } from './context/AuthProvider'


const App = () => {

  const [user, setUser] = useState(null)
  const [loggedInUserData, setLoggedInUserData] = useState(null)
  const [userData,setUserData] = useContext(AuthContext);
  // console.log(authData.employees) 

  useEffect(() => {
    const loggedInUser = localStorage.getItem('loggedInUser')

    if (loggedInUser) {
      const userData = JSON.parse(loggedInUser)
      setUser(userData.role)
      setLoggedInUserData(userData.data)

    }

  }, [])

//i chenged if elese condition in my way .....................................................
  const handleLogin = (email, password) => {
    if (email === "admin.hr@company.com" && password === "123") {
      setUser('admin');
      localStorage.setItem(
        'loggedInUser',
        JSON.stringify({ role: 'admin' })
      );
    } else if (userData) {
      const employee = userData.find(
        (e) => email === e.email && e.password === password
      );

      if (employee) {
        setUser('employee');
        setLoggedInUserData(employee);
        localStorage.setItem(
          'loggedInUser',
          JSON.stringify({ role: 'employee', data: employee })
        );
      } else {
        alert("Invalid Credential");
      }
    }
  };



  return (
    <>
      {!user ? <Login handleLogin={handleLogin} /> : ''}
      {user == 'admin' ? <AdminDashBoard changeUser={setUser}/> : (user == "employee" ? <EmployeeDashBoard changeUser={setUser} data={loggedInUserData} /> : null)}
      {/* <EmployeeDashBoard /> */}
      {/* <AdminDashBoard/> */}

    </>
  )
}

export default App