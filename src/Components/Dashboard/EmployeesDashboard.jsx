import React from 'react'
import Header from '../../others/Header'
import TaskListNumber from '../../others/TaskListNumber'
import TaskList from '../../TaskList/TaskList'

const EmployeesDashboard = (props) => {

  return (
    <>
    <div className="main h-screen bg-[#1C1C1C]  ">
    <Header changeUser={props.changeUser} data={props.data}/>
    <TaskListNumber data={props.data}/>
    <TaskList data={props.data}/>
   </div>
      
    </>
  )
}

export default EmployeesDashboard
