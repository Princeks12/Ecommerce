import axios from 'axios'
import React, { useState } from 'react'
import { backendUrl } from '../App'
import { toast } from 'react-toastify'

function Login({setToken}) {
    const[email,setEmail] = useState('')
    const[password,setPassword] = useState('')

    const onSubmitHandler = async (e)=>{
        try{
            e.preventDefault();
            const response = await axios.post(backendUrl + '/api/user/admin',{email,password})
            if(response.data.success){
                setToken(response.data.token)
                console.log(response.data)
            }else{
                toast.error(response.data.message)
            }
        }catch(error){
            console.log(error)
            toast.error(error.message)
        }
    }
  return (
    <div className='min-h-screen flex items-center justify-center w-full'>
        <div className='bg-white shadow rounded-2xl px-8 py-6 max-w-2xl'>
            <h1 className='text-2xl font-bold mb-4'>Admin</h1>
          <form onSubmit={onSubmitHandler} >
              <div className='mb-3 min-w-72' >
                 <p className='text-sm font-medium tedxt-gray-700 mb-2' >Email address</p>
                 <input onChange={(e)=>setEmail(e.target.value)} value={email} className='rounded-md w-full px-3 py-2 border border-gray-300 outline-none ' type='email' placeholder='your@email.com' required/>
             </div>
             <div className='mb-3 min-w-72' > 
                 <p className='text-sm font-medium tedxt-gray-700 mb-2' >password</p>
                 <input onChange={(e)=>setPassword(e.target.value)} value={password} className='rounded-md w-full px-3 py-2 border border-gray-300 outline-none ' type='password' placeholder='Enter your password' required/>
             </div>
              <button className='mt-2 w-full py-2 px-4 rounded-md text-white bg-black' type='submit' >Login</button>
          </form>
        </div>  
    </div>
  )
}
export default Login
