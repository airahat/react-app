import React from 'react'
import { Link } from 'react-router-dom'

function Login() {
  return (
    <>
    <div>Login <Link to="/">Back Home</Link></div> 
    <form action="" className='text-center form-control'>
        <input type="text" placeholder='Username' />
        <br />
        <input type="password" placeholder='Password' />
        <br />
        <button type='submit'>Login</button>
    </form>
    </>
  )
}

export default Login