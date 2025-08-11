import { useState } from 'react'
import './App.css'
import Home from './pages/Home/Home'
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom'
import Login from './pages/login/Login'
import Signup from './pages/signup/Signup'
import Navbar from './components/Nav/Navbar'
import ErrorPage from './pages/ErrorPage/ErrorPage'
import User from './pages/User/User'
import ProtecttedRoute from './components/Nav/ProtecttedRoute'
import Dashboard from './pages/Dashboard/Dashboard'

function App() {

  return (
    <>
    <Router>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/signup' element={<Signup/>}/>
        <Route path='*' element={<ErrorPage/>}/>
        <Route path='/user/:id' element={<User/>}/>
        <Route path='/dashboard' element={
          <ProtecttedRoute>
            <Dashboard/>
          </ProtecttedRoute>
        }/>
      </Routes>
    </Router>
    </>
  )
}

export default App
