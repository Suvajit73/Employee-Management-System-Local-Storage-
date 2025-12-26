import React, { useState } from 'react'

const Login = ({handleLogin}) => {

  
  

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const submitHandler = (e) => {
    e.preventDefault()
    handleLogin(email,password) //call the function which is inside of app.jsx
    setEmail("")
    setPassword("")

  }
  return (
    <div className='flex h-screen w-screen items-center justify-center'>
      <div className='border-2 border-emerald-600 rounded-4xl p-15'>
        <form
          onSubmit={(e) => {
            submitHandler(e)
          }}
          className='flex flex-col items-center justify-center'>
          <input
            value={email}
            onChange={(e) => {
              setEmail(e.target.value)
            }}
            required className=' outline-none bg-transparent border-2 border-emerald-600 text-xl rounded-2xl px-6 py-3 placeholder:text-gray-400' type="email" placeholder='Enter your Email' 
          />

          <input
          value={password}
          onChange={(e)=>{
            setPassword(e.target.value)
          }}
          required className=' outline-none bg-transparent border-2 border-emerald-600 text-xl rounded-2xl px-6 py-3 mt-5 placeholder:text-gray-400' type="password" placeholder='Eneter Your Password' />
          <button className='text-white outline-none bg-emerald-600  border-none text-xl rounded-4xl px-6 py-3 mt-5 w-full font-bold placeholder:text-white'>Login</button>
        </form>
      </div>

    </div>
  )
}

export default Login