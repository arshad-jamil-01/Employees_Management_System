import React, { useState } from 'react'

const Login = ({handleLogin}) => {

  // console.log(handleLogin)
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const SubmitHandler = (e) =>{
        e.preventDefault();
        handleLogin(email,password)
        setEmail("");
        setPassword("")
    };

  return (
   <>
   <div className=" bg-black  h-screen w-full  flex items-center justify-center">
      <div className="border border-emerald-600 py-10 px-5 rounded bg-[#1C1C1C]">
        <h1 className="text-white text-xl border-b-1 w-fit border-emerald-600  ">
          Login
        </h1>

        <form
        onSubmit={(e)=>{
          SubmitHandler(e)
        }}
          className="flex flex-col  items-center justify-center mt-10"
          action=""
        >

          <input
          value={email}
          onChange={(e)=>{
            setEmail(e.target.value)
          }}
            required
            className=" bg-transparent border  border-emerald-600 rounded py-2 px-4 text-white  outline-none"
            type="email"
            placeholder="Enter your email"
          />

          <input
          value={password}
          onChange={(e)=>{
            setPassword(e.target.value)
          }}
           required
            className="bg-transparent border border-emerald-600 rounded py-2 px-4 mt-5 text-white  outline-none"
            type="Password"
            placeholder="Enter your password"
          />

          <button className="text-white mt-6  text-xl bg-emerald-600 px-4 py-1 rounded active:scale-95 cursor-pointer hover:bg-emerald-400">
            Login
          </button>
        </form>
      </div>
    </div>
   </>
  )
}

export default Login
