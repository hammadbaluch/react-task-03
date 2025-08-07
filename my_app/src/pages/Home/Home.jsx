import React from 'react'
import './Home.css'
import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <>
    <div className="home-container">
      <Link to={'/login'} className='home-text'>Proceed to Login Page</Link>
    </div>
    
    </>
  )
}
