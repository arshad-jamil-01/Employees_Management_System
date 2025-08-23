import React, { useContext } from 'react'
import { AuthContext } from '../context/AuthProvider'

const AllTask = () => {

 const [UserData, setUserData] = useContext(AuthContext)
 
 
  return (
   <div className='px-6'>

    <div className=' text-center font-bold mb-2 p-2 rounded flex justify-between mt-2 w-full  text-gray-100 bg-emerald-700'>
        <h2 className='w-1/5'>Employees Name</h2>
        <h3 className='w-1/5 '>New Task</h3>
        <h5 className='w-1/5 '>Active Task</h5>
        <h5 className='w-1/5 '>Completed Task</h5>
        <h5 className='w-1/5 '>Failed Task</h5>
       </div>
    
    <div className=' AllTask bg-[#1C1C1C] p-2 mt-2 h-50 overflow-auto text-center'>

    <div className='overflow-hidden'>
      {UserData.employees.map((elem, idx)=>{
      
      return <div key={idx}  className='bg-[#2A2A2A] mb-2 p-2 rounded flex justify-between'>
        <h2 className='w-1/5'>{elem.firstName}</h2>
        <h3 className='w-1/5'>{elem.taskCounts.newTask} </h3>
        <h5 className='w-1/5 '>{elem.taskCounts.active}</h5>
        <h5 className='w-1/5 '>{elem.taskCounts.completed}</h5>
          <h5 className='w-1/5'>{elem.taskCounts.failed}</h5>
       </div>

    })}
    </div>
    </div>
    </div>
  )
}

export default AllTask
