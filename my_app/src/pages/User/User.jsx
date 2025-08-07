import React from 'react'
import { Link, useParams } from 'react-router-dom'
import './User.css'

const User = () => {
    const { id } = useParams()
  return (
    <div className="user-container">
        <p className='user-head'>User ID is: <span>{id}</span></p>
        <Link to={'/'} className="user-btn">Go Back</Link>
    </div>

  )
}

export default User