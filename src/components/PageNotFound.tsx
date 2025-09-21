import React from 'react'
import { Link } from 'react-router-dom'

function PageNotFound() {
  return (
    <>
    <div className='text-center'>

    <img src="https://t3.ftcdn.net/jpg/01/59/17/98/360_F_159179817_F8joMJLDzGCjFSENf7ectW43ZJ7mlXvr.jpg" alt="" />
    </div>
    <div className='text-center'>

    <Link to="/" className='btn btn-outline-danger'>Back to Home</Link>
    </div>
    </>
  )
}

export default PageNotFound