import React, { useContext, useState } from 'react'
import { AuthContext } from '../context/AuthProvider';

const CreateTask = () => {


  const [UserData, setUserData] = useContext(AuthContext)


  const [taskTitle, settaskTitle] = useState("");
  const [taskDescription, settaskDescription] = useState("");
  const [taskDate, settaskDate] = useState("");
  const [taskAsign, settaskAsign] = useState("");
  const [category, settaskCategory] = useState("");


  const SubmitHandler = (e)=>{

    e.preventDefault();
    const taskObj = {taskTitle, taskDescription, taskDate, category, active:false, newTask:true, failed:false, completed:false};
    const data = UserData.employees

    // console.log(data)

    data.forEach((elem)=>{
      if(taskAsign == elem.firstName){
        elem.tasks.push(taskObj)
        // console.log(elem)
      }
    });

    localStorage.setItem("employees",JSON.stringify(data));

  console.log(data)

  
    settaskTitle("");
    settaskDescription("");
    settaskAsign("");
    settaskDate("");
    settaskCategory("");
    
  }
  return (
   <>
   <div className="flex justify-center px-6  mt-1">
  <form onSubmit={(e)=>{
    SubmitHandler(e)
  }} className="w-full h-[314px] p-4   shadow-lg bg-[#1C1C1C] text-white">
    <h2 className="text-lg font-bold text-emerald-400  mb-1">Create New Task</h2>

    <div className="flex justify-between  gap-4">
      {/* Left Side */}
      <div className="flex flex-col gap-2 w-1/3">
        <div className="flex flex-col">
          <label className="block text-sm text-emerald-300 ">Task Title</label>
          <input
          value={taskTitle}
          onChange={(e)=>{
            settaskTitle(e.target.value)
          }}
            type="text"
            placeholder="Make a UI design"
            className="w-full px-3 py-1 rounded-md bg-transparent border border-emerald-500 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-400"
          />
        </div>

        <div className="flex flex-col">
          <label className="block text-sm text-emerald-300 mb-1">Date</label>
          <input
           value={taskDate}
          onChange={(e)=>{
            settaskDate(e.target.value)
          }}
            type="date"
            className="w-full px-3 py-1 rounded-md bg-transparent border border-emerald-500 text-white focus:outline-none focus:ring-2 focus:ring-emerald-400 appearance-auto"
          />
        </div>

        <div className="flex flex-col">
          <label className="block text-sm text-emerald-300 mb-1">Assign To</label>
          <input
           value={taskAsign}
          onChange={(e)=>{
            settaskAsign(e.target.value)
          }}
            type="text"
            placeholder="Employee name"
            className="w-full px-3 py-1 rounded-md bg-transparent border border-emerald-500 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-400"
          />
        </div>

        <div className="flex flex-col">
          <label className="block text-sm text-emerald-300 mb-1">Category</label>
          <input
           value={category}
          onChange={(e)=>{
            settaskCategory(e.target.value)
          }}
            type="text"
            placeholder="Design, Dev, etc"
            className="w-full px-3 py-1 rounded-md bg-transparent border border-emerald-500 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-400"
          />
        </div>
      </div>


      {/* Right Side */}
      <div className="flex flex-col gap-2 w-1/2">
        <div className="flex flex-col  ">
          <label className="block text-sm text-emerald-300 mb-1">Description</label>
          <textarea
           value={taskDescription}
          onChange={(e)=>{
            settaskDescription(e.target.value)
          }}
            rows="6"
            placeholder="Describe the task"
            className="w-full px-3 py-1 rounded-md bg-transparent border border-emerald-500 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-400"
          ></textarea>
        </div>

        <div className="pt-4 flex  justify-center">
      <button
        type="submit"
        className="w-full py-2 bg-emerald-600 text-white font-semibold rounded-md hover:bg-emerald-700 cursor-pointer"
      >
        Create Task
      </button>
    </div>
        
      </div>
    </div>

   
  </form>
</div>


   </>
  )
}

export default CreateTask
