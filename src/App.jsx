import React, { useContext, useEffect, useState } from 'react'
import Login from './Components/Auth/Login'
import EmployeesDashboard from './Components/Dashboard/EmployeesDashboard'
import AdminDashboard from './Components/Dashboard/AdminDashboard'
import {  getLocatStorage, setLocatStorage } from './utils/LocalStorage'
import { AuthContext } from './context/AuthProvider'

const App = () => {

 

const [user, setuser] = useState(null);
const [loggedInUserData, setloggedInUserData] = useState(null);

const [UserData, setUserData] = useContext(AuthContext)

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
  else if(UserData){
    const employee = UserData.employees.find((e)=> email == e.email && password == e.password);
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
   {user == "admin" ? <AdminDashboard changeUser={setuser}/> : user == "employee"? <EmployeesDashboard changeUser={setuser} data={loggedInUserData}/> : null }
    </>
  )
}

export default App
