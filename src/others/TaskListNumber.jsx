import React from 'react'

const TaskListNumber = ({data}) => {
  return (
    <div className=' flex items-center justify-between gap-5 p-6'>
      <div className=' w-[45%] bg-[#2A2A2A] border-1 border-emerald-600 flex  flex-col justify-center p-6 rounded-lg'>
        <h2 className='text-3xl font-semibold'>{data.taskCounts.newTask}</h2>
        <h4 className='text-xl font-medium'>New Task</h4>
      </div>

      <div className=' w-[45%] bg-[#2A2A2A]  border-1 border-emerald-600 flex  flex-col justify-center p-6 rounded-lg'>
        <h2 className='text-3xl font-semibold'>{data.taskCounts.active}</h2>
        <h4 className='text-xl font-medium'>Completed Task</h4>
      </div>

      <div className=' w-[45%] bg-[#2A2A2A]  border-1 border-emerald-600 flex  flex-col justify-center p-6 rounded-lg'>
        <h2 className='text-3xl font-semibold'>{data.taskCounts.completed}</h2>
        <h4 className='text-xl font-medium'>Accepted Task</h4>
      </div>

      <div className=' w-[45%] bg-[#2A2A2A]  border-1 border-emerald-600 flex  flex-col justify-center p-6 rounded-lg'>
        <h2 className='text-3xl font-semibold'>{data.taskCounts.failed}</h2>
        <h4 className='text-xl font-medium'>Failed Task</h4>
      </div>
    </div>
  )
}

export default TaskListNumber