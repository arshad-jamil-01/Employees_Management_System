import React, { useContext, useEffect, useState } from 'react'
import Login from './Components/Auth/Login'
import EmployeesDashboard from './Components/Dashboard/EmployeesDashboard'
import AdminDashboard from './Components/Dashboard/AdminDashboard'
import {  getLocatStorage, setLocatStorage } from './utils/LocalStorage'
import { AuthContext } from './context/AuthProvider'

const App = () => {

const [user, setuser] = useState(null);
const [loggedInUserData, setloggedInUserData] = useState(null);

const AuthData = useContext(AuthContext)

useEffect(() => {
 const loggedInUser =  localStorage.getItem("loggedInUser");
 if(loggedInUser){
  const userData = JSON.parse(loggedInUser)
   setuser(userData.role)
   setloggedInUserData(userData.data)
 }
}, [])


const handleLogin = (email, password) =>{

  if(email == "admin@gmail.com" && password === "123"){
    setuser("admin")
    localStorage.setItem("loggedInUser", JSON.stringify({role: "admin"}))
  }
  else if(AuthData){
    const employee = AuthData.employees.find((e)=> email == e.email && password == e.password);
    if(employee){
     setuser("employee")
     setloggedInUserData(employee)
     localStorage.setItem("loggedInUser", JSON.stringify({role: "employee", data:employee}))
    }
    
  }
  else{
    alert("Invalid Credential")
  }
};

  return (
    <>
   {!user ?  <Login handleLogin={handleLogin} /> : ""}
   {user == "admin" ? <AdminDashboard/> : user == "employee"? <EmployeesDashboard data={loggedInUserData}/> : null }
    </>
  )
}

export default App
