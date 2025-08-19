import React from 'react'

const AcceptTask = ({data}) => {

  console.log(data)
  return (
    <>
        <div className="card w-[24%] h-[100%]  bg-[#2A2A2A] border-1 border-emerald-600 rounded-lg flex-shrink-0 p-3">
            <div className=' flex justify-between item-center'>
                <h1 className='bg-red-900 w-fit px-4 py-1 rounded font-medium text-xs'>{data.category}</h1>
                <h2 className='text-xs'>{data.taskDate}</h2>
            </div>
           <h1 className='text-2xl font-normal mt-4'>{data.taskTitle} </h1>
           <p className='text-sm mt-1 font-light '>{data.taskDescription}</p>

           <div className='flex justify-between mt-8'>
            <button className=' bg-emerald-600 py-1 px-2 text-sm rounded cursor-pointer hover:bg-emerald-900'>Mark as Completed</button>
            <button  className=' bg-red-900 py-1 px-2 text-sm rounded cursor-pointer hover:bg-red-700 '>Mark as Failed</button>
        </div>
        </div>
    </>
  )
}

export default AcceptTask
